const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Products");

dotenv.config();

// Match your downloaded photos to existing product SKUs
const imageUpdates = [
  // Men's products
  { sku: "OX-SH-001", file: "m1.jpg", alt: "Mens Shirt" },
  { sku: "SLIM-SH-002", file: "m2.jpg", alt: "Slim-Fit Stretch Shirt" },
  { sku: "CAS-DEN-003", file: "m3.jpg", alt: "Casual Denim Shirt" },
  { sku: "PRNT-RES-004", file: "m4.jpg", alt: "Printed Resort Shirt" },
  { sku: "SLIM-EIR-005", file: "m5.jpg", alt: "Slim-Fit Easy-Iron Shirt" },
  { sku: "POLO-TSH-006", file: "m6.jpg", alt: "Polo T-Shirt" },
  { sku: "OX-SH-007", file: "m7.jpg", alt: "Classic Oxford Button-Down Shirt" },
  { sku: "SLIM-SH-008", file: "m8.jpg", alt: "Slim-Fit Stretch Shirt" },
  { sku: "CAS-DEN-009", file: "m9.jpg", alt: "Casual Denim Shirt" },
  { sku: "PRNT-RES-0010", file: "m10.jpg", alt: "Printed Resort Shirt" },
  { sku: "SLIM-EIR-0011", file: "m5.jpg", alt: "Slim-Fit Easy-Iron Shirt" },
  { sku: "POLO-TSH-0012", file: "m12.jpg", alt: "Polo T-Shirt" },
  {
    sku: "OX-SH-0013",
    file: "m13.jpg",
    alt: "Classic Oxford Button-Down Shirt",
  },
  { sku: "SLIM-SH-0014", file: "m14.jpg", alt: "Slim-Fit Stretch Shirt" },
  { sku: "CAS-DEN-0015", file: "m15.jpg", alt: "Casual Denim Shirt" },
  { sku: "PRNT-RES-0016", file: "m16.jpg", alt: "Printed Resort Shirt" },
  { sku: "SLIM-EIR-0017", file: "m5.jpg", alt: "Slim-Fit Easy-Iron Shirt" },
  { sku: "POLO-TSH-0018", file: "m18.jpg", alt: "Polo T-Shirt" },
  {
    sku: "OX-SH-0019",
    file: "m19.jpg",
    alt: "Classic Oxford Button-Down Shirt",
  },
  { sku: "SLIM-SH-0020", file: "m20.jpg", alt: "Slim-Fit Stretch Shirt" },
  { sku: "CAS-DEN-0021", file: "m21.jpg", alt: "Casual Denim Shirt" },
  { sku: "PRNT-RES-0022", file: "m22.jpg", alt: "Printed Resort Shirt" },
  { sku: "SLIM-EIR-0023", file: "m5.jpg", alt: "Slim-Fit Easy-Iron Shirt" },
  { sku: "POLO-TSH-0024", file: "m24.jpg", alt: "Polo T-Shirt" },

  // Women's products
  { sku: "BW-W-001", file: "w1.jpg", alt: "High-Waist Skinny Jeans" },
  { sku: "BW-W-002", file: "w2.jpg", alt: "Wide-Leg Trousers" },
  { sku: "BW-W-003", file: "w3.jpg", alt: "Stretch Leggings" },
  { sku: "BW-W-004", file: "w4.jpg", alt: "Pleated Midi Skirt" },
  { sku: "BW-W-005", file: "w5.jpg", alt: "Flared Palazzo Pants" },
  { sku: "BW-W-006", file: "w6.jpg", alt: "High-Waist Skinny Jeans" },
  { sku: "BW-W-007", file: "w7.jpg", alt: "Wide-Leg Trousers" },
  { sku: "BW-W-008", file: "w8.jpg", alt: "Stretch Leggings" },
  { sku: "BW-W-009", file: "w4.jpg", alt: "Pleated Midi Skirt" },
  { sku: "BW-W-0010", file: "w10.jpg", alt: "Flared Palazzo Pants" },
  { sku: "BW-W-0011", file: "w11.jpg", alt: "High-Waist Skinny Jeans" },
  { sku: "BW-W-0012", file: "w12.jpg", alt: "Wide-Leg Trousers" },
  { sku: "BW-W-0013", file: "w13.jpg", alt: "Stretch Leggings" },
  { sku: "BW-W-0014", file: "w4.jpg", alt: "Pleated Midi Skirt" },
  { sku: "BW-W-0015", file: "w15.jpg", alt: "Flared Palazzo Pants" },
  { sku: "BW-W-0016", file: "w16.jpg", alt: "High-Waist Skinny Jeans" },
  { sku: "BW-W-0017", file: "w17.jpg", alt: "Wide-Leg Trousers" },
  { sku: "BW-W-0018", file: "w18.jpg", alt: "Stretch Leggings" },
  { sku: "BW-W-0019", file: "w4.jpg", alt: "Pleated Midi Skirt" },
  { sku: "BW-W-0020", file: "w20.jpg", alt: "Flared Palazzo Pants" },
  { sku: "BW-W-0021", file: "w21.jpg", alt: "High-Waist Skinny Jeans" },
  { sku: "BW-W-0022", file: "w22.jpg", alt: "Wide-Leg Trousers" },
  { sku: "BW-W-0023", file: "w23.jpg", alt: "Stretch Leggings" },
  { sku: "BW-W-0024", file: "w4.jpg", alt: "Pleated Midi Skirt" },
  { sku: "BW-W-0025", file: "w25.jpg", alt: "Flared Palazzo Pants" },
];

async function updateProductImages() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    console.log("MongoDB connected");

    for (const item of imageUpdates) {
      const result = await Product.updateOne(
        { sku: item.sku },
        {
          $set: {
            images: [
              {
                url: `/images/products/${item.file}`,
                altText: item.alt,
              },
            ],
          },
        }
      );

      if (result.matchedCount === 0) {
        console.log(`Product not found: ${item.sku}`);
      } else {
        console.log(`Updated: ${item.sku} with ${item.file}`);
      }
    }

    console.log("Product image update completed!");
  } catch (error) {
    console.error("Image update failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

updateProductImages();
