import { NextResponse } from 'next/server';
import { getLatestDonation } from '@/lib/store';

// This endpoint is polled from outside this site (a StreamElements Custom
// Widget running on streamelements.com), so it needs CORS headers — without
// them the browser blocks the widget's fetch() call as cross-origin.
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function GET() {
  const latest = getLatestDonation();
  return NextResponse.json(
    { success: true, data: latest },
    { headers: corsHeaders }
  );
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}
