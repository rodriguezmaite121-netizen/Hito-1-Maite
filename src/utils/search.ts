import { Candidate } from "../types/models";

export function linearSearchIndexInUnorderedArray<T>(
  items: T[],
  target: T,
  areEqual: (left: T, right: T) => boolean
): number {
  for (let index = 0; index < items.length; index += 1) {
    if (areEqual(items[index], target)) {
      return index;
    }
  }

  return -1;
}

export function linearSearchInUnorderedArray<T>(
  items: T[],
  predicate: (item: T) => boolean
): T | null {
  for (const item of items) {
    if (predicate(item)) {
      return item;
    }
  }

  return null;
}

export function binarySearchIndexInSortedArray<T>(
  sortedItems: T[],
  target: T,
  compare: (left: T, right: T) => number
): number {
  let left = 0;
  let right = sortedItems.length - 1;

  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    const comparison = compare(sortedItems[middle], target);

    if (comparison === 0) {
      return middle;
    }

    if (comparison < 0) {
      left = middle + 1;
    } else {
      right = middle - 1;
    }
  }

  return -1;
}

export function binarySearchInSortedArray<T>(
  sortedItems: T[],
  target: T,
  compare: (left: T, right: T) => number
): T | null {
  const index = binarySearchIndexInSortedArray(sortedItems, target, compare);
  return index === -1 ? null : sortedItems[index];
}

export function findCandidateById(candidates: Candidate[], id: string): Candidate | null {
  return linearSearchInUnorderedArray(candidates, (candidate) => candidate.id === id);
}

export function findCandidateByEmail(candidates: Candidate[], email: string): Candidate | null {
  const normalizedEmail = email.trim().toLowerCase();
  return linearSearchInUnorderedArray(
    candidates,
    (candidate) => candidate.email.trim().toLowerCase() === normalizedEmail
  );
}

export function binarySearchCandidateBySalary(
  sortedCandidates: Candidate[],
  targetSalary: number
): number {
  const targetCandidate: Candidate = {
    id: "",
    fullName: "",
    email: "",
    phone: "",
    yearsOfExperience: 0,
    skills: [],
    englishLevel: "A1",
    seniority: "Junior",
    currentSalary: 1,
    expectedSalary: targetSalary,
    availability: "Immediate",
    location: "",
    remoteOnly: false,
    status: "Active"
  };

  return binarySearchIndexInSortedArray(
    sortedCandidates,
    targetCandidate,
    (left, right) => left.expectedSalary - right.expectedSalary
  );
}
