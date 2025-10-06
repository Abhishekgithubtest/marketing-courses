import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISupport extends Document {
  name: string;
  email: string;
  phone?: string;
  issueType:
    | "Technical"
    | "Account"
    | "Payment"
    | "Course Access"
    | "General"
    | "Other";
  subject: string;
  message: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  assignedTo?: string;
  resolution?: string;
  createdAt: Date;
  updatedAt: Date;
}

const SupportSchema = new Schema<ISupport>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    issueType: {
      type: String,
      enum: [
        "Technical",
        "Account",
        "Payment",
        "Course Access",
        "General",
        "Other",
      ],
      required: [true, "Issue type is required"],
    },
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Urgent"],
      default: "Medium",
    },
    status: {
      type: String,
      enum: ["Open", "In Progress", "Resolved", "Closed"],
      default: "Open",
    },
    assignedTo: {
      type: String,
      trim: true,
    },
    resolution: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Support: Model<ISupport> =
  mongoose.models.Support || mongoose.model<ISupport>("Support", SupportSchema);

export default Support;
