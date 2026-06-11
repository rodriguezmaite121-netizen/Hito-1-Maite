import { sampleCandidate, TalentCandidate } from "./types/models";
import { filterItems, groupItemsBy, sortItems } from "./utils/collections";
import { binarySearch, linearSearch } from "./utils/search";
import { buildTalentSummaryReport } from "./utils/transformations";
import { validateTalentCandidate } from "./utils/validations";

const candidates: TalentCandidate[] = [
  sampleCandidate,
  {
    fullName: "Carlos Gomez",
    email: "carlos.gomez@example.com",
    phone: "+1 305 555 0191",
    country: "Estados Unidos",
    yearsExperience: 10,
    sector: "Servicios Financieros",
    englishLevel: "Nativo",
    availability: "Inmediata",
    acceptedDataPolicy: true,
    createdAtIso: "2026-07-18T00:10:00.000Z"
  },
  {
    fullName: "Ana Martinez",
    email: "ana.martinez@example.com",
    phone: "+34 611 222 333",
    country: "España",
    yearsExperience: 3,
    sector: "Tecnología",
    englishLevel: "Intermedio",
    availability: "2-3 meses",
    acceptedDataPolicy: true,
    createdAtIso: "2026-07-18T00:20:00.000Z"
  }
];

const validationResult = validateTalentCandidate(sampleCandidate);
const technologyCandidates = filterItems(candidates, (candidate) => candidate.sector === "Tecnología");
const sortedByExperience = sortItems(candidates, (a, b) => a.yearsExperience - b.yearsExperience);
const groupedByCountry = groupItemsBy(candidates, (candidate) => candidate.country);
const linearIndex = linearSearch(candidates, "carlos.gomez@example.com", (candidate, targetEmail) => {
  return candidate.email === targetEmail;
});
const binaryIndex = binarySearch(
  sortedByExperience,
  7,
  (candidate, targetYearsExperience) => candidate.yearsExperience - targetYearsExperience
);
const report = buildTalentSummaryReport(candidates);

console.log("Errores de validacion:", validationResult);
console.log("Candidatos del sector tecnologia:", technologyCandidates.length);
console.log("Agrupados por pais:", groupedByCountry);
console.log("Indice busqueda lineal:", linearIndex);
console.log("Indice busqueda binaria:", binaryIndex);
console.log("Reporte:", report);
