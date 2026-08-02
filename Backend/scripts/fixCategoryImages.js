/**
 * fixCategoryImages.js
 *
 * One-time repair for databases where every category ended up with the
 * exact same cover image (a bug in the old seedProducts.js, which reused
 * a single "any image" stand-in for every category instead of a distinct
 * one per category).
 *
 * This script does NOT re-upload/copy any files — it simply points each
 * category's `categoryImage` / `categoryImages` at real product images
 * that already exist in /uploads/products/, taken from products that
 * actually belong to that category. So each category ends up showing a
 * photo of one of its own products instead of a generic placeholder.
 *
 * USAGE:
 *   node scripts/fixCategoryImages.js
 *
 * Safe to re-run.
 */

require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Category = require("../models/categoryModel");
const Product = require("../models/productModel");

const run = async () => {
  await connectDB();

  const categories = await Category.find();

  if (categories.length === 0) {
    console.log("No categories found.");
    await mongoose.disconnect();
    return;
  }

  let fixed = 0;
  let skipped = 0;

  for (const cat of categories) {
    const products = await Product.find({ category_id: cat._id }).select("mainImage productImages name");

    if (products.length === 0) {
      console.log(`  ⚠ "${cat.categoryName}" has no products yet — leaving its image as-is.`);
      skipped++;
      continue;
    }

    // Collect distinct image paths from this category's own products
    const distinctImages = [
      ...new Set(
        products.flatMap((p) => [p.mainImage, ...(p.productImages || [])]).filter(Boolean)
      ),
    ].slice(0, 4);

    if (distinctImages.length === 0) {
      skipped++;
      continue;
    }

    const oldImage = cat.categoryImage;
    cat.categoryImage = distinctImages[0];
    cat.categoryImages = distinctImages.slice(1);
    await cat.save();

    fixed++;
    console.log(`  ✅ "${cat.categoryName}": ${oldImage} → ${cat.categoryImage} (+${cat.categoryImages.length} gallery image(s))`);
  }

  console.log(`\nDone. Fixed ${fixed} categor${fixed === 1 ? "y" : "ies"}, skipped ${skipped} (no products yet).`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Failed to fix category images:", err);
  process.exit(1);
});
