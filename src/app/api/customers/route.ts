import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { UserRole } from "@prisma/client";

// GET all customers
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== UserRole.ADMIN && session.user.role !== UserRole.KASIR)) {
    return new NextResponse(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const customers = await prisma.customer.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(customers);
  } catch (error) {
    console.error("[GET_CUSTOMERS]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// POST a new customer
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== UserRole.ADMIN && session.user.role !== UserRole.KASIR)) {
    return new NextResponse(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const body = await req.json();
    const { name, phone, address } = body;

    if (!name || !phone) {
      return new NextResponse("Missing required fields: name or phone", { status: 400 });
    }

    // Check if customer with this phone number already exists
    const existingCustomer = await prisma.customer.findUnique({
      where: { phone },
    });

    if (existingCustomer) {
      return new NextResponse("Customer with this phone number already exists", {
        status: 409,
      });
    }

    const newCustomer = await prisma.customer.create({
      data: {
        name,
        phone,
        address,
      },
    });

    return NextResponse.json(newCustomer, { status: 201 });
  } catch (error) {
    console.error("[POST_CUSTOMER]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
