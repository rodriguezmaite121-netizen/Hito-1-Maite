import { sampleCandidates, sampleSelectionProcesses, sampleVacancy } from "./types/models";
import {
  filterCandidates,
  filterCandidatesByAvailability,
  filterCandidatesBySeniority,
  filterCandidatesBySkills,
  sortCandidatesByCriteria,
  sortCandidatesByExperience,
  sortCandidatesByName,
  sortCandidatesBySalary
} from "./utils/collections";
import {
  binarySearchInSortedArray,
  binarySearchIndexInSortedArray,
  binarySearchCandidateBySalary,
  findCandidateByEmail,
  findCandidateById,
  linearSearchIndexInUnorderedArray,
  linearSearchInUnorderedArray
} from "./utils/search";
import {
  calculateAverageSalary,
  calculateAverageExperience,
  calculateCandidateScore,
  calculateTotalCurrentSalary,
  calculateTotalExpectedSalary,
  calculateVacancyFillRate,
  countCandidatesByStatus,
  countCandidatesBySeniority,
  findCandidateWithMaxExperience,
  findCandidateWithMaxExpectedSalary,
  findCandidateWithMinExperience,
  findCandidateWithMinExpectedSalary,
  findTopSkills,
  groupCandidatesBySeniority,
  rankCandidatesForVacancy
} from "./utils/transformations";
import {
  validateCandidate,
  validateCandidateAndVacancyBeforeProcessing,
  validateSelectionProcess,
  validateVacancy
} from "./utils/validations";

const candidatesWithCoreSkills = filterCandidatesBySkills(sampleCandidates, [
  "typescript",
  "node.js"
]);
const seniorCandidates = filterCandidatesBySeniority(sampleCandidates, "Senior");
const availableCandidates = filterCandidatesByAvailability(sampleCandidates, [
  "Immediate",
  "2 weeks"
]);
const multiCriteriaCandidates = filterCandidates(sampleCandidates, {
  requiredSkills: ["TypeScript"],
  minYearsOfExperience: 4,
  availability: ["1 month", "2 weeks"],
  status: ["Active"]
});
const candidatesSortedBySalary = sortCandidatesBySalary(sampleCandidates, "asc");
const candidatesSortedByExperience = sortCandidatesByExperience(sampleCandidates, "desc");
const candidatesSortedByName = sortCandidatesByName(sampleCandidates, "asc");
const candidatesSortedByMultipleCriteria = sortCandidatesByCriteria(sampleCandidates, [
  { field: "seniority", order: "desc" },
  { field: "expectedSalary", order: "asc" }
]);

const candidateById = findCandidateById(sampleCandidates, "C-2024-0452");
const candidateByEmail = findCandidateByEmail(sampleCandidates, "CAROLINA.SILVA@EMAIL.COM");
const linearSearchCandidate = linearSearchInUnorderedArray(
  sampleCandidates,
  (candidate) => candidate.fullName === "María González"
);
const linearSearchCandidateIndex = linearSearchIndexInUnorderedArray(
  sampleCandidates,
  sampleCandidates[1],
  (left, right) => left.id === right.id
);
const sortedYears = [1, 3, 5, 8, 13, 21];
const binaryYearsIndex = binarySearchIndexInSortedArray(sortedYears, 8, (left, right) => left - right);
const binaryYearsValue = binarySearchInSortedArray(sortedYears, 13, (left, right) => left - right);
const salaryIndex = binarySearchCandidateBySalary(candidatesSortedBySalary, 4200);

const scoreForFirstCandidate = calculateCandidateScore(sampleCandidates[0], sampleVacancy);
const ranking = rankCandidatesForVacancy(sampleCandidates, sampleVacancy);
const bySeniority = groupCandidatesBySeniority(sampleCandidates);

