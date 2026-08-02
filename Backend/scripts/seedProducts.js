/**
 * Seeds the database with the ~54 sample products (from data.js /
 * bulkUpload.js) mapped onto THIS backend's actual schema:
 *
 *   data.js field        ->  backend field
 *   -------------------------------------------------------
 *   title                ->  name
 *   description          ->  description (+ size/price table appended,
 *                             since Product has no variant/size support)
 *   category ("Hair Care")-> Category document (created if missing)
 *   type ("Oil")          -> Brand document (repurposed — the source data
 *                             has no real brand names, so we use "type"
 *                             as a stand-in brand/filter, e.g. "Oil",
 *                             "Serum", "Shampoo")
 *   price object          ->  price = highest size's price (Number)
 *   inStock               ->  quantity (50 if true, 0 if false)
 *   popular               ->  isFeatured
 *   images[]              ->  mainImage (first) + productImages (rest),
 *                             copied from scripts/source-images/ into
 *                             uploads/products/
 *
 * USAGE:
 *   1. Unzip your images folder into scripts/source-images/ so that
 *      product_1.png, product_2.png, ... sit directly inside it.
 *   2. node scripts/seedProducts.js
 *
 * Safe to re-run: it skips products that already exist by name.
 */

require("dotenv").config();
const path = require("path");
const fs = require("fs");
const mongoose = require("mongoose");

const connectDB = require("../config/db");
const User = require("../models/userModel");
const Category = require("../models/categoryModel");
const Brand = require("../models/brandModel");
const Product = require("../models/productModel");

const productsData = require("./productsData.json");

const SOURCE_IMAGES_DIR = path.join(__dirname, "source-images");
const PRODUCTS_UPLOAD_DIR = path.join(__dirname, "..", "uploads", "products");

const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || "admin@store.com";
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || "Admin@12345";

// ================= HELPERS =================

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

const copyImageToUploads = (filename) => {
  const src = path.join(SOURCE_IMAGES_DIR, filename);

  if (!fs.existsSync(src)) {
    console.warn(`  ⚠ image not found, skipping: ${filename}`);
    return null;
  }

  const ext = path.extname(filename);
  const newName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
  const dest = path.join(PRODUCTS_UPLOAD_DIR, newName);

  fs.copyFileSync(src, dest);

  return `/uploads/products/${newName}`;
};

const buildDescription = (baseDescription, priceObj) => {
  const sizeLines = Object.entries(priceObj)
    .map(([size, price]) => `${size}: ₹${price}`)
    .join(", ");

  return `${baseDescription}\n\nAvailable sizes — ${sizeLines}`;
};

const getBasePrice = (priceObj) => {
  const values = Object.values(priceObj);
  return Math.max(...values);
};

// ================= MAIN =================

