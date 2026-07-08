import mongoose from "mongoose"

const contactSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    inquiryType: {
      type: String,
      enum: ["General Inquiry", "Grant Application", "Training", "Church Support", "Safeguarding"],
      default: "General Inquiry",
    },
    message: { type: String, required: true, trim: true, maxlength: 4000 },
  },
  { timestamps: true },
)

export default mongoose.models.Contact || mongoose.model("Contact", contactSchema)
