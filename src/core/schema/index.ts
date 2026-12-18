import type { z } from 'zod';
import { ErasFile, Era } from './eras';
import { OrdersFile, Order } from './orders';
import { SagaEntry, WorkType } from './saga';
import { WorksFile, Work, Season } from './works';
import { Continuity, Verdict } from './common';
import { PlanetsFile, Planet, FactionsFile, Faction, ShipsFile, Ship, GlossaryFile, GlossaryTerm } from './encyclopedia';
import { QuizFile, Question, Difficulty } from './quiz';
import { TimelineFile, TimelineEvent } from './timeline';
import { CharactersFile, Character, RelationsFile, Relation, TreesFile, Tree, RelationType } from './characters';

export { SagasFile } from './saga';

/** Archivos de datos que reconoce cada saga → su esquema. Los que falten se toman como lista vacía. */
export const sagaFileSchemas = {
  'eras.json': ErasFile,
  'works.json': WorksFile,
  'orders.json': OrdersFile,
  'characters.json': CharactersFile,
  'relations.json': RelationsFile,
  'trees.json': TreesFile,
  'timeline.json': TimelineFile,
  'quiz.json': QuizFile,
  'factions.json': FactionsFile,
  'planets.json': PlanetsFile,
  'ships.json': ShipsFile,
  'glossary.json': GlossaryFile,
} as const;

export type SagaFileName = keyof typeof sagaFileSchemas;

export type Saga = z.infer<typeof SagaEntry>;
export type Era = z.infer<typeof Era>;
export type Work = z.infer<typeof Work>;
export type Season = z.infer<typeof Season>;
export type Order = z.infer<typeof Order>;
export type WorkType = z.infer<typeof WorkType>;
export type Continuity = z.infer<typeof Continuity>;
export type Verdict = z.infer<typeof Verdict>;
export type Character = z.infer<typeof Character>;
export type Relation = z.infer<typeof Relation>;
export type RelationType = z.infer<typeof RelationType>;
export type Tree = z.infer<typeof Tree>;
export type TimelineEvent = z.infer<typeof TimelineEvent>;
export type Question = z.infer<typeof Question>;
export type Difficulty = z.infer<typeof Difficulty>;
export type Planet = z.infer<typeof Planet>;
export type Faction = z.infer<typeof Faction>;
export type Ship = z.infer<typeof Ship>;
export type GlossaryTerm = z.infer<typeof GlossaryTerm>;
