export interface Exercise { id: string; name: string; muscle: string; equipment: string; pattern: string; secondary: string[] }
export interface TrainingDay { name: string; ids: string[] }
export interface Split { id: number; name: string; days: TrainingDay[] }
export interface SetRecord { load: number; reps: number; rir?: number; done?: boolean }
export interface Row { id: string; sets: SetRecord[] }
export const exercises: Exercise[];
export const splits: Split[];
export function dateKey(date?: Date): string;
export function schedule(date: string, anchor: string, days: TrainingDay[], weekdays: number[], rotation?: boolean): TrainingDay | null;
export function recommend(sets?: SetRecord[], increment?: number, low?: number, high?: number, stalls?: number): { load: number; reps: number; reason: string };
export function volume(rows: Row[], library?: Exercise[]): Record<string, number>;
export function swaps(exercise: Exercise, library: Exercise[], equipment: string[]): Exercise[];
export function readiness(sleep: number, soreness: number): number;
export function ramp(days: number): { factor: number; sets: number };
