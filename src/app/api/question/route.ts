import { NextResponse } from 'next/server';
import { loadQuestionById } from '../../../data/questions/loader';

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id || typeof id !== 'string') {
      return NextResponse.json({ error: "Paramètre id manquant" }, { status: 400 });
    }

    const question = await loadQuestionById(id);
    if (!question) {
      return NextResponse.json({ error: "Question introuvable" }, { status: 404 });
    }
    return NextResponse.json(question);
  } catch (error: any) {
    console.error("API /question error:", error);
    return NextResponse.json({ error: "Erreur interne" }, { status: 500 });
  }
}
