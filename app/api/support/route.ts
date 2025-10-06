import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Support from "@/lib/models/Support";

export async function GET() {
  try {
    await dbConnect();

    const supports = await Support.find().sort({ createdAt: -1 });

    return NextResponse.json(supports, { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to fetch support tickets", message: errorMessage },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const body = await request.json();
    const support = await Support.create(body);

    return NextResponse.json(
      {
        message: "Support ticket created successfully. Our team will contact you soon.",
        support,
      },
      { status: 201 }
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to create support ticket", message: errorMessage },
      { status: 500 }
    );
  }
}
