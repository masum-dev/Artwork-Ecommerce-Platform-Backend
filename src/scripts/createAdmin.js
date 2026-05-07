const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("../models/User");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "../../.env") });

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected...");

    const adminEmail = process.env.ADMIN_EMAIL || "hello@masum.dev";
    const adminPassword = process.env.ADMIN_PASSWORD || "Masum123@";

    const adminExists = await User.findOne({ email: adminEmail });

    if (adminExists) {
      console.log("Admin already exists. Updating password...");
      adminExists.password = adminPassword;
      adminExists.role = "admin";
      await adminExists.save();
    } else {
      await User.create({
        name: "Head Curator",
        email: adminEmail,
        password: adminPassword,
        role: "admin",
      });
      console.log("Admin user created successfully!");
    }

    console.log("Credentials:");
    console.log(`Email: ${adminEmail}`);
    console.log(`Password: ${adminPassword}`);

    process.exit();
  } catch (error) {
    console.error("Error creating admin:", error.message);
    process.exit(1);
  }
};

createAdmin();
