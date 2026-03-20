import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{}> }
) {
  const response = NextResponse.json({ success: true });
  response.cookies.set('session', '', { expires: new Date(0), path: '/' });
  return response;
}
