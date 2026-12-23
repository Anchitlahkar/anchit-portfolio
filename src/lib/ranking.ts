/** Alpha-Forge's scoring rule (src/relevance_ranker.py) and its category weights (config/scoring.json). */
export const CATEGORY = { "Quantum Computing": 10, "AI Research": 10, Semiconductors: 9, Investing: 8, Geopolitics: 5, "Consumer Tech": 2 };

export type Story = { title: string; category: keyof typeof CATEGORY; signal: number; personal: number };
export type Weights = { signal: number; personal: number; category: number };

export const DEFAULTS: Weights = { signal: 70, personal: 15, category: 15 };

export function score(s: Story, w: Weights) {
  const total = w.signal + w.personal + w.category || 1;
  return (s.signal * w.signal + s.personal * w.personal + CATEGORY[s.category] * w.category) / total;
}
