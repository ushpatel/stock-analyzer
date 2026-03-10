import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol');
  const apiKey = process.env.FINNHUB_API_KEY;

  if (!symbol || !apiKey) {
    return NextResponse.json({});
  }

  try {
    const url = `https://finnhub.io/api/v1/stock/profile2?symbol=${symbol.toUpperCase()}&token=${apiKey}`;
    const resp = await fetch(url, { next: { revalidate: 3600 } }); // cache 1hr
    const data = await resp.json();
    return NextResponse.json(data && typeof data === 'object' ? data : {});
  } catch {
    return NextResponse.json({});
  }
}
