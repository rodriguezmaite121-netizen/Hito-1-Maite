export type CountryOfResidence = "España" | "Estados Unidos" | "Otro";

export type InterestSector =
  | "Tecnología"
  | "Retail"
  | "Servicios Financieros"
  | "Consultoría"
  | "Otro";

export type EnglishLevel = "Básico" | "Intermedio" | "Avanzado" | "Nativo";

export type AvailabilityOption =
  | "Inmediata"
  | "1 mes"
  | "2-3 meses"
  | "Solo explorando";

export interface TalentCandidate {
  fullName: string;
  email: string;
  phone: string;
  country: CountryOfResidence;
  yearsExperience: number;
  sector: InterestSector;
  englishLevel: EnglishLevel;
  availability: AvailabilityOption;
  linkedInUrl?: string;
  comments?: string;
  acceptedDataPolicy: boolean;
  createdAtIso: string;
}

export interface TalentCandidateRecord extends TalentCandidate {
  hasLinkedIn: () => boolean;
  isSeniorProfile: () => boolean;
  displaySummary: () => string;
}

export interface NexovaCompanyProfile {
  name: string;
  foundedYear: number;
  headquarters: string;
  expansionOffice: string;
  businessLines: string[];
  annualRevenueUsd: number;
}

export interface TalentSummaryReport {
  totalCandidates: number;
  candidatesBySector: Record<InterestSector, number>;
  candidatesByCountry: Record<CountryOfResidence, number>;
  averageExperience: number;
  mostExperienced?: TalentCandidate;
  leastExperienced?: TalentCandidate;
}

export interface ValidationError {
  field: keyof TalentCandidate | "form";
  message: string;
}

export const nexovaProfile: NexovaCompanyProfile = {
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

export const sampleCandidate: TalentCandidateRecord = {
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
