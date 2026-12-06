export interface History<T> {
  push(value: T): void;
  values(): T[];
}

/** Keeps only the latest `capacity` values. */
export function createHistory<T>(capacity: number): History<T> {
  const items: T[] = [];

  return {
    push(value) {
      items.push(value);

      if (items.length > capacity) {
        items.splice(0, items.length - capacity);
      }
    },
    values() {
      return [...items];
    },
  };
}
