import mongoose from "mongoose";

const EnquirySchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    shootType: {
      type: String,
      required: true,
      enum: ["wedding", "pre-wedding", "cars"],
    },
    eventDate: { type: Date },
    location: { type: String, default: "" },
    budget: {
      type: String,
      enum: ["under-50k", "50k-1l", "1l-3l", "3l-plus", "not-sure"],
      default: "not-sure",
    },
    message: { type: String, default: "" },
    status: {
      type: String,
      enum: ["new", "contacted", "confirmed", "closed"],
      default: "new",
      index: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Enquiry || mongoose.model("Enquiry", EnquirySchema);
