import { NextResponse } from "next/server";

export const GET = async (req: Request) => {
  try {
    const { searchParams } = new URL(req.url);

    const status = searchParams.get("status");
    const trx_ref = searchParams.get("trx_ref");
    console.log(0, { status, trx_ref });
    return NextResponse.json({ status, trx_ref }, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error }, { status: 500 });
  }
};
