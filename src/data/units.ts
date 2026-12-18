import type { SectionKey, UnitId, UnitMeta } from '../types';

export const UNITS: UnitMeta[] = [
  {
    id: 1,
    sectionKey: 'unit-1',
    code: 'UNIT 01',
    title: 'Introduction to Software Engineering and SDLC',
    shortTitle: 'Software Engineering & SDLC',
    description:
      'Software engineering principles, process models, requirements engineering, feasibility, and system modelling.',
    questionCount: 51,
  },
  {
    id: 2,
    sectionKey: 'unit-2',
    code: 'UNIT 02',
    title: 'Software Design and Architecture',
    shortTitle: 'Design & Architecture',
    description:
      'Abstraction, modularity, cohesion, coupling, architectural styles, design patterns, and component-based engineering.',
    questionCount: 48,
  },
  {
    id: 3,
    sectionKey: 'unit-3',
    code: 'UNIT 03',
    title: 'Software Testing and Quality Assurance',
    shortTitle: 'Testing & Quality',
    description:
      'Verification, validation, test levels, test design, acceptance testing, SQA, ISO, and CMMI.',
    questionCount: 30,
  },
  {
    id: 4,
    sectionKey: 'unit-4',
    code: 'UNIT 04',
    title: 'Software Project Management',
    shortTitle: 'Project Management',
    description:
      'Planning, estimation, COCOMO, function points, risk, scheduling, SCM, earned value, ISO, and CMMI.',
    questionCount: 30,
  },
  {
    id: 5,
    sectionKey: 'unit-5',
    code: 'UNIT 05',
    title: 'Software Applications and Emerging Trends',
    shortTitle: 'Applications & Trends',
    description:
      'Cloud services, mobile applications, DevOps, open-source software, maintenance, reengineering, and AI.',
    questionCount: 30,
  },
];

export const UNIT_BY_ID: Record<UnitId, UnitMeta> = {
  1: UNITS[0],
  2: UNITS[1],
  3: UNITS[2],
  4: UNITS[3],
  5: UNITS[4],
};

export function getSectionTitle(section: SectionKey): string {
  if (section === 'mixed') {
    return 'Mixed Practice — All 5 Units';
  }
  const unitId = Number(section.replace('unit-', '')) as UnitId;
  const meta = UNIT_BY_ID[unitId];
  return meta ? `${meta.code}: ${meta.title}` : 'Practice Session';
}
