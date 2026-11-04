import { isGyleActive } from './GyleUtils';

test('a gyle with a future end time remains active', () => {
  expect(isGyleActive({ dtStarted: 900, dtEnded: 2000 }, 1000)).toBe(true);
});

test('a gyle with a future start time is active immediately', () => {
  expect(isGyleActive({ dtStarted: 1100 }, 1000)).toBe(true);
});

test('a gyle without a start time is inactive', () => {
  expect(isGyleActive({ dtEnded: 2000 }, 1000)).toBe(false);
});

test('a gyle is inactive at and after its end time', () => {
  expect(isGyleActive({ dtStarted: 900, dtEnded: 1000 }, 1000)).toBe(false);
  expect(isGyleActive({ dtStarted: 900, dtEnded: 1000 }, 1001)).toBe(false);
});
