(function () {
  "use strict";

  function renderCandidateCard(candidate) {
    if (!candidate) return "";
    return `<div class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h3 class="font-bold text-slate-900">${candidate.fullName}</h3>
          <p class="text-xs text-slate-500 mt-0.5">${candidate.id}</p>
        </div>
        <span class="inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-800">${candidate.seniority}</span>
      </div>
      <div class="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
        <span class="text-slate-500">Email:</span>
        <span class="text-slate-700">${candidate.email}</span>
        <span class="text-slate-500">Teléfono:</span>
        <span class="text-slate-700">${candidate.phone}</span>
        <span class="text-slate-500">Experiencia:</span>
        <span class="text-slate-700">${candidate.yearsOfExperience} años</span>
        <span class="text-slate-500">Salario esperado:</span>
        <span class="text-slate-700">$${candidate.expectedSalary.toLocaleString()}</span>
        <span class="text-slate-500">Disponibilidad:</span>
        <span class="text-slate-700">${candidate.availability}</span>
        <span class="text-slate-500">Ubicación:</span>
        <span class="text-slate-700">${candidate.location}</span>
      </div>
      <div class="mt-2 flex flex-wrap gap-1">
        ${candidate.skills.map(function (skill) {
          return '<span class="inline-flex items-center rounded-md bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-700 ring-1 ring-sky-200">' + skill + '</span>';
        }).join("")}
      </div>
    </div>`;
  }

  function renderCandidateList(candidates, container) {
    if (!candidates || candidates.length === 0) {
      container.innerHTML = '<p class="text-sm text-slate-400">No se encontraron candidatos.</p>';
      return;
    }
    let html = '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">';
    for (let i = 0; i < candidates.length; i++) {
      html += renderCandidateCard(candidates[i]);
    }
    html += '</div>';
    container.innerHTML = html;
  }

  function getActiveSkills() {
    const buttons = document.querySelectorAll(".btn-filter-skill.active");
    const skills = [];
    for (let i = 0; i < buttons.length; i++) {
      skills.push(buttons[i].getAttribute("data-skill"));
    }
    return skills;
  }

  function getActiveSeniority() {
    const active = document.querySelector(".btn-filter-seniority.active");
    return active ? active.getAttribute("data-seniority") : null;
  }

  function getActiveAvailability() {
    const active = document.querySelector(".btn-filter-availability.active");
    return active ? active.getAttribute("data-availability") : null;
  }

  function getCurrentFilteredCandidates() {
    let candidates = Nexova.sampleCandidates;
    const skills = getActiveSkills();
    const seniority = getActiveSeniority();
    const availability = getActiveAvailability();

    if (skills.length > 0) {
      candidates = Nexova.filterCandidatesBySkills(candidates, skills);
    }
    if (seniority) {
      candidates = Nexova.filterCandidatesBySeniority(candidates, seniority);
    }
    if (availability) {
      candidates = Nexova.filterCandidatesByAvailability(candidates, [availability]);
    }
    return candidates;
  }

  function updateCandidateList() {
    const filtered = getCurrentFilteredCandidates();
    const container = document.getElementById("candidate-list");
    if (container) {
      renderCandidateList(filtered, container);
    }
    return filtered;
  }

  function showResult(containerId, content) {
    const el = document.getElementById(containerId);
    if (el) {
      el.innerHTML = content;
    }
  }

  function toggleFilterButton(btn) {
    if (!btn) return;
    btn.classList.toggle("active");
    if (btn.classList.contains("active")) {
      btn.classList.add("bg-indigo-600", "text-white", "border-indigo-600");
      btn.classList.remove("bg-white", "text-slate-700", "border-slate-300");
    } else {
      btn.classList.remove("bg-indigo-600", "text-white", "border-indigo-600");
      btn.classList.add("bg-white", "text-slate-700", "border-slate-300");
    }
  }

  function clearActiveFilterGroup(selector) {
    const buttons = document.querySelectorAll(selector);
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].classList.remove("active", "bg-indigo-600", "text-white", "border-indigo-600");
      buttons[i].classList.add("bg-white", "text-slate-700", "border-slate-300");
    }
  }

  function initCandidateList() {
    const container = document.getElementById("candidate-list");
    renderCandidateList(Nexova.sampleCandidates, container);
  }

  function setupFilters() {
    const skillButtons = document.querySelectorAll(".btn-filter-skill");
    for (let i = 0; i < skillButtons.length; i++) {
      skillButtons[i].addEventListener("click", function () {
        toggleFilterButton(this);
        const filtered = updateCandidateList();
        const skills = getActiveSkills();
        const msg = skills.length > 0
          ? "Filtrando por habilidades: <strong>" + skills.join(", ") + "</strong>. Se encontraron <strong>" + filtered.length + "</strong> candidatos."
          : "Filtro de habilidades desactivado. Mostrando todos los candidatos.";
        showResult("result-filtros", '<p class="text-sm text-slate-700">' + msg + "</p>");
      });
    }

    const seniorityButtons = document.querySelectorAll(".btn-filter-seniority");
    for (let j = 0; j < seniorityButtons.length; j++) {
      seniorityButtons[j].addEventListener("click", function () {
        const isActive = this.classList.contains("active");
        clearActiveFilterGroup(".btn-filter-seniority");
        if (!isActive) {
          toggleFilterButton(this);
        }
        const filtered = updateCandidateList();
        const seniority = getActiveSeniority();
        const msg = seniority
          ? "Filtrando por seniority: <strong>" + seniority + "</strong>. Se encontraron <strong>" + filtered.length + "</strong> candidatos."
          : "Filtro de seniority desactivado. Mostrando todos los candidatos.";
        showResult("result-filtros", '<p class="text-sm text-slate-700">' + msg + "</p>");
      });
    }

    const availabilityButtons = document.querySelectorAll(".btn-filter-availability");
    for (let k = 0; k < availabilityButtons.length; k++) {
      availabilityButtons[k].addEventListener("click", function () {
        const isActive = this.classList.contains("active");
        clearActiveFilterGroup(".btn-filter-availability");
        if (!isActive) {
          toggleFilterButton(this);
        }
        const filtered = updateCandidateList();
        const availability = getActiveAvailability();
        const msg = availability
          ? "Filtrando por disponibilidad: <strong>" + availability + "</strong>. Se encontraron <strong>" + filtered.length + "</strong> candidatos."
          : "Filtro de disponibilidad desactivado. Mostrando todos los candidatos.";
        showResult("result-filtros", '<p class="text-sm text-slate-700">' + msg + "</p>");
      });
    }
  }

  function setupSorting() {
    const sortButtons = document.querySelectorAll(".btn-sort");
    for (let i = 0; i < sortButtons.length; i++) {
      sortButtons[i].addEventListener("click", function () {
        const sort = this.getAttribute("data-sort");
        const parts = sort.split("-");
        const field = parts[0];
        const order = parts[1];
        const candidates = getCurrentFilteredCandidates();
        let sorted;

        switch (field) {
          case "salary":
            sorted = Nexova.sortCandidatesBySalary(candidates, order);
            break;
          case "experience":
            sorted = Nexova.sortCandidatesByExperience(candidates, order);
            break;
          case "name":
            sorted = Nexova.sortCandidatesByName(candidates, order);
            break;
          default:
            sorted = candidates;
        }

        const container = document.getElementById("candidate-list");
        renderCandidateList(sorted, container);

        const orderLabel = order === "asc" ? "ascendente" : "descendente";
        const fieldLabel = field === "salary" ? "salario" : field === "experience" ? "experiencia" : "nombre";
        showResult("result-orden", '<p class="text-sm text-slate-700">Ordenado por <strong>' + fieldLabel + "</strong> en orden <strong>" + orderLabel + "</strong>. Total: <strong>" + sorted.length + "</strong> candidatos.</p>");
      });
    }
  }

  function setupSearch() {
    document.getElementById("btn-search-id").addEventListener("click", function () {
      const id = document.getElementById("search-id").value.trim();
      const resultEl = document.getElementById("result-search-id");
      if (!id) {
        resultEl.textContent = "Ingresa un ID.";
        return;
      }
      const candidate = Nexova.findCandidateById(Nexova.sampleCandidates, id);
      if (candidate) {
        resultEl.innerHTML = "✅ Encontrado: <strong>" + candidate.fullName + "</strong> (" + candidate.email + ")";
      } else {
        resultEl.textContent = "❌ No se encontró candidato con ID: " + id;
      }
    });

    document.getElementById("btn-search-email").addEventListener("click", function () {
      const email = document.getElementById("search-email").value.trim();
      const resultEl = document.getElementById("result-search-email");
      if (!email) {
        resultEl.textContent = "Ingresa un email.";
        return;
      }
      const candidate = Nexova.findCandidateByEmail(Nexova.sampleCandidates, email);
      if (candidate) {
        resultEl.innerHTML = "✅ Encontrado: <strong>" + candidate.fullName + "</strong> (" + candidate.id + ")";
      } else {
        resultEl.textContent = "❌ No se encontró candidato con email: " + email;
      }
    });

    document.getElementById("btn-search-salary").addEventListener("click", function () {
      const salary = parseInt(document.getElementById("search-salary").value, 10);
      const resultEl = document.getElementById("result-search-salary");
      if (isNaN(salary)) {
        resultEl.textContent = "Ingresa un salario válido.";
        return;
      }
      const sorted = Nexova.sortCandidatesBySalary(Nexova.sampleCandidates, "asc");
      const index = Nexova.binarySearchCandidateBySalary(sorted, salary);
      if (index >= 0 && index < sorted.length) {
        const candidate = sorted[index];
        resultEl.innerHTML = "✅ Encontrado (índice " + index + "): <strong>" + candidate.fullName + "</strong> - $" + candidate.expectedSalary.toLocaleString();
      } else {
        resultEl.textContent = "❌ No se encontró candidato con salario: $" + salary.toLocaleString();
      }
    });
  }

  function setupScoring() {
    document.getElementById("btn-ranking").addEventListener("click", function () {
      const ranking = Nexova.rankCandidatesForVacancy(Nexova.sampleCandidates, Nexova.sampleVacancy);
      let html = '<div class="space-y-2">';
      html += '<p class="text-sm font-semibold text-slate-700 mb-2">Ranking contra la vacante <strong>"' + Nexova.sampleVacancy.title + '"</strong>:</p>';
      html += '<div class="overflow-x-auto"><table class="min-w-full text-sm divide-y divide-slate-200">';
      html += '<thead><tr class="text-left text-xs font-semibold text-slate-500 uppercase"><th class="px-3 py-2">#</th><th class="px-3 py-2">Candidato</th><th class="px-3 py-2">Seniority</th><th class="px-3 py-2">Puntaje</th></tr></thead><tbody class="divide-y divide-slate-100">';
      for (let i = 0; i < ranking.length; i++) {
        const item = ranking[i];
        const scoreClass = item.score >= 80 ? "text-emerald-700 font-bold" : item.score >= 50 ? "text-amber-700 font-bold" : "text-red-600";
        const barWidth = Math.max(5, item.score);
        html += '<tr class="hover:bg-slate-50">';
        html += '<td class="px-3 py-2 text-slate-500">' + (i + 1) + "</td>";
        html += '<td class="px-3 py-2 font-medium text-slate-800">' + item.candidate.fullName + "</td>";
        html += '<td class="px-3 py-2 text-slate-600">' + item.candidate.seniority + "</td>";
        html += '<td class="px-3 py-2"><span class="' + scoreClass + '">' + item.score + "/100</span>";
        html += '<div class="mt-1 w-full bg-slate-200 rounded-full h-1.5"><div class="bg-current rounded-full h-1.5" style="width:' + barWidth + '%; background-color:' + (item.score >= 80 ? "#059669" : item.score >= 50 ? "#d97706" : "#dc2626") + '"></div></div></td>';
        html += "</tr>";
      }
      html += "</tbody></table></div></div>";
      showResult("result-scoring", html);
    });

    document.getElementById("btn-group-seniority").addEventListener("click", function () {
      const grouped = Nexova.groupCandidatesBySeniority(Nexova.sampleCandidates);
      let html = '<div class="space-y-4">';
      const seniorityKeys = ["Junior", "Semi-Senior", "Senior", "Lead", "Executive"];
      for (let s = 0; s < seniorityKeys.length; s++) {
        const key = seniorityKeys[s];
        const group = grouped[key];
        if (!group || group.length === 0) continue;
        html += '<div>';
        html += '<h4 class="text-sm font-bold text-slate-700 mb-1">' + key + ' (' + group.length + ')</h4>';
        html += '<ul class="list-disc list-inside text-sm text-slate-600 space-y-0.5">';
        for (let c = 0; c < group.length; c++) {
          html += "<li>" + group[c].fullName + " — " + group[c].yearsOfExperience + " años exp.</li>";
        }
        html += "</ul></div>";
      }
      html += "</div>";
      showResult("result-scoring", html);
    });
  }

  function setupReports() {
    const reportButtons = document.querySelectorAll(".btn-report");
    for (let i = 0; i < reportButtons.length; i++) {
      reportButtons[i].addEventListener("click", function () {
        const report = this.getAttribute("data-report");
        const candidates = Nexova.sampleCandidates;
        const processes = Nexova.sampleSelectionProcesses;
        let html = "";

        switch (report) {
          case "counts": {
            const counts = Nexova.countCandidatesByStatus(candidates);
            html = '<div class="space-y-1"><p class="text-sm font-semibold text-slate-700 mb-1">Candidatos por estado:</p>';
            html += '<div class="flex flex-wrap gap-3">';
            for (const status in counts) {
              if (counts.hasOwnProperty(status)) {
                html += '<span class="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm"><strong>' + status + '</strong>: ' + counts[status] + '</span>';
              }
            }
            html += "</div></div>";
            break;
          }
          case "seniority-count": {
            const counts = Nexova.countCandidatesBySeniority(candidates);
            html = '<div class="space-y-1"><p class="text-sm font-semibold text-slate-700 mb-1">Candidatos por seniority:</p>';
            html += '<div class="flex flex-wrap gap-3">';
            for (const seniority in counts) {
              if (counts.hasOwnProperty(seniority)) {
                html += '<span class="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm"><strong>' + seniority + '</strong>: ' + counts[seniority] + '</span>';
              }
            }
            html += "</div></div>";
            break;
          }
          case "salary-totals": {
            const totalExpected = Nexova.calculateTotalExpectedSalary(candidates);
            const totalCurrent = Nexova.calculateTotalCurrentSalary(candidates);
            html = '<div class="space-y-1 text-sm"><p class="font-semibold text-slate-700 mb-1">Totales salariales:</p>';
            html += '<p>💰 Salario esperado total: <strong>$' + totalExpected.toLocaleString() + "</strong></p>";
            html += '<p>💰 Salario actual total: <strong>$' + totalCurrent.toLocaleString() + "</strong></p></div>";
            break;
          }
          case "averages": {
            const avgSalary = Nexova.calculateAverageSalary(candidates);
            const avgExperience = Nexova.calculateAverageExperience(candidates);
            html = '<div class="space-y-1 text-sm"><p class="font-semibold text-slate-700 mb-1">Promedios:</p>';
            html += '<p>📊 Salario esperado promedio: <strong>$' + avgSalary.toLocaleString() + "</strong></p>";
            html += '<p>📊 Experiencia promedio: <strong>' + avgExperience + " años</strong></p></div>";
            break;
          }
          case "extremes": {
            const maxSalary = Nexova.findCandidateWithMaxExpectedSalary(candidates);
            const minSalary = Nexova.findCandidateWithMinExpectedSalary(candidates);
            const maxExp = Nexova.findCandidateWithMaxExperience(candidates);
            const minExp = Nexova.findCandidateWithMinExperience(candidates);
            html = '<div class="space-y-1 text-sm"><p class="font-semibold text-slate-700 mb-1">Valores extremos:</p>';
            html += '<p>🔺 Mayor salario esperado: <strong>' + (maxSalary ? maxSalary.fullName + " — $" + maxSalary.expectedSalary.toLocaleString() : "N/A") + "</strong></p>";
            html += '<p>🔻 Menor salario esperado: <strong>' + (minSalary ? minSalary.fullName + " — $" + minSalary.expectedSalary.toLocaleString() : "N/A") + "</strong></p>";
            html += '<p>🔺 Mayor experiencia: <strong>' + (maxExp ? maxExp.fullName + " — " + maxExp.yearsOfExperience + " años" : "N/A") + "</strong></p>";
            html += '<p>🔻 Menor experiencia: <strong>' + (minExp ? minExp.fullName + " — " + minExp.yearsOfExperience + " años" : "N/A") + "</strong></p></div>";
            break;
          }
          case "top-skills": {
            const topSkills = Nexova.findTopSkills(candidates, 3);
            html = '<div class="space-y-1"><p class="text-sm font-semibold text-slate-700 mb-1">Top 3 habilidades más demandadas:</p>';
            html += '<div class="flex flex-wrap gap-3">';
            for (let t = 0; t < topSkills.length; t++) {
              html += '<span class="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-sm font-medium"><strong>' + topSkills[t].skill + '</strong>: ' + topSkills[t].count + ' candidatos</span>';
            }
            html += "</div></div>";
            break;
          }
          case "fill-rate": {
            const fillRate = Nexova.calculateVacancyFillRate(processes);
            html = '<div class="text-sm"><p class="font-semibold text-slate-700 mb-1">Tasa de cobertura de procesos:</p>';
            html += '<p>📈 Tasa de cobertura: <strong>' + fillRate + "%</strong> (" + processes.length + " procesos, " + processes.filter(function (p) { return p.stage === "Hired"; }).length + " contratados)</p></div>";
            break;
          }
        }

        showResult("result-reportes", html);
      });
    }
  }

  function setupValidations() {
    document.getElementById("btn-validate-candidate").addEventListener("click", function () {
      const result = Nexova.validateCandidate(Nexova.sampleCandidates[0]);
      const statusEmoji = result.valid ? "✅" : "❌";
      const statusClass = result.valid ? "text-emerald-700" : "text-red-600";
      let html = '<div class="text-sm">';
      html += '<p class="font-semibold text-slate-700 mb-1">Validación del candidato <strong>"' + Nexova.sampleCandidates[0].fullName + '"</strong>:</p>';
      html += '<p class="' + statusClass + ' font-bold">' + statusEmoji + " " + (result.valid ? "Válido" : "Inválido") + "</p>";
      if (result.errors.length > 0) {
        html += '<ul class="list-disc list-inside mt-1 space-y-0.5 text-red-600">';
        for (let i = 0; i < result.errors.length; i++) {
          html += "<li>" + result.errors[i] + "</li>";
        }
        html += "</ul>";
      }
      html += "</div>";
      showResult("result-validacion", html);
    });

    document.getElementById("btn-validate-vacancy").addEventListener("click", function () {
      const result = Nexova.validateVacancy(Nexova.sampleVacancy);
      const statusEmoji = result.valid ? "✅" : "❌";
      const statusClass = result.valid ? "text-emerald-700" : "text-red-600";
      let html = '<div class="text-sm">';
      html += '<p class="font-semibold text-slate-700 mb-1">Validación de la vacante <strong>"' + Nexova.sampleVacancy.title + '"</strong>:</p>';
      html += '<p class="' + statusClass + ' font-bold">' + statusEmoji + " " + (result.valid ? "Válida" : "Inválida") + "</p>";
      if (result.errors.length > 0) {
        html += '<ul class="list-disc list-inside mt-1 space-y-0.5 text-red-600">';
        for (let i = 0; i < result.errors.length; i++) {
          html += "<li>" + result.errors[i] + "</li>";
        }
        html += "</ul>";
      }
      html += "</div>";
      showResult("result-validacion", html);
    });

    document.getElementById("btn-validate-process").addEventListener("click", function () {
      const result = Nexova.validateSelectionProcess(Nexova.sampleSelectionProcesses[0]);
      const statusEmoji = result.valid ? "✅" : "❌";
      const statusClass = result.valid ? "text-emerald-700" : "text-red-600";
      let html = '<div class="text-sm">';
      html += '<p class="font-semibold text-slate-700 mb-1">Validación del proceso de selección <strong>"' + Nexova.sampleSelectionProcesses[0].id + '"</strong>:</p>';
      html += '<p class="' + statusClass + ' font-bold">' + statusEmoji + " " + (result.valid ? "Válido" : "Inválido") + "</p>";
      if (result.errors.length > 0) {
        html += '<ul class="list-disc list-inside mt-1 space-y-0.5 text-red-600">';
        for (let i = 0; i < result.errors.length; i++) {
          html += "<li>" + result.errors[i] + "</li>";
        }
        html += "</ul>";
      }
      html += "</div>";
      showResult("result-validacion", html);
    });

    document.getElementById("btn-validate-preprocess").addEventListener("click", function () {
      const result = Nexova.validateCandidateAndVacancyBeforeProcessing(Nexova.sampleCandidates[0], Nexova.sampleVacancy);
      const statusEmoji = result.valid ? "✅" : "❌";
      const statusClass = result.valid ? "text-emerald-700" : "text-red-600";
      let html = '<div class="text-sm">';
      html += '<p class="font-semibold text-slate-700 mb-1">Validación de pre-procesamiento (candidato + vacante):</p>';
      html += '<p class="' + statusClass + ' font-bold">' + statusEmoji + " " + (result.valid ? "Válido" : "Inválido") + "</p>";
      if (result.errors.length > 0) {
        html += '<ul class="list-disc list-inside mt-1 space-y-0.5 text-red-600">';
        for (let i = 0; i < result.errors.length; i++) {
          html += "<li>" + result.errors[i] + "</li>";
        }
        html += "</ul>";
      }
      html += "</div>";
      showResult("result-validacion", html);
    });
  }

  function init() {
    initCandidateList();
    setupFilters();
    setupSorting();
    setupSearch();
    setupScoring();
    setupReports();
    setupValidations();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();