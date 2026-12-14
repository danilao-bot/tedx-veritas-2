import { NextRequest, NextResponse } from "next/server";

export interface RegistrationPayload {
  name: string;
  email: string;
  phone: string;
  institution: string;
  levelOrRole: string;
  ticketType: "student" | "general" | "vip";
}

/**
 * DATABASE ADAPTER
 * Replace this in-memory mock with Supabase, Prisma, or your preferred persistence layer.
 */
async function saveRegistrationToDatabase(data: RegistrationPayload): Promise<{ id: string }> {
  // Marked adapter: simulate database write delay
  await new Promise((resolve) => setTimeout(resolve, 350));
  
  const registrationId = `TEDX-VERITAS-${Date.now().toString(36).toUpperCase()}`;
  return { id: registrationId };
}

export async function POST(request: NextRequest) {
  try {
    const body: RegistrationPayload = await request.json();

    if (!body.name || !body.email || !body.phone || !body.institution || !body.levelOrRole || !body.ticketType) {
      return NextResponse.json(
        { error: "Missing required fields. Please fill in all fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const result = await saveRegistrationToDatabase(body);

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful. Welcome to TEDxVeritasUniversity 2.0.",
        registrationId: result.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your registration." },
      { status: 500 }
    );
  }
}
