import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import fs from "node:fs";

function getDkimConfig() {
  if (process.env.DKIM_PRIVATE_KEY_FILE) {
    try {
      const key = fs.readFileSync(process.env.DKIM_PRIVATE_KEY_FILE, "utf-8");
      return { domainName: process.env.DKIM_DOMAIN, keySelector: process.env.DKIM_SELECTOR, privateKey: key };
    } catch {}
  }
  if (process.env.DKIM_PRIVATE_KEY) {
    // Support \n-escaped multiline keys
    const key = process.env.DKIM_PRIVATE_KEY.replace(/\\n/g, "\n");
    return { domainName: process.env.DKIM_DOMAIN, keySelector: process.env.DKIM_SELECTOR, privateKey: key };
  }
  return undefined;
}

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      dkim: getDkimConfig(),
    });
    await transporter.sendMail({
      from: `"Night Vision Site" <${process.env.SMTP_USER}>`,
      to: ["contact@nightvisionclub.com","marco@nightvisionclub.com","gaetan@nightvisionclub.com"],
      subject: "Nouveau message – Fiche contact",
      replyTo: email,
      text: `Nom: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><strong>Nom:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong></p><p>${(message || "").replace(/\n/g,"<br/>")}</p>`,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
