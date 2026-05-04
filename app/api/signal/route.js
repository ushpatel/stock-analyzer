import { NextResponse } from 'next/server';

// Proxy /api/signal/?symbol=AAPL[&history=60] to the v3 Python sidecar.
// Set SIGNAL_SIDECAR_URL in .env.local to point at the sidecar
// (default: http://localhost:8001). Keeping this same-origin avoids any CORS
// noise in the browser even though the sidecar itself allows-all.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol');
  const history = searchParams.get('history');

  if (!symbol) {
    return NextResponse.json(
      { error: true, message: 'Missing symbol' },
      { status: 400 }
    );
  }

  const base = process.env.SIGNAL_SIDECAR_URL || 'http://localhost:8001';
  const qs = history ? `?history=${encodeURIComponent(history)}` : '';
  const url = `${base.replace(/\/$/, '')}/signal/${encodeURIComponent(
    symbol.toUpperCase()
  )}${qs}`;

  try {
    const resp = await fetch(url, { cache: 'no-store' });
    const body = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      return NextResponse.json(
        {
          error: true,
          status: resp.status,
          message:
            body.detail ||
            body.message ||
            `Sidecar returned ${resp.status}. Is signal_sidecar/start_sidecar.sh running?`,
        },
        { status: resp.status }
      );
    }
    return NextResponse.json(body);
  } catch (e) {
    return NextResponse.json(
      {
        error: true,
        message: `Could not reach signal sidecar at ${base}. Start it with: cd signal_sidecar && ./start_sidecar.sh`,
      },
      { status: 503 }
    );
  }
}
