import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"
import { registerSchema } from "@/lib/validations/auth"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = registerSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Validation failed",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      )
    }

    const { name, userName, email, password, role } = parsed.data

    const existingEmail = await prisma.user.findUnique({
      where: { email },
    })
    if (existingEmail) {
      return NextResponse.json(
        { message: "Email already in use", errors: { email: ["Email is already registered"] } },
        { status: 409 }
      )
    }

    const existingUserName = await prisma.user.findUnique({
      where: { userName: userName ?? undefined },
    })
    if (existingUserName) {
      return NextResponse.json(
        { message: "Username already taken", errors: { userName: ["Username is already taken"] } },
        { status: 409 }
      )
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const user = await prisma.user.create({
      data: {
        name,
        userName: userName ?? undefined,
        email,
        password: hashedPassword,
        role,
      },
      select: {
        id: true,
        name: true,
        userName: true,
        email: true,
        role: true,
        createdAt: true,
      },
    })

    return NextResponse.json(
      {
        message: "Account created successfully",
        user,
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error("Registration error:", error)
    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    )
  }
}
