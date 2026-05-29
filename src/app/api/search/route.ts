import { NextResponse } from 'next/server';
import { findBestMatchUx } from '../../../lib/questions';
import { getQuotaStatus, consumeQuota } from '../../actions/canAskQuestion';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { query } = body;
    
    if (!query || typeof query !== 'string') {
      return NextResponse.json({ error: "Requete invalide ou absente" }, { status: 400 });
    }

    // 1. SEARCH FIRST: Never block the Pedagogical Engine
    const result = await findBestMatchUx(query, true);

    // 2. CHECK QUOTA: Get current status for this IP/Day
    const quota = await getQuotaStatus();

    // 3. CONSUME: Only if not already limited
    // consumeQuota handles internal deduplication (same question = no increment)
    if (!quota.isLimited) {
      await consumeQuota(query);
    }

    // 4. RETURN: Always return the pedagogical result + quota metadata
    const finalResponse = {
      ...result,
      quota
    };

    console.log("[API] /api/search returning type:", result.type, "isLimited:", quota.isLimited);
    return NextResponse.json(finalResponse);
  } catch (error: any) {
    console.error("API /search error:", error);
    return NextResponse.json({ error: "Erreur interne du moteur de recherche" }, { status: 500 });
  }
}
