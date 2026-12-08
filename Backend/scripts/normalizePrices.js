/**
 * Rescales every product's price into a normal e-commerce range
 * (₹149 – ₹2999 by default) while preserving relative order — your
 * cheapest product stays the cheapest, your priciest stays the
 * priciest, everything in between is scaled proportionally.
 *
 * USAGE:
 *   node scripts/normalizePrices.js            (dry run — shows what would change)
 *   node scripts/normalizePrices.js --apply    (actually writes the new prices)
 *
 * You can adjust the target range below (MIN_PRICE / MAX_PRICE).
 */

require("dotenv").config();
const connectDB = require("../config/db");
const Product = require("../models/productModel");

const MIN_PRICE = 149;
const MAX_PRICE = 2999;

const round99 = (n) => Math.max(MIN_PRICE, Math.round(n / 10) * 10 - 1);

const run = async () => {
  const apply = process.argv.includes("--apply");

  await connectDB();

  const products = await Product.find({}).select("name price");

  if (products.length === 0) {
    console.log("No products found.");
    process.exit(0);
  }

  const prices = products.map((p) => p.price);
  const minCurrent = Math.min(...prices);
  const maxCurrent = Math.max(...prices);

  console.log(`\nFound ${products.length} products.`);
  console.log(`Current price range: ₹${minCurrent} – ₹${maxCurrent}`);
  console.log(`Target price range:  ₹${MIN_PRICE} – ₹${MAX_PRICE}\n`);

  const updates = products.map((p) => {
    let newPrice;

    if (maxCurrent === minCurrent) {
      // all products same price — just put them in the middle of the target range
      newPrice = Math.round((MIN_PRICE + MAX_PRICE) / 2);
    } else {
      const ratio = (p.price - minCurrent) / (maxCurrent - minCurrent);
      newPrice = round99(MIN_PRICE + ratio * (MAX_PRICE - MIN_PRICE));
    }

    return { id: p._id, name: p.name, oldPrice: p.price, newPrice };
  });

  updates.forEach((u) =>
    console.log(`${u.name.padEnd(40)} ₹${u.oldPrice}  ->  ₹${u.newPrice}`)
  );

  if (!apply) {
    console.log("\nDry run only — nothing was changed.");
    console.log("Re-run with --apply to write these prices to the database.");
  } else {
    for (const u of updates) {
      await Product.updateOne({ _id: u.id }, { $set: { price: u.newPrice } });
    }
    console.log(`\n✅ Updated ${updates.length} products.`);
  }

  process.exit(0);
};

run().catch((err) => {
  console.error("❌ Failed:", err.message);
  process.exit(1);
});
