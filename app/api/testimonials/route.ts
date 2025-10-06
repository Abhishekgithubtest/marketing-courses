import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Testimonial from "@/lib/models/Testimonial";

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const featured = searchParams.get("featured");

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const query: any = { isApproved: true };

    if (featured === "true") {
      query.isFeatured = true;
    }

    const testimonials = await Testimonial.find(query)
      .sort({ createdAt: -1 })
      .populate("courseId", "title");

    return NextResponse.json(testimonials);
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to fetch testimonials", message: errorMessage },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const body = await request.json();
    const testimonial = await Testimonial.create(body);

    return NextResponse.json(
      {
        message: "Testimonial submitted successfully. It will be reviewed shortly.",
        testimonial,
      },
      { status: 201 }
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to submit testimonial", message: errorMessage },
      { status: 500 }
    );
  }
}
