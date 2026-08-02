/**
 * normalizePricesToINR.js
 *
 * One-time fix-up script for products whose `price` was accidentally entered
 * in USD-scale numbers (e.g. 9, 15, 25, 45) which — once the ₹ symbol is put
 * in front of them by the UI — display as absurdly cheap Indian Rupee prices
 * (₹9, ₹15, ₹25...) for items like face oils and serums.
 *
 * This script:
 *   1. Finds every product whose price is below PRICE_THRESHOLD (default 100),
 *      since real INR prices for this catalog normally start around ₹150-200.
 *   2. Converts that price using an approximate USD → INR rate.
 *   3. Rounds it to a friendly "affordable" price ending (e.g. …99).
 *   4. Saves the updated price back to the product.
 *
 * Products priced at 100 or above are left untouched — they're already in a
 * realistic INR range.
 *
 * USAGE:
 *   node scripts/normalizePricesToINR.js
 *
 * Safe to re-run: once a price is >= PRICE_THRESHOLD it will be skipped.
 */

require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Product = require("../models/productModel");

const PRICE_THRESHOLD = 100; // below this, we assume the value is USD-scale
const USD_TO_INR_RATE = 83;

// Round a raw converted price to a clean, "affordable" looking price
// e.g. 927 -> 899, 1043 -> 999, 512 -> 499
const toAffordablePrice = (rawPrice) => {
  if (rawPrice <= 300) return Math.round(rawPrice / 50) * 50 - 1; // ...49 / ...99 tier
  if (rawPrice <= 1000) return Math.round(rawPrice / 100) * 100 - 1; // ...99 tier
  return Math.round(rawPrice / 500) * 500 - 1; // ...499 / ...999 tier
};

const run = async () => {
  await connectDB();

  const suspicious = await Product.find({ price: { $lt: PRICE_THRESHOLD } });

  if (suspicious.length === 0) {
    console.log("No dollar-scale prices found. Everything already looks like realistic INR pricing.");
    await mongoose.disconnect();
    return;
  }

  console.log(`Found ${suspicious.length} product(s) with suspiciously low (likely USD-scale) prices:\n`);

  for (const product of suspicious) {
    const oldPrice = product.price;
    const converted = oldPrice * USD_TO_INR_RATE;
    const newPrice = toAffordablePrice(converted);

    product.price = newPrice;
    await product.save();

    console.log(`  ${product.name}: ₹${oldPrice}  →  ₹${newPrice}`);
  }

  console.log("\nDone. Prices have been converted to a realistic, affordable INR range.");
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Failed to normalize prices:", err);
  process.exit(1);
});
