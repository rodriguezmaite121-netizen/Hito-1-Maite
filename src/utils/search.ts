export function linearSearch<T, U>(
  items: T[],
  target: U,
  areEqual: (item: T, targetItem: U) => boolean
): number {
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

export function binarySearch<T, U>(
  sortedItems: T[],
  target: U,
  compareFn: (item: T, targetItem: U) => number
): number {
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
    } else {
      right = middle - 1;
    }
  }

  return -1;
}
