import connectDB from "@/config/db";
import User from "@/models/User";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET(request) {
  const { userId } = getAuth(request);
  if (!userId) {
    return NextResponse.json({ success: false, message: "Not Authorized" });
  }
  await connectDB();
  const user = await User.findById(userId);
  const cartItems = user.cartItems;
  return NextResponse.json({
    message: "success",
    success: true,
    cartItems,
  });
}
