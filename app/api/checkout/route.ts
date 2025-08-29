import { user } from "@/data/user";
import { env } from "@/lib/env.config";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  try {
    const { price, currency } = await req.json();
    const txRef = `tx_${Date.now()}`; // Generate a unique transaction reference
    const { email, firstName, lastName, phoneNumber } = user;
    const response = await fetch(
      "https://api.chapa.co/v1/transaction/initialize",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.CHAPA_SECRET_KEY}`,
        },
        body: JSON.stringify({
          tx_ref: txRef,
          amount: price,
          currency,
          email,
          first_name: firstName,
          last_name: lastName,
          phone_number: phoneNumber,
          callback_url: env.CHAPA_CALLBACK_URL,
          return_url: env.CHAPA_RETURN_URL,
          "customization[title]": "Payment for my favourite merchant",
          "customization[description]": "I love online payments",
        }),
      }
    );

    const data = await response.json();
    if (data.status === "success") {
      return NextResponse.json(
        {
          data: { url: data.data.checkout_url },
          success: true,
          message: "success",
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { data: null, success: false, message: "error" },
      { status: 500 }
    );
  } catch (error) {
    return NextResponse.json(
      { data: null, success: false, message: "error" },
      { status: 500 }
    );
  }
};
