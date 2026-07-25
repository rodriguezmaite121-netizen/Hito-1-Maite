"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterItems = filterItems;
exports.sortItems = sortItems;
exports.groupItemsBy = groupItemsBy;
exports.findFirst = findFirst;
function filterItems(items, predicate) {
    if (items.length === 0) {
        return [];
    }
    return items.filter(predicate);
}
function sortItems(items, compareFn) {
    if (items.length <= 1) {
        return [...items];
    }
    return [...items].sort(compareFn);
}
function groupItemsBy(items, keySelector) {
    return items.reduce((accumulator, item) => {
        const key = keySelector(item);
        if (!accumulator[key]) {
            accumulator[key] = [];
        }
        accumulator[key].push(item);
        return accumulator;
    }, {});
}
function findFirst(items, predicate) {
    if (items.length === 0) {
        return undefined;
    }
    return items.find(predicate);
}
