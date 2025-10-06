import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Application from "@/lib/models/Application";
import Course from "@/lib/models/Course";

export async function GET() {
  try {
    await dbConnect();

    const applications = await Application.find()
      .sort({ createdAt: -1 })
      .populate("courseId", "title price");

    return NextResponse.json(applications, { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to fetch applications", message: errorMessage },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const body = await request.json();

    // Get course details
    const course = await Course.findById(body.courseId);
    if (!course) {
      return NextResponse.json(
        { error: "Course not found" },
        { status: 404 }
      );
    }

    // Create application with course name and amount
    const applicationData = {
      ...body,
      courseName: course.title,
      paymentAmount: course.price,
    };

    const application = await Application.create(applicationData);

    return NextResponse.json(
      {
        message: "Application submitted successfully!",
        application,
      },
      { status: 201 }
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to submit application", message: errorMessage },
      { status: 500 }
    );
  }
}
