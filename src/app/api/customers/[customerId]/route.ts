import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { UserRole } from "@prisma/client";

// GET a single customer by ID
export async function GET(
  req: Request,
  { params }: { params: { customerId: string } },
) {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== UserRole.ADMIN && session.user.role !== UserRole.KASIR)) {
    return new NextResponse(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const { customerId } = params;

    if (!customerId) {
      return new NextResponse("Customer ID is required", { status: 400 });
    }

    const customer = await prisma.customer.findUnique({
      where: { id: customerId },
    });

    if (!customer) {
      return new NextResponse("Customer not found", { status: 404 });
    }

    return NextResponse.json(customer);
  } catch (error) {
    console.error("[GET_CUSTOMER_BY_ID]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// PUT/PATCH an existing customer by ID
export async function PUT(
  req: Request,
  { params }: { params: { customerId: string } },
) {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== UserRole.ADMIN && session.user.role !== UserRole.KASIR)) {
    return new NextResponse(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const { customerId } = params;
    const body = await req.json();
    const { name, phone, address } = body;

    if (!customerId) {
      return new NextResponse("Customer ID is required", { status: 400 });
    }
    if (!name || !phone) {
      return new NextResponse("Missing required fields: name or phone", { status: 400 });
    }

    const updatedCustomer = await prisma.customer.update({
      where: { id: customerId },
      data: { name, phone, address },
    });

    return NextResponse.json(updatedCustomer);
  } catch (error) {
    console.error("[PUT_CUSTOMER]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

// DELETE a customer by ID
export async function DELETE(
  req: Request,
  { params }: { params: { customerId: string } },
) {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== UserRole.ADMIN && session.user.role !== UserRole.KASIR)) {
    return new NextResponse(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const { customerId } = params;

    if (!customerId) {
      return new NextResponse("Customer ID is required", { status: 400 });
    }

    await prisma.customer.delete({
      where: { id: customerId },
    });

    return new NextResponse(null, { status: 204 }); // No content for successful deletion
  } catch (error) {
    console.error("[DELETE_CUSTOMER]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
