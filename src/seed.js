import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Company from "./models/Company.js";

dotenv.config();

const industries = ["Fintech", "EdTech", "HealthTech", "AI", "E-commerce"];
const countries = ["India", "USA", "UK", "Germany"];

const seed = async () => {
  try {
    await connectDB();
    await Company.deleteMany();

    const companies = Array.from({ length: 30 }).map((_, i) => ({
      name: `Company ${i + 1}`,
      industry: industries[i % industries.length],
      size: Math.floor(Math.random() * 500) + 50,
      foundedYear: 2000 + (i % 20),
      revenue: Math.floor(Math.random() * 1000000),
      isHiring: i % 2 === 0,
      location: {
        city: `City ${i}`,
        country: countries[i % countries.length],
      },
      tags: ["tech", "growth"],
      description: `Description for Company ${i + 1}`,
    }));

    await Company.insertMany(companies);
    console.log("✅ Database seeded with mock companies");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
