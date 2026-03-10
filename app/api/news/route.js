import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol');
  const apiKey = process.env.FINNHUB_API_KEY;

  if (!symbol || !apiKey) {
    return NextResponse.json([]);
  }

  try {
    const now = new Date();
    const from = new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const to = now.toISOString().split('T')[0];
    const url = `https://finnhub.io/api/v1/company-news?symbol=${symbol.toUpperCase()}&from=${from}&to=${to}&token=${apiKey}`;
    const resp = await fetch(url, { next: { revalidate: 600 } });
    const data = await resp.json();
    return NextResponse.json(Array.isArray(data) ? data.slice(0, 8) : []);
  } catch {
    return NextResponse.json([]);
  }
}
