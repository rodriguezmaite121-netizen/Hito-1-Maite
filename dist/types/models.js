"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sampleCandidate = exports.nexovaProfile = void 0;
exports.nexovaProfile = {
    name: "Nexova",
    foundedYear: 2011,
    headquarters: "Valencia, España",
    expansionOffice: "Miami, Estados Unidos",
    businessLines: [
        "Headhunting ejecutivo",
        "Outsourcing de atención al cliente",
        "Formación corporativa"
    ],
    annualRevenueUsd: 8000000
};
exports.sampleCandidate = {
    fullName: "Lucia Perez",
    email: "lucia.perez@example.com",
    phone: "+34 612 345 678",
    country: "España",
    yearsExperience: 7,
    sector: "Tecnología",
    englishLevel: "Avanzado",
    availability: "1 mes",
    linkedInUrl: "https://linkedin.com/in/lucia-perez",
    comments: "Busco crecimiento en equipos de alto rendimiento.",
    acceptedDataPolicy: true,
    createdAtIso: "2026-07-18T00:00:00.000Z",
    hasLinkedIn() {
        return typeof this.linkedInUrl === "string" && this.linkedInUrl.length > 0;
    },
    isSeniorProfile() {
        return this.yearsExperience >= 5;
    },
    displaySummary() {
        return `${this.fullName} - ${this.sector} - ${this.yearsExperience} años de experiencia`;
    }
};
