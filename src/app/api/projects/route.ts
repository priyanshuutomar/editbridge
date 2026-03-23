import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Basic validation
    if (!body.name || !body.email || !body.niche) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const project = await prisma.projectBrief.create({
      data: {
        name: body.name,
        email: body.email,
        brand: body.brand || null,
        links: body.links || null,
        niche: body.niche,
        brief: body.brief || "",
        budget: body.budget || "",
        speed: body.speed || "",
        ongoing: Boolean(body.ongoing),
        status: 'PENDING'
      }
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error("Error saving Project Brief:", error);
    return NextResponse.json({ error: "Failed to submit project brief" }, { status: 500 });
  }
}