const byStatus = countCandidatesByStatus(sampleCandidates);
const bySeniorityCount = countCandidatesBySeniority(sampleCandidates);
const totalExpectedSalary = calculateTotalExpectedSalary(sampleCandidates);
const totalCurrentSalary = calculateTotalCurrentSalary(sampleCandidates);
const averageSalary = calculateAverageSalary(sampleCandidates);
const averageExperience = calculateAverageExperience(sampleCandidates);
const maxSalaryCandidate = findCandidateWithMaxExpectedSalary(sampleCandidates);
const minSalaryCandidate = findCandidateWithMinExpectedSalary(sampleCandidates);
const maxExperienceCandidate = findCandidateWithMaxExperience(sampleCandidates);
const minExperienceCandidate = findCandidateWithMinExperience(sampleCandidates);
const topSkills = findTopSkills(sampleCandidates, 3);
const fillRate = calculateVacancyFillRate(sampleSelectionProcesses);

const candidateValidation = validateCandidate(sampleCandidates[0]);
const vacancyValidation = validateVacancy(sampleVacancy);
const selectionProcessValidation = validateSelectionProcess(sampleSelectionProcesses[0]);
const preProcessingValidation = validateCandidateAndVacancyBeforeProcessing(
  sampleCandidates[0],
  sampleVacancy
);

console.log("Filter by skills:", candidatesWithCoreSkills.map((candidate) => candidate.id));
console.log("Filter by seniority:", seniorCandidates.map((candidate) => candidate.id));
console.log("Filter by availability:", availableCandidates.map((candidate) => candidate.id));
console.log(
  "Filter by multiple criteria:",
  multiCriteriaCandidates.map((candidate) => candidate.id)
);
console.log("Sort by salary asc:", candidatesSortedBySalary.map((candidate) => candidate.expectedSalary));
console.log(
  "Sort by experience desc:",
  candidatesSortedByExperience.map((candidate) => candidate.yearsOfExperience)
);
console.log("Sort by name asc:", candidatesSortedByName.map((candidate) => candidate.fullName));
console.log(
  "Sort by multiple criteria:",
  candidatesSortedByMultipleCriteria.map((candidate) => ({
    id: candidate.id,
    seniority: candidate.seniority,
    expectedSalary: candidate.expectedSalary
  }))
);

console.log("Find by id:", candidateById?.fullName ?? null);
console.log("Find by email:", candidateByEmail?.fullName ?? null);
console.log("Linear search (unordered) found:", linearSearchCandidate?.id ?? null);
console.log("Linear search (unordered) index:", linearSearchCandidateIndex);
console.log("Binary search (sorted numbers) index:", binaryYearsIndex);
console.log("Binary search (sorted numbers) value:", binaryYearsValue);
console.log("Binary search salary index:", salaryIndex);

console.log("Score first candidate:", scoreForFirstCandidate);
console.log(
  "Ranking:",
  ranking.map((item) => ({ id: item.candidate.id, score: item.score }))
);
console.log("Grouped by seniority:", Object.fromEntries(Object.entries(bySeniority).map(([key, value]) => [key, value.length])));

console.log("Count by status:", byStatus);
console.log("Count by seniority:", bySeniorityCount);
console.log("Total expected salary:", totalExpectedSalary);
console.log("Total current salary:", totalCurrentSalary);
console.log("Average expected salary:", averageSalary);
console.log("Average experience:", averageExperience);
console.log("Max expected salary candidate:", maxSalaryCandidate?.id ?? null);
console.log("Min expected salary candidate:", minSalaryCandidate?.id ?? null);
console.log("Max experience candidate:", maxExperienceCandidate?.id ?? null);
console.log("Min experience candidate:", minExperienceCandidate?.id ?? null);
console.log("Top skills:", topSkills);
console.log("Vacancy fill rate:", fillRate);

console.log("Candidate validation:", candidateValidation);
console.log("Vacancy validation:", vacancyValidation);
console.log("Selection process validation:", selectionProcessValidation);
console.log("Pre-processing validation:", preProcessingValidation);
