import { NextResponse } from 'next/server';
import { generateMission } from '../../../lib/generateMission';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const seenSlugs = body.seenSlugs || [];
        // Default age is 7 for now, or match previous default (6)
        const mission = await generateMission(6, seenSlugs);
        if (!mission) {
            return NextResponse.json({ error: "No mission generated" }, { status: 404 });
        }
        return NextResponse.json(mission);
    } catch (error) {
        console.error("API /mission error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
