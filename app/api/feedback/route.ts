import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Feedback from "@/lib/models/Feedback";

export async function GET() {
  try {
    await dbConnect();

    const feedbacks = await Feedback.find().sort({ createdAt: -1 });

    return NextResponse.json(feedbacks, { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to fetch feedback", message: errorMessage },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const body = await request.json();
    const feedback = await Feedback.create(body);

    return NextResponse.json(
      { message: "Feedback submitted successfully", feedback },
      { status: 201 }
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to submit feedback", message: errorMessage },
      { status: 500 }
    );
  }
}
