import { NextResponse } from 'next/server';
import { askChatbot } from '@/lib/openrouter';

export async function POST(req: Request) {
  try {
    const { query } = await req.json();
    const reply = await askChatbot(query);
    return NextResponse.json({ reply });
  } catch (error) {
    return NextResponse.json({ reply: 'Sorry, I encountered an error.' });
  }
}