const run = async () => {
  await connectDB();
  ensureDir(SOURCE_IMAGES_DIR);
  ensureDir(PRODUCTS_UPLOAD_DIR);

  if (!fs.existsSync(SOURCE_IMAGES_DIR) || fs.readdirSync(SOURCE_IMAGES_DIR).length === 0) {
    console.warn(
      `\n⚠ No images found in ${SOURCE_IMAGES_DIR}.\n` +
        `  Unzip your images folder there first (product_1.png, product_2.png, ...).\n` +
        `  Continuing anyway — products without a found image will be skipped.\n`
    );
  }

  // ---- 1. Ensure an admin user exists (needed for createdBy/updatedBy) ----

  let admin = await User.findOne({ email: ADMIN_EMAIL });

  if (!admin) {
    admin = await User.create({
      name: "Store Admin",
      email:"admin@gmail.com",
      password: "admin123",
      contactNumber: "9999999999",
      role: "admin",
      isActive: true,
      emailVerified: true,
    });
    console.log(`✅ Created admin user: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD} (change this password after login!)`);
  } else {
    console.log(`ℹ Using existing admin user: ${ADMIN_EMAIL}`);
  }

  // ---- 2. Ensure Category + Brand docs exist ----

  const categoryNames = [...new Set(productsData.map((p) => p.category))];
  const brandNames = [...new Set(productsData.map((p) => p.type))];

  // Categories/Brands require an image. Rather than reusing a single
  // stand-in image for every category (which makes them all look
  // identical), we use each category's own products' real images —
  // the first matching product's first image becomes the category cover,
  // and a couple more distinct product images become its gallery.
  const anyImage = fs.existsSync(SOURCE_IMAGES_DIR)
    ? fs.readdirSync(SOURCE_IMAGES_DIR).find((f) => /\.(png|jpe?g|webp)$/i.test(f))
    : null;

  const categoryMap = {};
  for (const name of categoryNames) {
    let cat = await Category.findOne({ categoryName: name });
    if (!cat) {
      const productsInCategory = productsData.filter((p) => p.category === name);

      // Gather up to 4 distinct source image filenames from this
      // category's own products (cover + gallery), falling back to the
      // generic placeholder only if the category has no product images.
      const distinctImageFiles = [
        ...new Set(productsInCategory.flatMap((p) => p.images || [])),
      ].slice(0, 4);

      const copiedImages = distinctImageFiles
        .map((filename) => copyImageToUploads(filename))
        .filter(Boolean);

      const categoryImage =
        copiedImages[0] ||
        (anyImage ? copyImageToUploads(anyImage) : null) ||
        "/uploads/categories/placeholder.png";

      const categoryImages = copiedImages.slice(1);

      cat = await Category.create({
        categoryName: name,
        categoryImage,
        categoryImages,
        createdBy: admin._id,
        updatedBy: admin._id,
      });
      console.log(`✅ Created category: ${name} (${copiedImages.length} distinct image(s))`);
    }
    categoryMap[name] = cat._id;
  }

  const brandMap = {};
  for (const name of brandNames) {
    let brand = await Brand.findOne({ brandName: name });
    if (!brand) {
      let brandImage = "";
      if (anyImage) {
        brandImage = copyImageToUploads(anyImage) || "";
      }
      brand = await Brand.create({
        brandName: name,
        brandImage: brandImage || "/uploads/brands/placeholder.png",
        createdBy: admin._id,
        updatedBy: admin._id,
      });
      console.log(`✅ Created brand: ${name}`);
    }
    brandMap[name] = brand._id;
  }

  // ---- 3. Create or update products ----

  let created = 0;
  let updated = 0;
  let skipped = 0;

  for (const item of productsData) {
    const exists = await Product.findOne({ name: item.title });

    if (exists) {
      // Product already seeded — refresh price/description in case the
      // source data changed (e.g. a currency fix), without touching images.
      exists.description = buildDescription(item.description, item.price);
      exists.price = getBasePrice(item.price);
      exists.quantity = item.inStock ? 50 : 0;
      exists.isFeatured = !!item.popular;
      exists.updatedBy = admin._id;
      await exists.save();
      updated++;
      continue;
    }

    const imagePaths = item.images
      .map((filename) => copyImageToUploads(filename))
      .filter(Boolean);

    if (imagePaths.length === 0) {
      console.warn(`  ⚠ skipping "${item.title}" — no valid images found`);
      skipped++;
      continue;
    }

    await Product.create({
      name: item.title,
      description: buildDescription(item.description, item.price),
      category_id: categoryMap[item.category],
      brand_id: brandMap[item.type],
      price: getBasePrice(item.price),
      discount: 0,
      quantity: item.inStock ? 50 : 0,
      mainImage: imagePaths[0],
      productImages: imagePaths.slice(1),
      isFeatured: !!item.popular,
      createdBy: admin._id,
      updatedBy: admin._id,
    });

    created++;
  }

  console.log(`\n✅ Done. Created ${created}, updated ${updated}, skipped ${skipped} (missing images).`);

  await mongoose.connection.close();
  process.exit(0);
};

run().catch((error) => {
  console.error("❌ Seed failed:", error);
  process.exit(1);
});
