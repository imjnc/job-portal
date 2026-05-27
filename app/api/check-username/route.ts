import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const username = searchParams.get("username")

    if (!username || username.length < 3) {
      return NextResponse.json(
        { available: false, message: "Username must be at least 3 characters" },
        { status: 400 }
      )
    }

    const existing = await prisma.user.findUnique({
      where: { userName: username },
      select: { id: true },
    })

    return NextResponse.json(
      {
        available: !existing,
        message: existing ? "Username is already taken" : "Username is available",
      },
      { status: 200 }
    )
  } catch (error: any) {
    console.error("Check username error:", error)
    return NextResponse.json(
      { available: false, message: "Something went wrong" },
      { status: 500 }
    )
  }
}
