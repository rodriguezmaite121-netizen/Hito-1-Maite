"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.linearSearch = linearSearch;
exports.binarySearch = binarySearch;
function linearSearch(items, target, areEqual) {
    if (items.length === 0) {
        return -1;
    }
    for (let index = 0; index < items.length; index += 1) {
        if (areEqual(items[index], target)) {
            return index;
        }
    }
    return -1;
}
function binarySearch(sortedItems, target, compareFn) {
    if (sortedItems.length === 0) {
        return -1;
    }
    let left = 0;
    let right = sortedItems.length - 1;
    while (left <= right) {
        const middle = Math.floor((left + right) / 2);
        const comparison = compareFn(sortedItems[middle], target);
        if (comparison === 0) {
            return middle;
        }
        if (comparison < 0) {
            left = middle + 1;
        }
        else {
            right = middle - 1;
        }
    }
    return -1;
}
