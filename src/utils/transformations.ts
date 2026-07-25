import {
  Candidate,
  CandidateStatus,
  EnglishLevel,
  RankedCandidate,
  SelectionProcess,
  SeniorityLevel,
  SkillCount,
  Vacancy
} from "../types/models";
import { toLowerSet } from "./collections";

const SENIORITY_ORDER: SeniorityLevel[] = [
  "Junior",
  "Semi-Senior",
  "Senior",
  "Lead",
  "Executive"
];

const ENGLISH_ORDER: EnglishLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2", "Native"];

const CANDIDATE_STATUS_VALUES: CandidateStatus[] = ["Active", "In process", "Hired", "Inactive"];

function roundToTwoDecimals(value: number): number {
  return Math.round(value * 100) / 100;
}

function compareByExpectedSalary(left: Candidate, right: Candidate): number {
  return left.expectedSalary - right.expectedSalary;
}

function compareByExperience(left: Candidate, right: Candidate): number {
  return left.yearsOfExperience - right.yearsOfExperience;
}

function scoreSkillMatch(candidate: Candidate, vacancy: Vacancy): number {
  if (vacancy.requiredSkills.length === 0) {
    return 0;
  }

  const candidateSkillSet = toLowerSet(candidate.skills);
  const requiredSkillSet = toLowerSet(vacancy.requiredSkills);

  let matchedRequired = 0;
  for (const requiredSkill of requiredSkillSet) {
    if (candidateSkillSet.has(requiredSkill)) {
      matchedRequired += 1;
    }
  }

  let score = 0;
  const requiredMatchRate = matchedRequired / requiredSkillSet.size;

  if (requiredMatchRate === 1) {
    score += 40;
  } else if (requiredMatchRate >= 0.5) {
    score += 20;
  }

  let preferredMatched = 0;
  for (const preferredSkill of toLowerSet(vacancy.preferredSkills)) {
    if (candidateSkillSet.has(preferredSkill)) {
      preferredMatched += 1;
    }
  }

  score += Math.min(preferredMatched * 10, 20);
  return score;
}

function scoreExperienceMatch(candidate: Candidate, vacancy: Vacancy): number {
  const years = candidate.yearsOfExperience;

  if (years >= vacancy.minYearsExperience && years <= vacancy.maxYearsExperience) {
    return 20;
  }

  const distance =
    years < vacancy.minYearsExperience
      ? vacancy.minYearsExperience - years
      : years - vacancy.maxYearsExperience;

  return distance <= 2 ? 10 : 0;
}

function scoreSeniorityMatch(candidate: Candidate, vacancy: Vacancy): number {
  const candidateLevel = SENIORITY_ORDER.indexOf(candidate.seniority);
  const requiredLevel = SENIORITY_ORDER.indexOf(vacancy.requiredSeniority);

  if (candidateLevel === requiredLevel) {
    return 15;
  }

  return Math.abs(candidateLevel - requiredLevel) === 1 ? 7 : 0;
}

function scoreEnglishMatch(candidate: Candidate, vacancy: Vacancy): number {
  const candidateLevel = ENGLISH_ORDER.indexOf(candidate.englishLevel);
  const requiredLevel = ENGLISH_ORDER.indexOf(vacancy.requiredEnglishLevel);
  return candidateLevel >= requiredLevel ? 15 : 0;
}

function scoreSalaryMatch(candidate: Candidate, vacancy: Vacancy): number {
  const expectedSalary = candidate.expectedSalary;

  if (expectedSalary >= vacancy.salaryRangeMin && expectedSalary <= vacancy.salaryRangeMax) {
    return 10;
  }

  const maxAllowedForPartialMatch = vacancy.salaryRangeMax * 1.2;
  if (expectedSalary > vacancy.salaryRangeMax && expectedSalary <= maxAllowedForPartialMatch) {
    return 5;
  }

  return 0;
}

export function calculateCandidateScore(candidate: Candidate, vacancy: Vacancy): number {
  const score =
    scoreSkillMatch(candidate, vacancy) +
    scoreExperienceMatch(candidate, vacancy) +
    scoreSeniorityMatch(candidate, vacancy) +
    scoreEnglishMatch(candidate, vacancy) +
    scoreSalaryMatch(candidate, vacancy);

  return Math.max(0, Math.min(100, score));
}

export function rankCandidatesForVacancy(
  candidates: Candidate[],
  vacancy: Vacancy
): RankedCandidate[] {
  return candidates
    .map((candidate) => ({
      candidate,
      score: calculateCandidateScore(candidate, vacancy)
    }))
    .sort((a, b) => b.score - a.score);
}

