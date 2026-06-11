"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("./types/models");
const collections_1 = require("./utils/collections");
const search_1 = require("./utils/search");
const transformations_1 = require("./utils/transformations");
const validations_1 = require("./utils/validations");
const candidates = [
    models_1.sampleCandidate,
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
const validationResult = (0, validations_1.validateTalentCandidate)(models_1.sampleCandidate);
const technologyCandidates = (0, collections_1.filterItems)(candidates, (candidate) => candidate.sector === "Tecnología");
const sortedByExperience = (0, collections_1.sortItems)(candidates, (a, b) => a.yearsExperience - b.yearsExperience);
const groupedByCountry = (0, collections_1.groupItemsBy)(candidates, (candidate) => candidate.country);
const linearIndex = (0, search_1.linearSearch)(candidates, "carlos.gomez@example.com", (candidate, targetEmail) => {
    return candidate.email === targetEmail;
});
const binaryIndex = (0, search_1.binarySearch)(sortedByExperience, 7, (candidate, targetYearsExperience) => candidate.yearsExperience - targetYearsExperience);
const report = (0, transformations_1.buildTalentSummaryReport)(candidates);
console.log("Errores de validacion:", validationResult);
console.log("Candidatos del sector tecnologia:", technologyCandidates.length);
console.log("Agrupados por pais:", groupedByCountry);
console.log("Indice busqueda lineal:", linearIndex);
console.log("Indice busqueda binaria:", binaryIndex);
console.log("Reporte:", report);
