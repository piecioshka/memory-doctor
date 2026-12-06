import { describe, expect, it } from 'vitest';
import { createHistory } from './history';

describe('createHistory', () => {
  it('keeps values in insertion order', () => {
    const history = createHistory<number>(3);

    history.push(1);
    history.push(2);

    expect(history.values()).toEqual([1, 2]);
  });

  it('drops the oldest values above the capacity', () => {
    const history = createHistory<number>(2);

    [1, 2, 3, 4].forEach((value) => history.push(value));

    expect(history.values()).toEqual([3, 4]);
  });

  it('returns a copy', () => {
    const history = createHistory<number>(2);

    history.push(1);
    history.values().push(99);

    expect(history.values()).toEqual([1]);
  });
});
