"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequiredFields = validateRequiredFields;
exports.validateOptionalFields = validateOptionalFields;
exports.validateDataPolicyAccepted = validateDataPolicyAccepted;
exports.validateCreatedAtDate = validateCreatedAtDate;
exports.validateTalentCandidate = validateTalentCandidate;
exports.getServiceInquiryMessage = getServiceInquiryMessage;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+\d{1,4}\s[\d\s-]{6,}$/;
const URL_REGEX = /^https?:\/\/\S+$/;
const TWO_WORDS_REGEX = /^\S+\s+\S+/;
const COUNTRY_VALUES = ["España", "Estados Unidos", "Otro"];
const SECTOR_VALUES = [
    "Tecnología",
    "Retail",
    "Servicios Financieros",
    "Consultoría",
    "Otro"
];
const ENGLISH_LEVEL_VALUES = ["Básico", "Intermedio", "Avanzado", "Nativo"];
const AVAILABILITY_VALUES = [
    "Inmediata",
    "1 mes",
    "2-3 meses",
    "Solo explorando"
];
function validateRequiredFields(candidate) {
    const errors = [];
    if (!TWO_WORDS_REGEX.test(candidate.fullName.trim())) {
        errors.push({
            field: "fullName",
            message: "El nombre debe contener al menos nombre y apellido"
        });
    }
    if (!EMAIL_REGEX.test(candidate.email.trim())) {
        errors.push({
            field: "email",
            message: "Ingresa un email válido (ejemplo: nombre@empresa.com)"
        });
    }
    if (!PHONE_REGEX.test(candidate.phone.trim())) {
        errors.push({
            field: "phone",
            message: "El teléfono debe incluir código de país (ejemplo: +34 612 345 678)"
        });
    }
    if (!COUNTRY_VALUES.includes(candidate.country)) {
        errors.push({
            field: "country",
            message: "Selecciona tu país de residencia"
        });
    }
    if (candidate.yearsExperience < 0 || candidate.yearsExperience > 50) {
        errors.push({
            field: "yearsExperience",
            message: "Los años de experiencia deben estar entre 0 y 50"
        });
    }
    if (!SECTOR_VALUES.includes(candidate.sector)) {
        errors.push({
            field: "sector",
            message: "Selecciona el sector de tu interés"
        });
    }
    if (!ENGLISH_LEVEL_VALUES.includes(candidate.englishLevel)) {
        errors.push({
            field: "englishLevel",
            message: "Indica tu nivel de inglés"
        });
    }
    if (!AVAILABILITY_VALUES.includes(candidate.availability)) {
        errors.push({
            field: "availability",
            message: "Selecciona tu disponibilidad"
        });
    }
    return errors;
}
function validateOptionalFields(candidate) {
    const errors = [];
    if (candidate.linkedInUrl && !URL_REGEX.test(candidate.linkedInUrl.trim())) {
        errors.push({
            field: "linkedInUrl",
            message: "Si incluyes LinkedIn, debe ser una URL válida"
        });
    }
    if (candidate.comments && candidate.comments.length > 500) {
        const remaining = 500 - candidate.comments.length;
        errors.push({
            field: "comments",
            message: `Los comentarios no pueden exceder 500 caracteres (quedan ${remaining})`
        });
    }
    return errors;
}
function validateDataPolicyAccepted(candidate) {
    if (candidate.acceptedDataPolicy) {
        return [];
    }
    return [
        {
            field: "acceptedDataPolicy",
            message: "Debes aceptar la política de tratamiento de datos para continuar"
        }
    ];
}
function validateCreatedAtDate(candidate) {
    const parsedDate = Date.parse(candidate.createdAtIso);
    if (Number.isNaN(parsedDate)) {
        return [{ field: "createdAtIso", message: "La fecha de registro no es valida" }];
    }
    return [];
}
function validateTalentCandidate(candidate) {
    return [
        ...validateRequiredFields(candidate),
        ...validateOptionalFields(candidate),
        ...validateDataPolicyAccepted(candidate),
        ...validateCreatedAtDate(candidate)
    ];
}
function getServiceInquiryMessage() {
    return "¿Eres una empresa buscando talento? Escríbenos a contacto@nexova.com";
}