export function groupCandidatesBySeniority(
  candidates: Candidate[]
): Record<SeniorityLevel, Candidate[]> {
  const grouped: Record<SeniorityLevel, Candidate[]> = {
    Junior: [],
    "Semi-Senior": [],
    Senior: [],
    Lead: [],
    Executive: []
  };

  for (const candidate of candidates) {
    grouped[candidate.seniority].push(candidate);
  }

  return grouped;
}

export function countCandidatesByStatus(candidates: Candidate[]): Record<CandidateStatus, number> {
  const counts: Record<CandidateStatus, number> = {
    Active: 0,
    "In process": 0,
    Hired: 0,
    Inactive: 0
  };

  for (const candidate of candidates) {
    if (CANDIDATE_STATUS_VALUES.includes(candidate.status)) {
      counts[candidate.status] += 1;
    }
  }

  return counts;
}

export function countCandidatesBySeniority(
  candidates: Candidate[]
): Record<SeniorityLevel, number> {
  const counts: Record<SeniorityLevel, number> = {
    Junior: 0,
    "Semi-Senior": 0,
    Senior: 0,
    Lead: 0,
    Executive: 0
  };

  for (const candidate of candidates) {
    counts[candidate.seniority] += 1;
  }

  return counts;
}

export function calculateTotalExpectedSalary(candidates: Candidate[]): number {
  return candidates.reduce((accumulator, candidate) => accumulator + candidate.expectedSalary, 0);
}

export function calculateTotalCurrentSalary(candidates: Candidate[]): number {
  return candidates.reduce((accumulator, candidate) => accumulator + candidate.currentSalary, 0);
}

export function calculateAverageSalary(candidates: Candidate[]): number {
  if (candidates.length === 0) {
    return 0;
  }

  const totalSalary = candidates.reduce(
    (accumulator, candidate) => accumulator + candidate.expectedSalary,
    0
  );

  return roundToTwoDecimals(totalSalary / candidates.length);
}

export function calculateAverageExperience(candidates: Candidate[]): number {
  if (candidates.length === 0) {
    return 0;
  }

  const totalYears = candidates.reduce(
    (accumulator, candidate) => accumulator + candidate.yearsOfExperience,
    0
  );

  return roundToTwoDecimals(totalYears / candidates.length);
}

export function findCandidateWithMaxExpectedSalary(candidates: Candidate[]): Candidate | null {
  if (candidates.length === 0) {
    return null;
  }

  return candidates.reduce((currentMax, candidate) => {
    return compareByExpectedSalary(candidate, currentMax) > 0 ? candidate : currentMax;
  });
}

export function findCandidateWithMinExpectedSalary(candidates: Candidate[]): Candidate | null {
  if (candidates.length === 0) {
    return null;
  }

  return candidates.reduce((currentMin, candidate) => {
    return compareByExpectedSalary(candidate, currentMin) < 0 ? candidate : currentMin;
  });
}

export function findCandidateWithMaxExperience(candidates: Candidate[]): Candidate | null {
  if (candidates.length === 0) {
    return null;
  }

  return candidates.reduce((currentMax, candidate) => {
    return compareByExperience(candidate, currentMax) > 0 ? candidate : currentMax;
  });
}

export function findCandidateWithMinExperience(candidates: Candidate[]): Candidate | null {
  if (candidates.length === 0) {
    return null;
  }

  return candidates.reduce((currentMin, candidate) => {
    return compareByExperience(candidate, currentMin) < 0 ? candidate : currentMin;
  });
}

export function findTopSkills(candidates: Candidate[], topN: number): SkillCount[] {
  if (topN <= 0 || candidates.length === 0) {
    return [];
  }

  const skillCounts = new Map<string, { displaySkill: string; count: number }>();

  for (const candidate of candidates) {
    const uniqueCandidateSkills = new Set(
      candidate.skills.map((skill) => skill.trim()).filter((skill) => skill.length > 0)
    );

    for (const skill of uniqueCandidateSkills) {
      const normalizedSkill = skill.toLowerCase();
      const current = skillCounts.get(normalizedSkill);

      if (current) {
        current.count += 1;
      } else {
        skillCounts.set(normalizedSkill, { displaySkill: skill, count: 1 });
      }
    }
  }

  return [...skillCounts.values()]
    .sort((a, b) => {
      if (b.count !== a.count) {
        return b.count - a.count;
      }

      return a.displaySkill.localeCompare(b.displaySkill);
    })
    .slice(0, topN)
    .map((entry) => ({ skill: entry.displaySkill, count: entry.count }));
}

export function calculateVacancyFillRate(processes: SelectionProcess[]): number {
  if (processes.length === 0) {
    return 0;
  }

  const hiredCount = processes.filter((process) => process.stage === "Hired").length;
  const fillRate = (hiredCount / processes.length) * 100;
  return roundToTwoDecimals(fillRate);
}
