import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Basic validation
    if (!body.name || !body.email || !body.niche) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const application = await prisma.editorApplication.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone || null,
        location: body.location || "",
        niche: body.niche,
        tools: Array.isArray(body.tools) ? body.tools.join(", ") : (body.tools || ""),
        rate: body.rate || "",
        portfolio: body.portfolio || "",
        masterpiece: body.masterpiece || "",
        status: 'PENDING'
      }
    });

    return NextResponse.json(application, { status: 201 });
  } catch (error) {
    console.error("Error saving Editor Application:", error);
    return NextResponse.json({ error: "Failed to submit application" }, { status: 500 });
  }
}
