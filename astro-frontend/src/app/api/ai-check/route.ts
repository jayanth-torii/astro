import { NextResponse } from 'next/server';

// Diagnostic only: says whether this deployment can reach OpenAI, and never
// returns the key itself.
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function POST() {
  try {
    const { analyzePastLife } = await import('@/ai/flows/past-life-analysis-flow');
    const result = await analyzePastLife({
      birthDate: '2002-01-05',
      birthTime: '05:03',
      birthLocation: 'Yelahanka, Bengaluru',
    });

    return NextResponse.json({ ok: true, result });
  } catch (error: any) {
    return NextResponse.json({
      ok: false,
      errorName: error?.name,
      error: String(error?.message || error),
      stack: String(error?.stack || '')
        .split('\n')
        .slice(0, 10),
    });
  }
}

export async function GET() {
  const key = process.env.OPENAI_API_KEY;

  if (!key) {
    return NextResponse.json({
      keyPresent: false,
      hint: 'OPENAI_API_KEY is not set for this deployment.',
    });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    const res = await fetch('https://api.openai.com/v1/models', {
      headers: { Authorization: `Bearer ${key}` },
      signal: controller.signal,
      cache: 'no-store',
    });

    let error: string | undefined;
    if (!res.ok) {
      const body = await res.text();
      try {
        error = JSON.parse(body)?.error?.message ?? body.slice(0, 200);
      } catch {
        error = body.slice(0, 200);
      }
    }

    return NextResponse.json({
      keyPresent: true,
      keyFormat: key.startsWith('sk-proj-')
        ? 'project key'
        : key.startsWith('sk-')
          ? 'legacy key'
          : 'unrecognised format',
      keySuffix: key.slice(-4),
      keyLength: key.length,
      openaiStatus: res.status,
      openaiReachable: res.ok,
      ...(error ? { openaiError: error } : {}),
    });
  } catch (error: any) {
    return NextResponse.json({
      keyPresent: true,
      openaiStatus: null,
      openaiReachable: false,
      openaiError:
        error?.name === 'AbortError'
          ? 'Request to api.openai.com timed out.'
          : String(error?.message || error),
    });
  } finally {
    clearTimeout(timeout);
  }
}
