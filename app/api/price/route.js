import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol');
  const interval = searchParams.get('interval') || '1day';
  const apiKey = process.env.TWELVE_DATA_API_KEY;

  if (!symbol) {
    return NextResponse.json({ error: true, message: 'Missing symbol' }, { status: 400 });
  }
  if (!apiKey) {
    return NextResponse.json({ error: true, message: 'TWELVE_DATA_API_KEY not configured' }, { status: 500 });
  }

  try {
    const url = `https://api.twelvedata.com/time_series?symbol=${symbol.toUpperCase()}&interval=${interval}&outputsize=365&apikey=${apiKey}`;
    const resp = await fetch(url, { next: { revalidate: 300 } }); // cache 5 min
    const data = await resp.json();
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: true, message: e.message }, { status: 500 });
  }
}
