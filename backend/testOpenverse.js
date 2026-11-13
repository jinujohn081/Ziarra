const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Products");

dotenv.config();

const testOpenverse = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected");

    // Find one existing product
    const product = await Product.findOne({
      images: { $exists: true, $ne: [] },
    });

    if (!product) {
      console.log("No product found");
      return;
    }

    console.log("\nProduct:", product.name);
    console.log("Gender:", product.gender);

    // Build a search query
    const query = `${product.gender || ""} ${
      product.name
    } clothing fashion`.trim();

    const params = new URLSearchParams({
      q: query,
      license_type: "commercial",
      category: "photograph",
      page_size: "5",
      filter_dead: "true",
    });

    const response = await fetch(
      `https://api.openverse.org/v1/images/?${params}`
    );

    if (!response.ok) {
      throw new Error(`Openverse error: ${response.status}`);
    }

    const data = await response.json();

    console.log("\nMatching images:");

    if (!data.results || data.results.length === 0) {
      console.log("No matching images found.");
      return;
    }

    data.results.forEach((image, index) => {
      console.log(`\nImage ${index + 1}`);
      console.log("Title:", image.title);
      console.log("Creator:", image.creator);
      console.log("License:", image.license);
      console.log("Image URL:", image.url);
      console.log("Source:", image.foreign_landing_url);
    });
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

testOpenverse();
