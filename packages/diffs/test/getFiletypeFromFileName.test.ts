import { describe, expect, test } from 'bun:test';

import { getFiletypeFromFileName } from '../src/utils/getFiletypeFromFileName';

describe('getFiletypeFromFileName', () => {
  test('detects Agda files', () => {
    expect(getFiletypeFromFileName('src/Data/Nat.agda')).toBe('agda');
  });

  test('keeps Lean and Haskell mappings for proof-oriented files', () => {
    expect(getFiletypeFromFileName('src/Proof.lean')).toBe('lean4');
    expect(getFiletypeFromFileName('src/Main.hs')).toBe('haskell');
    expect(getFiletypeFromFileName('src/Literate.lhs')).toBe('haskell');
  });
});
