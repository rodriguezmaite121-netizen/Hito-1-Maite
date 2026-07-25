import {
  AvailabilityStatus,
  Candidate,
  CandidateStatus,
  SeniorityLevel
} from "../types/models";

export type SortOrder = "asc" | "desc";

export type CandidateSortField =
  | "id"
  | "fullName"
  | "yearsOfExperience"
  | "expectedSalary"
  | "currentSalary"
  | "seniority";

export interface CandidateSortCriterion {
  field: CandidateSortField;
  order: SortOrder;
}

export interface CandidateFilterCriteria {
  requiredSkills?: string[];
  seniority?: SeniorityLevel;
  availability?: AvailabilityStatus[];
  minYearsOfExperience?: number;
  maxYearsOfExperience?: number;
  status?: CandidateStatus[];
  remoteOnly?: boolean;
}

export function toLowerSet(values: string[]): Set<string> {
  return new Set(values.map((value) => value.trim().toLowerCase()));
}

function compareText(a: string, b: string): number {
  return a.localeCompare(b, "es", { sensitivity: "base" });
}

function compareNumber(a: number, b: number): number {
  return a - b;
}

function compareByOrder(comparison: number, order: SortOrder): number {
  return order === "asc" ? comparison : comparison * -1;
}

function getSeniorityRank(seniority: SeniorityLevel): number {
  const ranks: Record<SeniorityLevel, number> = {
    Junior: 0,
    "Semi-Senior": 1,
    Senior: 2,
    Lead: 3,
    Executive: 4
  };

  const rank = ranks[seniority];
  return rank !== undefined ? rank : -1;
}

function compareCandidatesByField(
  left: Candidate,
  right: Candidate,
  field: CandidateSortField
): number {
  switch (field) {
    case "id":
      return compareText(left.id, right.id);
    case "fullName":
      return compareText(left.fullName, right.fullName);
    case "yearsOfExperience":
      return compareNumber(left.yearsOfExperience, right.yearsOfExperience);
    case "expectedSalary":
      return compareNumber(left.expectedSalary, right.expectedSalary);
    case "currentSalary":
      return compareNumber(left.currentSalary, right.currentSalary);
    case "seniority":
      return compareNumber(getSeniorityRank(left.seniority), getSeniorityRank(right.seniority));
  }
}

function hasAllSkills(candidate: Candidate, requiredSkills: string[]): boolean {
  if (requiredSkills.length === 0) {
    return true;
  }

  const normalizedRequired = toLowerSet(requiredSkills);
  const candidateSkills = toLowerSet(candidate.skills);

  for (const requiredSkill of normalizedRequired) {
    if (!candidateSkills.has(requiredSkill)) {
      return false;
    }
  }

  return true;
}

export function filterCandidates(
  candidates: Candidate[],
  criteria: CandidateFilterCriteria
): Candidate[] {
  if (candidates.length === 0) {
    return [];
  }

  return candidates.filter((candidate) => {
    if (criteria.requiredSkills && !hasAllSkills(candidate, criteria.requiredSkills)) {
      return false;
    }

    if (criteria.seniority && candidate.seniority !== criteria.seniority) {
      return false;
    }

    if (
      criteria.availability &&
      criteria.availability.length > 0 &&
      !criteria.availability.includes(candidate.availability)
    ) {
      return false;
    }

    if (
      typeof criteria.minYearsOfExperience === "number" &&
      candidate.yearsOfExperience < criteria.minYearsOfExperience
    ) {
      return false;
    }

    if (
      typeof criteria.maxYearsOfExperience === "number" &&
      candidate.yearsOfExperience > criteria.maxYearsOfExperience
    ) {
      return false;
    }

    if (
      criteria.status &&
      criteria.status.length > 0 &&
      !criteria.status.includes(candidate.status)
    ) {
      return false;
    }

    if (typeof criteria.remoteOnly === "boolean" && candidate.remoteOnly !== criteria.remoteOnly) {
      return false;
    }

    return true;
  });
}

export function filterCandidatesBySkills(
  candidates: Candidate[],
  requiredSkills: string[]
): Candidate[] {
  if (candidates.length === 0) {
    return [];
  }

  if (requiredSkills.length === 0) {
    return [...candidates];
  }

  return candidates.filter((candidate) => hasAllSkills(candidate, requiredSkills));
}

export function filterCandidatesBySeniority(
  candidates: Candidate[],
  seniority: SeniorityLevel
): Candidate[] {
  if (candidates.length === 0) {
    return [];
  }

  return candidates.filter((candidate) => candidate.seniority === seniority);
}

export function filterCandidatesByAvailability(
  candidates: Candidate[],
  availability: AvailabilityStatus[]
): Candidate[] {
  if (candidates.length === 0 || availability.length === 0) {
    return [];
  }

  const allowedStatuses = new Set(availability);
  return candidates.filter((candidate) => allowedStatuses.has(candidate.availability));
}

export function sortCandidatesBySalary(
  candidates: Candidate[],
  order: "asc" | "desc"
): Candidate[] {
  return sortCandidatesByCriteria(candidates, [{ field: "expectedSalary", order }]);
}

export function sortCandidatesByExperience(
  candidates: Candidate[],
  order: "asc" | "desc"
): Candidate[] {
  return sortCandidatesByCriteria(candidates, [{ field: "yearsOfExperience", order }]);
}

export function sortCandidatesByName(candidates: Candidate[], order: SortOrder): Candidate[] {
  return sortCandidatesByCriteria(candidates, [{ field: "fullName", order }]);
}

export function sortCandidatesBySeniority(candidates: Candidate[], order: SortOrder): Candidate[] {
  return sortCandidatesByCriteria(candidates, [{ field: "seniority", order }]);
}

export function sortCandidatesByCriteria(
  candidates: Candidate[],
  criteria: CandidateSortCriterion[]
): Candidate[] {
  if (candidates.length <= 1) {
    return [...candidates];
  }

  if (criteria.length === 0) {
    return [...candidates];
  }

  return [...candidates].sort((left, right) => {
    for (const criterion of criteria) {
      const comparison = compareCandidatesByField(left, right, criterion.field);
      if (comparison !== 0) {
        return compareByOrder(comparison, criterion.order);
      }
    }

    return 0;
  });
}
