import { describe, expect, it } from 'vitest';
import {
  buildClerkCollectionsUpdate,
  buildCollectionsMetadataPatch,
  CLERK_METADATA_KEY,
  countCollections,
  getSlugsByState,
  isCollectionState,
  parseCollections,
  readClerkCollections,
  serializeCollections,
  serializeCollectionsString,
  setCollectionState,
  toggleCollectionState,
  withCollectionsMetadata,
} from '@/lib/collections';

describe('colecția personală (spațiu izolat Clerk unsafeMetadata.boardGameConn)', () => {
  it('citește formatul obiect', () => {
    expect(parseCollections({ uno: 'p', azul: 'w', unknown: 'p', wingspan: 'x' })).toEqual({
      uno: 'p',
      azul: 'w',
    });
  });

  it('citește formatul string Crystalica „slug:stare,slug:stare”', () => {
    expect(parseCollections('uno:p,azul:w;wingspan:p | hitster:w')).toEqual({
      uno: 'p',
      azul: 'w',
      wingspan: 'p',
      hitster: 'w',
    });
  });

  it('citește JSON string, array și tolerează date invalide', () => {
    expect(parseCollections('{"uno":"p","azul":"w"}')).toEqual({ uno: 'p', azul: 'w' });
    expect(parseCollections('["uno:p", "azul:w"]')).toEqual({ uno: 'p', azul: 'w' });
    expect(parseCollections(['uno:w', 'invalid', 'azul:p'])).toEqual({ uno: 'w', azul: 'p' });
    expect(parseCollections('')).toEqual({});
    expect(parseCollections(null)).toEqual({});
    expect(parseCollections(undefined)).toEqual({});
    expect(parseCollections(42)).toEqual({});
    expect(parseCollections({ UNO: 'P', Azul: 'w', ' Wingspan ': ' P ' })).toEqual({
      uno: 'p',
      azul: 'w',
      wingspan: 'p',
    });
    expect(parseCollections({ uno: 'p', invalid: 'x' })).toEqual({ uno: 'p' });
    expect(parseCollections('uno:p,:w,fara-stare')).toEqual({ uno: 'p' });
    expect(parseCollections('{nu-json')).toEqual({});
  });

  it('normalizează slugurile și stările cunoscute', () => {
    expect(parseCollections(' UNO : p ; Azul : w ')).toEqual({ uno: 'p', azul: 'w' });
    expect(parseCollections({ ' uno ': 'p' })).toEqual({ uno: 'p' });
    expect(isCollectionState('p')).toBe(true);
    expect(isCollectionState('w')).toBe(true);
    expect(isCollectionState('x')).toBe(false);
  });

  it('serializează doar sluguri valide, în ordinea catalogului', () => {
    const collections = { azul: 'w' as const, uno: 'p' as const, inexistent: 'p' as const };
    const serialized = serializeCollections(collections);
    expect(Object.keys(serialized)).toEqual(['uno', 'azul']);
    expect(serialized).toEqual({ uno: 'p', azul: 'w' });
    expect(serializeCollectionsString(collections)).toBe('uno:p,azul:w');
  });

  it('setează, comută și șterge stări', () => {
    expect(setCollectionState({}, 'uno', 'p')).toEqual({ uno: 'p' });
    expect(setCollectionState({ uno: 'p' }, 'uno', null)).toEqual({});
    expect(setCollectionState({ uno: 'p' }, 'nu-exista', 'w')).toEqual({ uno: 'p' });

    expect(toggleCollectionState({}, 'azul', 'p')).toEqual({ azul: 'p' });
    expect(toggleCollectionState({ azul: 'p' }, 'azul', 'p')).toEqual({});
    expect(toggleCollectionState({ azul: 'w' }, 'azul', 'p')).toEqual({ azul: 'p' });
    expect(toggleCollectionState({ uno: 'p' }, 'uno', 'w')).toEqual({ uno: 'w' });
    expect(toggleCollectionState({ uno: 'w' }, 'uno', 'w')).toEqual({});
  });

  it('numără și filtrează corect stările', () => {
    const collections = { uno: 'p' as const, azul: 'w' as const, wingspan: 'p' as const };
    expect(countCollections(collections)).toEqual({ inCollection: 2, wishlist: 1 });
    expect(getSlugsByState(collections, 'p')).toEqual(['uno', 'wingspan']);
    expect(getSlugsByState(collections, 'w')).toEqual(['azul']);
    expect(countCollections({})).toEqual({ inCollection: 0, wishlist: 0 });
  });

  it('citește doar spațiul boardGameConn și ignoră cheile Crystalica', () => {
    expect(
      readClerkCollections({
        collections: 'amethyst:p,ruby:w',
        followed: ['alice'],
        boardGameConn: { collections: { uno: 'p', azul: 'w' } },
      }),
    ).toEqual({ uno: 'p', azul: 'w' });

    // Cheia de nivel superior `collections` aparține Crystalica și nu este interpretată.
    expect(readClerkCollections({ collections: { uno: 'p' } })).toEqual({});
    expect(readClerkCollections({ boardGameConn: { collections: 'uno:p,ruby:w,azul:w' } })).toEqual({
      uno: 'p',
      azul: 'w',
    });
    expect(readClerkCollections(null)).toEqual({});
    expect(readClerkCollections({ boardGameConn: 'invalid' })).toEqual({});
  });

  it('construiește patch-ul cu ștergeri explicite pentru updateMetadata (deep-merge)', () => {
    expect(buildCollectionsMetadataPatch({ uno: 'p', azul: 'w' }, { azul: 'p', wingspan: 'w' })).toEqual({
      azul: 'p',
      wingspan: 'w',
      uno: null,
    });
    expect(buildCollectionsMetadataPatch({}, { uno: 'p' })).toEqual({ uno: 'p' });
    expect(buildCollectionsMetadataPatch({ uno: 'p' }, {})).toEqual({ uno: null });
  });

  it('trimite către Clerk doar actualizarea namespaced, fără cheia `collections` a Crystalica', () => {
    const update = buildClerkCollectionsUpdate({ uno: 'p', azul: 'w' }, { azul: 'p', wingspan: 'w' });
    expect(update).toEqual({
      unsafeMetadata: {
        boardGameConn: {
          collections: { azul: 'p', wingspan: 'w', uno: null },
        },
      },
    });
    expect(Object.keys(update.unsafeMetadata)).toEqual(['boardGameConn']);
    expect(JSON.stringify(update)).not.toContain('followed');
  });

  it('păstrează toate celelalte chei din unsafeMetadata, inclusiv datele Crystalica', () => {
    const existing = {
      collections: 'amethyst:p,ruby:w',
      followed: ['alice'],
      favoriteColor: 'teal',
      nested: { ok: true },
      [CLERK_METADATA_KEY]: { other: 1 },
    };
    const updated = withCollectionsMetadata(existing, { azul: 'w', uno: 'p' });
    expect(updated).toEqual({
      collections: 'amethyst:p,ruby:w',
      followed: ['alice'],
      favoriteColor: 'teal',
      nested: { ok: true },
      boardGameConn: { other: 1, collections: { uno: 'p', azul: 'w' } },
    });
    // Obiectul original nu este mutat.
    expect(existing.collections).toBe('amethyst:p,ruby:w');
    expect(existing[CLERK_METADATA_KEY]).toEqual({ other: 1 });
    expect(withCollectionsMetadata(null, { uno: 'p' })).toEqual({
      boardGameConn: { collections: { uno: 'p' } },
    });
  });

  it('BoardGameConn nu folosește cheia de nivel superior `collections`', () => {
    const existing = { collections: 'amethyst:p' };
    const updated = withCollectionsMetadata(existing, { uno: 'p' });
    expect(updated.collections).toBe('amethyst:p');
    expect(updated).toHaveProperty('boardGameConn.collections.uno', 'p');
  });
});
