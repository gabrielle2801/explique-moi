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

    // 1. CHECK QUOTA: Get current status for this IP/Day
    const quota = await getQuotaStatus(query);

    if (quota.isLimited) {
      console.log("[RateLimit] free quota reached, search skipped due to quota");
      return NextResponse.json({
        type: "FALLBACK",
        quota,
        suggestions: [],
        topCandidates: []
      });
    }

    // 2. SEARCH: Only if not limited
    const result = await findBestMatchUx(query, true);

    // 3. CONSUME: Increment quota count and store query
    await consumeQuota(query);

    // 4. RETURN: Return the pedagogical result + quota metadata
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
