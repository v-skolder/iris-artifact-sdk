import { describe, expect, it } from 'vitest';
import { placeholder } from '../src/index';

describe('Iris Artifact SDK', () => {
  it('exposes the temporary entry-point export', () => {
    expect(placeholder).toBe(true);
  });
});