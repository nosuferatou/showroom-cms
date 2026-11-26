import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = contactSchema.safeParse(json);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validasi data gagal",
          issues: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, phone, message } = result.data;
    const resendApiKey = process.env.RESEND_API_KEY;
    const showroomEmail =
      process.env.SHOWROOM_EMAIL || "concierge@aurashowroom.com";

    // Graceful development fallback jika env belum disetel
    if (!resendApiKey) {
      console.log("[DEV / NO RESEND_API_KEY] Form inquiry diterima:", {
        name,
        phone,
        message,
        receivedAt: new Date().toISOString(),
      });

      return NextResponse.json(
        {
          success: true,
          message:
            "Pertanyaan Anda berhasil diterima. Konsultan kami akan segera menghubungi Anda.",
          devMode: true,
        },
        { status: 200 }
      );
    }

    const resend = new Resend(resendApiKey);

    const emailResponse = await resend.emails.send({
      from: "Aura Showroom <onboarding@resend.dev>",
      to: showroomEmail,
      subject: `[Inquiry Baru] Konsultasi Unit dari ${name}`,
      text: `Nama Pengirim: ${name}\nNomor Telepon: ${phone}\n\nIsi Pesan:\n${message}`,
    });

    if (emailResponse.error) {
      console.error("[Resend Error]", emailResponse.error);
      return NextResponse.json(
        {
          success: false,
          error: "Gagal memproses pengiriman email via Resend",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        "Pesan konsultasi berhasil dikirim. Tim kami akan segera merespons.",
    });
  } catch (error) {
    console.error("[API Contact Handler Error]", error);
    return NextResponse.json(
      {
        success: false,
        error: "Terjadi kesalahan internal server",
      },
      { status: 500 }
    );
  }
}
