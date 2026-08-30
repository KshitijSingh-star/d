import { NextResponse } from 'next/server';
import { getDonations, addDonation } from '@/lib/store';

export async function GET() {
  return NextResponse.json({ success: true, data: getDonations() });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { donorName, amount, message, txnId } = body;

    if (!message || message.trim().length === 0) {
      return NextResponse.json({ success: false, error: "Message cannot be empty." }, { status: 400 });
    }

    const words = message.trim().split(/\s+/).filter(Boolean);
    if (words.length > 500) {
      return NextResponse.json({ success: false, error: "Message exceeds 500 words limit." }, { status: 400 });
    }

    const donation = addDonation({
      donorName: donorName?.trim() || "Anonymous Supporter",
      amount: Number(amount) || 0,
      message: message.trim(),
      txnId: txnId?.trim() || undefined,
    });

    return NextResponse.json({ success: true, data: donation }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to submit donation message." }, { status: 500 });
  }
}
