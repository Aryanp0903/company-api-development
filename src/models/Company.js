import mongoose from "mongoose";

const CompanySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    industry: String,
    size: Number,
    foundedYear: Number,
    revenue: Number,
    isHiring: { type: Boolean, default: false },
    location: {
      city: String,
      state: String,
      country: String
    },
    tags: [String],
    description: String
  },
  { timestamps: true }
);

// Indexes
CompanySchema.index({ name: "text", description: "text" });
CompanySchema.index({ industry: 1 });
CompanySchema.index({ isHiring: 1 });
CompanySchema.index({ "location.country": 1 });
CompanySchema.index({ foundedYear: 1 });

const Company = mongoose.model("Company", CompanySchema);
export default Company;
