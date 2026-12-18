/**
 * Two small helpers that let the React components write markup the way the
 * Astro templates they came from did, so the HTML they render is unchanged.
 */
import type { CSSProperties } from 'react';

type ClassValue = string | number | null | undefined | false | ClassValue[] | Record<string, unknown>;

/**
 * Astro's `class:list`: strings, arrays (nested) and `{ name: condition }`
 * objects, falsy entries dropped, duplicates removed, joined with spaces.
 */
export function cx(...values: ClassValue[]): string {
  const out: string[] = [];
  const add = (value: ClassValue) => {
    if (!value && value !== 0) return;
    if (Array.isArray(value)) value.forEach(add);
    else if (typeof value === 'object') {
      for (const [name, on] of Object.entries(value)) if (on) add(name);
    } else {
      for (const name of String(value).split(/\s+/)) if (name && !out.includes(name)) out.push(name);
    }
  };
  values.forEach(add);
  return out.join(' ');
}

/**
 * A CSS declaration string (`"--index: 2; top: 4px"`), as the templates wrote
 * inline styles, turned into the object React's `style` takes. Custom
 * properties keep their names; everything else is camel-cased, with vendor
 * prefixes as React expects them (`-webkit-mask` → `WebkitMask`). Values stay
 * strings, so React never appends a unit of its own.
 */
export function css(style: string | CSSProperties | null | undefined): CSSProperties | undefined {
  if (style == null || style === '') return undefined;
  if (typeof style !== 'string') return style;
  const out: Record<string, string> = {};
  for (const declaration of splitDeclarations(style)) {
    const colon = declaration.indexOf(':');
    if (colon < 0) continue;
    const property = declaration.slice(0, colon).trim();
    const value = declaration.slice(colon + 1).trim();
    if (!property) continue;
    if (property.startsWith('--')) {
      out[property] = value;
      continue;
    }
    const camel = property
      .replace(/^-ms-/, 'ms-')
      .replace(/^-(webkit|moz|o)-/, (_, vendor: string) => `${vendor[0].toUpperCase()}${vendor.slice(1)}-`)
      .replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    out[camel] = value;
  }
  return out as CSSProperties;
}

/** Splits on `;` outside parentheses and quotes, so `url(a;b)` stays whole. */
function splitDeclarations(style: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let quote = '';
  let start = 0;
  for (let i = 0; i < style.length; i++) {
    const ch = style[i];
    if (quote) {
      if (ch === quote) quote = '';
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === ';' && depth === 0) {
      parts.push(style.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(style.slice(start));
  return parts.map((part) => part.trim()).filter(Boolean);
}
