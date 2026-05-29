"use client";

import { useState, useEffect } from "react";


export interface MissionState {
    missionId: string;
    step: number;
    questionSlugs: string[];
    category: string;
}

const STORAGE_KEY = "explique_moi_mission";

export function useMissionProgress() {
    const [missionState, setMissionState] = useState<MissionState | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const saveState = (newState: MissionState | null) => {
        setMissionState(newState);
    };

    const startNewMission = async (seenSlugs: string[] = []) => {
        setIsGenerating(true);
        const res = await fetch('/api/mission', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ seenSlugs })
        });
        const newMission = res.ok ? await res.json() : null;
        if (newMission) {
            const state: MissionState = {
                missionId: newMission.id,
                category: newMission.category,
                step: 1, // 1-indexed (1 to 5)
                questionSlugs: newMission.questionSlugs,
            };
            saveState(state);
        } else {
            console.warn("Could not generate a new mission");
            saveState(null);
        }
        setIsGenerating(false);
    };

    const advanceMission = (currentSlug: string) => {
        if (!missionState) return;
        const expectedSlug = missionState.questionSlugs[missionState.step - 1];

        if (currentSlug === expectedSlug) {
            if (missionState.step < 5) {
                saveState({
                    ...missionState,
                    step: missionState.step + 1,
                });
            }
            // If step is 5, we keep it at 5 so the UI knows it's finished and shows "🎉 Mission terminée"
        }
    };

    const abandonMission = () => {
        saveState(null);
    };

    return {
        missionState,
        isLoaded,
        isGenerating,
        startNewMission,
        advanceMission,
        abandonMission,
    };
}
