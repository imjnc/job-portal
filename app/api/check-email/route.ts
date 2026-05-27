import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const email = searchParams.get("email")

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { available: false, message: "Invalid email address" },
        { status: 400 }
      )
    }

    const existing = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    })

    return NextResponse.json(
      {
        available: !existing,
        message: existing ? "Email is already registered" : "Email is available",
      },
      { status: 200 }
    )
  } catch (error: any) {
    console.error("Check email error:", error)
    return NextResponse.json(
      { available: false, message: "Something went wrong" },
      { status: 500 }
    )
  }
}
