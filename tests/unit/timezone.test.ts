import { describe, expect, it } from 'vitest';
import {
  COMMON_TIME_ZONES,
  DEFAULT_TIME_ZONE,
  addMinutes,
  formatDuration,
  formatEventDateBadge,
  formatEventDateLong,
  formatEventDateShort,
  formatEventTimeRange,
  formatTimeInTimeZone,
  formatTimeZoneLabel,
  getZonedParts,
  isValidTimeZone,
  toDateTimeLocalValue,
  zonedDateTimeToUtc,
} from '@/lib/timezone';

describe('fusuri orare și formatare localizată', () => {
  it('validează fusurile orare IANA', () => {
    expect(isValidTimeZone('Europe/Bucharest')).toBe(true);
    expect(isValidTimeZone('America/New_York')).toBe(true);
    expect(isValidTimeZone('UTC')).toBe(true);
    expect(isValidTimeZone('Mars/Olympus')).toBe(false);
    expect(isValidTimeZone('')).toBe(false);
    expect(DEFAULT_TIME_ZONE).toBe('Europe/Bucharest');
    expect(COMMON_TIME_ZONES.map((zone) => zone.value)).toContain('Europe/Bucharest');
    expect(COMMON_TIME_ZONES.map((zone) => zone.value)).toContain('Europe/London');
  });

  it('convertește ora locală în UTC ținând cont de ora de vară', () => {
    const winter = zonedDateTimeToUtc('2026-01-15', '19:00', 'Europe/Bucharest');
    expect(winter.toISOString()).toBe('2026-01-15T17:00:00.000Z');

    const summer = zonedDateTimeToUtc('2026-07-15', '19:00', 'Europe/Bucharest');
    expect(summer.toISOString()).toBe('2026-07-15T16:00:00.000Z');

    const newYork = zonedDateTimeToUtc('2026-01-15', '19:00', 'America/New_York');
    expect(newYork.toISOString()).toBe('2026-01-16T00:00:00.000Z');

    const utc = zonedDateTimeToUtc('2026-03-15', '08:30', 'UTC');
    expect(utc.toISOString()).toBe('2026-03-15T08:30:00.000Z');
  });

  it('respinge orele inexistente la trecerea la ora de vară și fusurile invalide', () => {
    expect(() => zonedDateTimeToUtc('2026-03-29', '03:30', 'Europe/Bucharest')).toThrow();
    expect(() => zonedDateTimeToUtc('2026-03-08', '02:30', 'America/New_York')).toThrow();
    expect(() => zonedDateTimeToUtc('2026-01-15', '19:00', 'Nu/Exista')).toThrow();
    expect(() => zonedDateTimeToUtc('2026-13-01', '19:00', 'Europe/Bucharest')).toThrow();
  });

  it('adaugă minute corect', () => {
    const start = new Date('2026-01-15T17:00:00.000Z');
    expect(addMinutes(start, 120).toISOString()).toBe('2026-01-15T19:00:00.000Z');
  });

  it('formatează data lungă în română și engleză', () => {
    const instant = '2026-01-15T17:00:00.000Z';
    const ro = formatEventDateLong(instant, 'Europe/Bucharest', 'ro');
    const en = formatEventDateLong(instant, 'Europe/Bucharest', 'en');

    expect(ro).toContain('ianuarie');
    expect(ro).toContain('2026');
    expect(ro).toContain('19:00');
    expect(ro.charAt(0)).toBe(ro.charAt(0).toUpperCase());

    expect(en).toContain('January');
    expect(en).toContain('2026');
    expect(en).toContain('19:00');
    expect(en.toLowerCase()).toContain('thursday');
    expect(ro.toLowerCase()).toContain('joi');
  });

  it('formatează ora, intervalul și data scurtă localizat', () => {
    const start = '2026-01-15T17:00:00.000Z';
    const end = '2026-01-15T19:00:00.000Z';
    expect(formatTimeInTimeZone(start, 'Europe/Bucharest', 'ro')).toBe('19:00');
    expect(formatTimeInTimeZone(end, 'Europe/Bucharest', 'en')).toBe('21:00');
    expect(formatEventTimeRange(start, end, 'Europe/Bucharest', 'ro')).toBe('19:00 – 21:00');

    const shortRo = formatEventDateShort(start, 'Europe/Bucharest', 'ro');
    const shortEn = formatEventDateShort(start, 'Europe/Bucharest', 'en');
    expect(shortRo).toContain('2026');
    expect(shortEn).toContain('2026');
    expect(shortEn).toContain('19:00');
    expect(shortEn.toLowerCase()).toContain('jan');
  });

  it('extrage părțile unei date în fusul orar al evenimentului', () => {
    const parts = getZonedParts('2026-01-15T17:00:00.000Z', 'Europe/Bucharest', 'ro');
    expect(parts.year).toBe(2026);
    expect(parts.month).toBe(1);
    expect(parts.day).toBe(15);
    expect(parts.hour).toBe(19);
    expect(parts.minute).toBe(0);
    expect(parts.weekdayShort.length).toBeGreaterThan(0);
    expect(parts.monthShort.length).toBeGreaterThan(0);
  });

  it('construiește insigna de dată cu lună și zi cu majuscule', () => {
    const badge = formatEventDateBadge('2026-01-15T17:00:00.000Z', 'Europe/Bucharest', 'ro');
    expect(badge.day).toBe('15');
    expect(badge.month).toBe(badge.month.toUpperCase());
    expect(badge.weekday).toBe(badge.weekday.toUpperCase());
    expect(badge.month.length).toBeGreaterThan(0);
  });

  it('formatează durata lizibil', () => {
    expect(formatDuration(0)).toBe('0 min');
    expect(formatDuration(-10)).toBe('0 min');
    expect(formatDuration(45)).toBe('45 min');
    expect(formatDuration(60)).toBe('1 h');
    expect(formatDuration(90)).toBe('1 h 30 min');
    expect(formatDuration(125)).toBe('2 h 5 min');
  });

  it('etichetează fusul orar cu abrevierea curentă', () => {
    const label = formatTimeZoneLabel('Europe/Bucharest', 'ro');
    expect(label).toContain('Europe/Bucharest');
    expect(label).toMatch(/\(.+\)/);
    expect(formatTimeZoneLabel('UTC', 'en')).toContain('UTC');
  });

  it('produce valoarea pentru input datetime-local', () => {
    const value = toDateTimeLocalValue(new Date('2026-01-15T17:05:00.000Z'));
    expect(value).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/);
  });
});
