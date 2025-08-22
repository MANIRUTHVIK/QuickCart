import connectDB from "@/config/db";
import authSeller from "@/lib/authSeller";
import Product from "@/models/Product";
import { getAuth } from "@clerk/nextjs/server";
import axios from "axios";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const { userId } = getAuth(request);
    const isSeller = authSeller(userId);
    if (!isSeller) {
      return NextResponse.json({
        message: "Not Authorized",
        success: false,
      });
    }
    await connectDB();
    const products = await Product.find({});
    return NextResponse.json({
      message: "success",
      success: true,
      data: products,
    });
  } catch (error) {
    return NextResponse.json({
      message: error.message,
      success: false,
    });
  }
}
