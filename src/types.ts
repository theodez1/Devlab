export interface Diagnostic {type:string;message:string;line?:number;raw?:string;phase?:string}
export interface TestResult {index:number;ok:boolean;expression:string;diagnostic?:Diagnostic}
export interface PythonResult {ok:boolean;output?:string;diagnostic?:Diagnostic;tests?:TestResult[]}
export type Completion='Autonome'|'Avec indice'|'Solution consultée';
export type ProgressMap=Record<number,Completion>;
export interface Profile {name:string;goal:string}
export type Page='Tableau de bord'|'Exercices'|'Défis libres'|'Playground'|'Compte';