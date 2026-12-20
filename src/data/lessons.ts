export interface LessonMeta {title:string; number:number; module:string; scripture:string; reflection:string; source:string}
import type { MarkdownInstance } from 'astro';
export const lessons = Object.values(import.meta.glob<MarkdownInstance<LessonMeta>>('../content/lessons/*.md',{eager:true})).sort((a,b)=>a.frontmatter.number-b.frontmatter.number);
