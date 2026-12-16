import { SYLLABUS_PART_1 } from './syllabus-part1';
import { SYLLABUS_PART_2 } from './syllabus-part2';
import type { Subject } from './types';

export const SYLLABUS_VERSION = 'GATE-ECE-2026-v3.0';

export const OFFICIAL_GATE_ECE_SYLLABUS: Subject[] = [
  ...SYLLABUS_PART_1,
  ...SYLLABUS_PART_2,
];
