export function filterItems<T>(items: T[], predicate: (item: T) => boolean): T[] {
  if (items.length === 0) {
    return [];
  }

  return items.filter(predicate);
}

export function sortItems<T>(items: T[], compareFn: (a: T, b: T) => number): T[] {
  if (items.length <= 1) {
    return [...items];
  }

  return [...items].sort(compareFn);
}

export function groupItemsBy<T, K extends string | number | symbol>(
  items: T[],
  keySelector: (item: T) => K
): Record<K, T[]> {
  return items.reduce(
    (accumulator, item) => {
      const key = keySelector(item);

      if (!accumulator[key]) {
        accumulator[key] = [];
      }

      accumulator[key].push(item);
      return accumulator;
    },
    {} as Record<K, T[]>
  );
}

export function findFirst<T>(items: T[], predicate: (item: T) => boolean): T | undefined {
  if (items.length === 0) {
    return undefined;
  }

  return items.find(predicate);
}
