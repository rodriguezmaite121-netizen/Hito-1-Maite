import {
  CountryOfResidence,
  InterestSector,
  TalentCandidate,
  TalentSummaryReport
} from "../types/models";

const INITIAL_SECTOR_COUNTER: Record<InterestSector, number> = {
  "Tecnología": 0,
  Retail: 0,
  "Servicios Financieros": 0,
  "Consultoría": 0,
  Otro: 0
};

const INITIAL_COUNTRY_COUNTER: Record<CountryOfResidence, number> = {
  "España": 0,
  "Estados Unidos": 0,
  Otro: 0
};

export function countByCategory<T, K extends string>(
  items: T[],
  categorySelector: (item: T) => K
): Record<K, number> {
  return items.reduce(
    (accumulator, item) => {
      const key = categorySelector(item);
      const currentValue = accumulator[key] ?? 0;
      accumulator[key] = currentValue + 1;
      return accumulator;
    },
    {} as Record<K, number>
  );
}

export function sumBy<T>(items: T[], valueSelector: (item: T) => number): number {
  return items.reduce((accumulator, item) => accumulator + valueSelector(item), 0);
}

export function averageBy<T>(items: T[], valueSelector: (item: T) => number): number {
  if (items.length === 0) {
    return 0;
  }

  return sumBy(items, valueSelector) / items.length;
}

export function maxBy<T>(items: T[], valueSelector: (item: T) => number): T | undefined {
  if (items.length === 0) {
    return undefined;
  }

  return items.reduce((currentMax, currentItem) => {
    return valueSelector(currentItem) > valueSelector(currentMax) ? currentItem : currentMax;
  });
}

export function minBy<T>(items: T[], valueSelector: (item: T) => number): T | undefined {
  if (items.length === 0) {
    return undefined;
  }

  return items.reduce((currentMin, currentItem) => {
    return valueSelector(currentItem) < valueSelector(currentMin) ? currentItem : currentMin;
  });
}

export function buildTalentSummaryReport(candidates: TalentCandidate[]): TalentSummaryReport {
  const totalCandidates = candidates.length;

  const candidatesBySector = candidates.reduce(
    (accumulator, candidate) => {
      accumulator[candidate.sector] += 1;
      return accumulator;
    },
    { ...INITIAL_SECTOR_COUNTER }
  );

  const candidatesByCountry = candidates.reduce(
    (accumulator, candidate) => {
      accumulator[candidate.country] += 1;
      return accumulator;
    },
    { ...INITIAL_COUNTRY_COUNTER }
  );

  return {
    totalCandidates,
    candidatesBySector,
    candidatesByCountry,
    averageExperience: averageBy(candidates, (candidate) => candidate.yearsExperience),
    mostExperienced: maxBy(candidates, (candidate) => candidate.yearsExperience),
    leastExperienced: minBy(candidates, (candidate) => candidate.yearsExperience)
  };
}
