import {
  Candidate,
  SelectionProcess,
  ValidationResult,
  Vacancy
} from "../types/models";

export function isValidEmail(email: string): boolean {
  const trimmedEmail = email.trim();
  const atIndex = trimmedEmail.indexOf("@");
  const lastDotIndex = trimmedEmail.lastIndexOf(".");

  return (
    atIndex > 0 &&
    lastDotIndex > atIndex + 1 &&
    lastDotIndex < trimmedEmail.length - 1 &&
    !trimmedEmail.includes(" ")
  );
}

export function validateCandidate(candidate: Candidate): ValidationResult {
  const errors: string[] = [];

  if (candidate.id.trim().length === 0) {
    errors.push("id de candidate no debe estar vacío");
  }

  if (candidate.fullName.trim().length === 0) {
    errors.push("fullName de candidate no debe estar vacío");
  }

  if (candidate.yearsOfExperience < 0 || candidate.yearsOfExperience > 50) {
    errors.push("yearsOfExperience debe ser >= 0 y <= 50");
  }

  if (candidate.currentSalary <= 0) {
    errors.push("currentSalary debe ser > 0");
  }

  if (candidate.expectedSalary <= 0) {
    errors.push("expectedSalary debe ser > 0");
  }

  if (candidate.skills.length === 0) {
    errors.push("skills debe contener al menos 1 habilidad");
  }

  if (candidate.skills.some((skill) => skill.trim().length === 0)) {
    errors.push("skills no debe contener valores vacíos");
  }

  if (!isValidEmail(candidate.email)) {
    errors.push("email debe tener un formato válido básico");
  }

  if (candidate.phone.trim().length === 0) {
    errors.push("phone no debe estar vacío");
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

export function validateVacancy(vacancy: Vacancy): ValidationResult {
  const errors: string[] = [];

  if (vacancy.id.trim().length === 0) {
    errors.push("id de vacancy no debe estar vacío");
  }

  if (vacancy.title.trim().length === 0) {
    errors.push("title de vacancy no debe estar vacío");
  }

  if (vacancy.companyName.trim().length === 0) {
    errors.push("companyName de vacancy no debe estar vacío");
  }

  if (vacancy.requiredSkills.length === 0) {
    errors.push("requiredSkills debe contener al menos 1 habilidad");
  }

  if (vacancy.requiredSkills.some((skill) => skill.trim().length === 0)) {
    errors.push("requiredSkills no debe contener valores vacíos");
  }

  if (vacancy.minYearsExperience < 0) {
    errors.push("minYearsExperience debe ser >= 0");
  }

  if (vacancy.maxYearsExperience < vacancy.minYearsExperience) {
    errors.push("maxYearsExperience debe ser >= minYearsExperience");
  }

  if (vacancy.salaryRangeMin <= 0 || vacancy.salaryRangeMax <= 0) {
    errors.push("salaryRangeMin y salaryRangeMax deben ser > 0");
  }

  if (vacancy.salaryRangeMax < vacancy.salaryRangeMin) {
    errors.push("salaryRangeMax debe ser >= salaryRangeMin");
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

export function validateSelectionProcess(process: SelectionProcess): ValidationResult {
  const errors: string[] = [];

  if (process.id.trim().length === 0) {
    errors.push("id de selectionProcess no debe estar vacío");
  }

  if (process.candidateId.trim().length === 0) {
    errors.push("candidateId de selectionProcess no debe estar vacío");
  }

  if (process.vacancyId.trim().length === 0) {
    errors.push("vacancyId de selectionProcess no debe estar vacío");
  }

  if (process.score < 0 || process.score > 100) {
    errors.push("score de selectionProcess debe estar entre 0 y 100");
  }

  if (Number.isNaN(process.createdAt.getTime()) || Number.isNaN(process.updatedAt.getTime())) {
    errors.push("createdAt y updatedAt deben ser fechas válidas");
  } else if (process.updatedAt.getTime() < process.createdAt.getTime()) {
    errors.push("updatedAt no puede ser menor que createdAt");
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

export function validateCandidateAndVacancyBeforeProcessing(
  candidate: Candidate,
  vacancy: Vacancy
): ValidationResult {
  const candidateValidation = validateCandidate(candidate);
  const vacancyValidation = validateVacancy(vacancy);

  return {
    valid: candidateValidation.valid && vacancyValidation.valid,
    errors: [...candidateValidation.errors, ...vacancyValidation.errors]
  };
}
