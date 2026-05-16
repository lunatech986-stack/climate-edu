import { useState, useEffect, useCallback } from 'react';

export interface CompletedChallenge {
  id: number | string;
  title: string;
  category: string;
  points: number;
  impact: string;
  completedAt: string;
}

export interface ImpactStats {
  co2: number; // kg
  water: number; // L
  trees: number;
  recycled: number; // kg
  totalActions: number;
  totalPoints: number;
}

const STORAGE_KEY = 'climateEduImpact';
const COMPLETED_KEY = 'climateEduCompletedChallenges';

const initialStats: ImpactStats = {
  co2: 0,
  water: 0,
  trees: 0,
  recycled: 0,
  totalActions: 0,
  totalPoints: 0,
};

// Parse impact string like "Economiza 50L de água" → estimate
function parseImpact(impactText: string, category: string) {
  const text = impactText.toLowerCase();
  const numMatch = text.match(/(\d+(?:[.,]\d+)?)/);
  const num = numMatch ? parseFloat(numMatch[1].replace(',', '.')) : 0;

  let co2 = 0, water = 0, trees = 0, recycled = 0;

  if (text.includes('co₂') || text.includes('co2')) co2 += num || 1;
  if (text.includes('água') || text.includes('agua') || text.includes('l')) {
    if (text.match(/\d+\s*l/i)) water += num;
  }
  if (text.includes('árvore') || text.includes('arvore') || text.includes('captura')) {
    trees += 1;
    if (num) co2 += num;
  }
  if (text.includes('recicla') || text.includes('resíduo') || text.includes('residuo') || text.includes('plástico') || text.includes('plastico')) {
    recycled += num || 1;
  }

  // Category fallbacks
  if (co2 === 0 && water === 0 && trees === 0 && recycled === 0) {
    switch (category) {
      case 'water': water = 20; break;
      case 'energy': case 'pollution': co2 = 1.5; break;
      case 'nature': trees = 1; co2 = 5; break;
      case 'recycle': recycled = 1; break;
      case 'community': co2 = 2; break;
      default: co2 = 1;
    }
  }

  return { co2, water, trees, recycled };
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function useImpact() {
  const [stats, setStats] = useState<ImpactStats>(() => load(STORAGE_KEY, initialStats));
  const [completed, setCompleted] = useState<CompletedChallenge[]>(() => load(COMPLETED_KEY, []));

  useEffect(() => {
    const handler = () => {
      setStats(load(STORAGE_KEY, initialStats));
      setCompleted(load(COMPLETED_KEY, []));
    };
    window.addEventListener('impactUpdated', handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener('impactUpdated', handler);
      window.removeEventListener('storage', handler);
    };
  }, []);

  const isCompleted = useCallback(
    (id: number | string) => completed.some((c) => c.id === id),
    [completed]
  );

  const completeChallenge = useCallback((challenge: { id: number | string; title: string; category?: string; points: number; impact: string }) => {
    const current = load<CompletedChallenge[]>(COMPLETED_KEY, []);
    if (current.some((c) => c.id === challenge.id)) return;

    const newEntry: CompletedChallenge = {
      id: challenge.id,
      title: challenge.title,
      category: challenge.category || 'general',
      points: challenge.points,
      impact: challenge.impact,
      completedAt: new Date().toISOString(),
    };
    const updatedCompleted = [...current, newEntry];

    const currentStats = load<ImpactStats>(STORAGE_KEY, initialStats);
    const delta = parseImpact(challenge.impact, challenge.category || 'general');
    const updatedStats: ImpactStats = {
      co2: +(currentStats.co2 + delta.co2).toFixed(1),
      water: +(currentStats.water + delta.water).toFixed(1),
      trees: currentStats.trees + delta.trees,
      recycled: +(currentStats.recycled + delta.recycled).toFixed(1),
      totalActions: currentStats.totalActions + 1,
      totalPoints: currentStats.totalPoints + challenge.points,
    };

    localStorage.setItem(COMPLETED_KEY, JSON.stringify(updatedCompleted));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStats));
    setCompleted(updatedCompleted);
    setStats(updatedStats);
    window.dispatchEvent(new Event('impactUpdated'));
  }, []);

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(COMPLETED_KEY);
    setStats(initialStats);
    setCompleted([]);
    window.dispatchEvent(new Event('impactUpdated'));
  }, []);

  return { stats, completed, isCompleted, completeChallenge, reset };
}
