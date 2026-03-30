import { NextRequest, NextResponse } from 'next/server';
export async function POST(req: NextRequest) {
  try {
    const { prompt, systemPrompt } = await req.json();
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: 'API key not configured.' }, { status: 500 });
    const messages: Array<{ role: string; content: string }> = [];
    if (systemPrompt) messages.push({ role: 'system', content: systemPrompt });
    messages.push({ role: 'user', content: prompt });
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'deepseek-chat', messages, max_tokens: 1500, temperature: 0.8 }),
    });
    if (!response.ok) { const err = await response.text(); return NextResponse.json({ error: `API error: ${response.status}` }, { status: response.status }); }
    const data = await response.json();
    return NextResponse.json({ output: data.choices?.[0]?.message?.content || 'No output generated.' });
  } catch (err: unknown) { return NextResponse.json({ error: err instanceof Error ? err.message : 'Unknown error' }, { status: 500 }); }
}
