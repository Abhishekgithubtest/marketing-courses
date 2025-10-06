import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICourse extends Document {
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  duration: string;
  price: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  rating?: number;
  studentsEnrolled?: number;
  instructor?: string;
  category?: string;
  syllabus?: string[];
  prerequisites?: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>(
  {
    title: {
      type: String,
      required: [true, "Course title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Course description is required"],
      trim: true,
    },
    longDescription: {
      type: String,
      trim: true,
    },
    image: {
      type: String,
      required: [true, "Course image is required"],
      default: "/images/course-placeholder.jpg",
    },
    duration: {
      type: String,
      required: [true, "Course duration is required"],
    },
    price: {
      type: Number,
      required: [true, "Course price is required"],
      min: 0,
    },
    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    studentsEnrolled: {
      type: Number,
      default: 0,
    },
    instructor: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      trim: true,
    },
    syllabus: [
      {
        type: String,
      },
    ],
    prerequisites: [
      {
        type: String,
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Course: Model<ICourse> =
  mongoose.models.Course || mongoose.model<ICourse>("Course", CourseSchema);

export default Course;
