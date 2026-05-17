import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    // Parse the incoming form data
    const body = await request.json();
    const { name, email, phone, program } = body;

    // Basic validation
    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // SIMULATE DATABASE SAVE
    // In a real app, you would connect to MongoDB or PostgreSQL here using Prisma/Mongoose
    console.log('✅ New Application Received:', { name, email, phone, program });
    
    // Simulate a network delay to show off the loading state on the frontend
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return NextResponse.json(
      { message: 'Application submitted successfully!' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
}