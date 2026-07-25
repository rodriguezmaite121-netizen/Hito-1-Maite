"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.countByCategory = countByCategory;
exports.sumBy = sumBy;
exports.averageBy = averageBy;
exports.maxBy = maxBy;
exports.minBy = minBy;
exports.buildTalentSummaryReport = buildTalentSummaryReport;
const INITIAL_SECTOR_COUNTER = {
    "Tecnología": 0,
    Retail: 0,
    "Servicios Financieros": 0,
    "Consultoría": 0,
    Otro: 0
};
const INITIAL_COUNTRY_COUNTER = {
    "España": 0,
    "Estados Unidos": 0,
    Otro: 0
};
function countByCategory(items, categorySelector) {
    return items.reduce((accumulator, item) => {
        const key = categorySelector(item);
        const currentValue = accumulator[key] ?? 0;
        accumulator[key] = currentValue + 1;
        return accumulator;
    }, {});
}
function sumBy(items, valueSelector) {
    return items.reduce((accumulator, item) => accumulator + valueSelector(item), 0);
}
function averageBy(items, valueSelector) {
    if (items.length === 0) {
        return 0;
    }
    return sumBy(items, valueSelector) / items.length;
}
function maxBy(items, valueSelector) {
    if (items.length === 0) {
        return undefined;
    }
    return items.reduce((currentMax, currentItem) => {
        return valueSelector(currentItem) > valueSelector(currentMax) ? currentItem : currentMax;
    });
}
function minBy(items, valueSelector) {
    if (items.length === 0) {
        return undefined;
    }
    return items.reduce((currentMin, currentItem) => {
        return valueSelector(currentItem) < valueSelector(currentMin) ? currentItem : currentMin;
    });
}
function buildTalentSummaryReport(candidates) {
    const totalCandidates = candidates.length;
    const candidatesBySector = candidates.reduce((accumulator, candidate) => {
        accumulator[candidate.sector] += 1;
        return accumulator;
    }, { ...INITIAL_SECTOR_COUNTER });
    const candidatesByCountry = candidates.reduce((accumulator, candidate) => {
        accumulator[candidate.country] += 1;
        return accumulator;
    }, { ...INITIAL_COUNTRY_COUNTER });
    return {
        totalCandidates,
        candidatesBySector,
        candidatesByCountry,
        averageExperience: averageBy(candidates, (candidate) => candidate.yearsExperience),
        mostExperienced: maxBy(candidates, (candidate) => candidate.yearsExperience),
        leastExperienced: minBy(candidates, (candidate) => candidate.yearsExperience)
    };
}
