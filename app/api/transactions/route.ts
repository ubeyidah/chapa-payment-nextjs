import { env } from "@/lib/env.config";
import { NextResponse } from "next/server";

export const GET = async (req: Request) => {
  try {
    const res = await fetch("https://api.chapa.co/v1/transactions", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.CHAPA_SECRET_KEY}`,
      },
    });
    const data = await res.json();
    if (data.status == "success") {
      return NextResponse.json(
        { data: data.data, success: true, message: "success" },
        { status: 200 }
      );
    }
    return NextResponse.json({ data: [] }, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error }, { status: 500 });
  }
};
