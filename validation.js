(() => {
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PHONE_REGEX = /^\+\d{1,4}\s[\d\s-]{6,}$/;
  const URL_REGEX = /^https?:\/\/\S+$/;
  const TWO_WORDS_REGEX = /^\S+\s+\S+/;

  const COUNTRY_VALUES = ["España", "Estados Unidos", "Otro"];
  const SECTOR_VALUES = ["Tecnología", "Retail", "Servicios Financieros", "Consultoría", "Otro"];
  const ENGLISH_LEVEL_VALUES = ["Básico", "Intermedio", "Avanzado", "Nativo"];
  const AVAILABILITY_VALUES = ["Inmediata", "1 mes", "2-3 meses", "Solo explorando"];

  const MESSAGES = {
    fullName: "El nombre debe contener al menos nombre y apellido",
    email: "Ingresa un email válido (ejemplo: nombre@empresa.com)",
    phone: "El teléfono debe incluir código de país (ejemplo: +34 612 345 678)",
    country: "Selecciona tu país de residencia",
    yearsExperience: "Los años de experiencia deben estar entre 0 y 50",
    sector: "Selecciona el sector de tu interés",
    englishLevel: "Indica tu nivel de inglés",
    availability: "Selecciona tu disponibilidad",
    linkedInUrl: "Si incluyes LinkedIn, debe ser una URL válida",
    acceptedDataPolicy: "Debes aceptar la política de tratamiento de datos para continuar"
  };

  const SERVICE_INQUIRY_MESSAGE = "¿Eres una empresa buscando talento? Escríbenos a contacto@nexova.com";

  function byId(id) {
    return document.getElementById(id);
  }

  function getAvailabilityValue() {
    const checked = document.querySelector("input[name='availability']:checked");
    return checked ? checked.value : "";
  }

  function getCandidateFromForm() {
    const yearsRaw = byId("yearsExperience").value.trim();
    const yearsValue = Number(yearsRaw);

    return {
      fullName: byId("fullName").value.trim(),
      email: byId("email").value.trim(),
      phone: byId("phone").value.trim(),
      country: byId("country").value,
      yearsExperience: Number.isNaN(yearsValue) ? -1 : yearsValue,
      sector: byId("sector").value,
      englishLevel: byId("englishLevel").value,
      availability: getAvailabilityValue(),
      linkedInUrl: byId("linkedInUrl").value.trim(),
      comments: byId("comments").value,
      acceptedDataPolicy: byId("acceptedDataPolicy").checked
    };
  }

  function validateRequiredFields(candidate) {
    const errors = [];

    if (!TWO_WORDS_REGEX.test(candidate.fullName)) {
      errors.push({ field: "fullName", message: MESSAGES.fullName });
    }
    if (!EMAIL_REGEX.test(candidate.email)) {
      errors.push({ field: "email", message: MESSAGES.email });
    }
    if (!PHONE_REGEX.test(candidate.phone)) {
      errors.push({ field: "phone", message: MESSAGES.phone });
    }
    if (!COUNTRY_VALUES.includes(candidate.country)) {
      errors.push({ field: "country", message: MESSAGES.country });
    }
    if (candidate.yearsExperience < 0 || candidate.yearsExperience > 50) {
      errors.push({ field: "yearsExperience", message: MESSAGES.yearsExperience });
    }
    if (!SECTOR_VALUES.includes(candidate.sector)) {
      errors.push({ field: "sector", message: MESSAGES.sector });
    }
    if (!ENGLISH_LEVEL_VALUES.includes(candidate.englishLevel)) {
      errors.push({ field: "englishLevel", message: MESSAGES.englishLevel });
    }
    if (!AVAILABILITY_VALUES.includes(candidate.availability)) {
      errors.push({ field: "availability", message: MESSAGES.availability });
    }

    return errors;
  }

  function validateOptionalFields(candidate) {
    const errors = [];

    if (candidate.linkedInUrl && !URL_REGEX.test(candidate.linkedInUrl)) {
      errors.push({ field: "linkedInUrl", message: MESSAGES.linkedInUrl });
    }

    if (candidate.comments.length > 500) {
      const remaining = 500 - candidate.comments.length;
      errors.push({
        field: "comments",
        message: `Los comentarios no pueden exceder 500 caracteres (quedan ${remaining})`
      });
    }

    return errors;
  }

  function validatePolicy(candidate) {
    if (candidate.acceptedDataPolicy) {
      return [];
    }
    return [{ field: "acceptedDataPolicy", message: MESSAGES.acceptedDataPolicy }];
  }

  function validateCandidate(candidate) {
    return [
      ...validateRequiredFields(candidate),
      ...validateOptionalFields(candidate),
      ...validatePolicy(candidate)
    ];
  }

  function clearErrors() {
    const allErrors = document.querySelectorAll("[id^='error-']");
    allErrors.forEach((errorNode) => {
      errorNode.textContent = "";
    });
  }

  function showErrors(errors) {
    errors.forEach((error) => {
      const target = byId(`error-${error.field}`);
      if (target) {
        target.textContent = error.message;
      }
    });
  }

  function updateCommentsCounter() {
    const comments = byId("comments").value;
    const counter = byId("comments-counter");
    const visibleLength = Math.min(comments.length, 500);
    counter.textContent = `${visibleLength} / 500`;
  }

  function setupForm() {
    const form = byId("talent-form");
    const successMessage = byId("success-message");
    const serviceInquiry = byId("service-inquiry-message");

    if (!form || !successMessage || !serviceInquiry) {
      return;
    }

    serviceInquiry.textContent = SERVICE_INQUIRY_MESSAGE;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors();
      successMessage.classList.add("hidden");

      const candidate = getCandidateFromForm();
      const errors = validateCandidate(candidate);

      if (errors.length > 0) {
        showErrors(errors);
        return;
      }

      form.reset();
      updateCommentsCounter();
      successMessage.classList.remove("hidden");
    });

    byId("comments").addEventListener("input", updateCommentsCounter);
  }

  document.addEventListener("DOMContentLoaded", setupForm);
})();
