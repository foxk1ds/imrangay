// Types for ./_tutor.js (shared by the server function and the browser fallback).
export const REDIRECT: string;
export const OFF_TOPIC: string;
export const LEVELS: string[];
export const SYSTEM: string;
export const PROJECT_RULES: string;
export function classify(text: string): 'blocked' | 'learning' | 'open';
export function isProject(text: string): boolean;
export function cleanLevel(level: unknown): string | null;
export function levelNote(level: unknown): string;
export function cyrillicShare(text: string): number;
export function finishReply(text: string): { text: string; redirected: boolean };
export function splitHtml(text: string): { text: string; html: string | null };
export const TEACHER_MODE: string;
