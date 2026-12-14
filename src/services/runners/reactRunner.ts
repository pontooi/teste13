import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { transform } from 'sucrase';
import { ExecutionResult } from '../../types';

function prepareReactSource(code: string): string {
  // Strip ESM imports (React hooks & React are injected into scope)
  let cleaned = code
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/^\s*import\s+['"][^'"]+['"];?\s*$/gm, '');

  // Handle `export default function Name` or `export default () => ...`
  cleaned = cleaned.replace(/export\s+default\s+function\s+([A-Za-z0-9_$]+)/g, 'function $1');
  cleaned = cleaned.replace(/export\s+default\s+/g, 'const __DefaultExport__ = ');
  cleaned = cleaned.replace(/export\s+(const|let|var|function|class)\s+/g, '$1 ');

  const compiled = transform(cleaned, {
    transforms: ['jsx', 'typescript'],
    jsxRuntime: 'classic',
  }).code;

  return compiled;
}

export function buildReactComponent(
  code: string,
  customConsole: Pick<Console, 'log' | 'warn' | 'error' | 'info'> = console
): React.ComponentType | null {
  const compiled = prepareReactSource(code);

  const wrapped = `
    "use strict";
    ${compiled}
    if (typeof __DefaultExport__ !== 'undefined') return __DefaultExport__;
    if (typeof App !== 'undefined') return App;
    if (typeof Component !== 'undefined') return Component;
    if (typeof Main !== 'undefined') return Main;
    return null;
  `;

  const factory = new Function(
    'React',
    'useState',
    'useEffect',
    'useMemo',
    'useRef',
    'useCallback',
    'useReducer',
    'Fragment',
    'console',
    wrapped
  );

  const Comp = factory(
    React,
    React.useState,
    React.useEffect,
    React.useMemo,
    React.useRef,
    React.useCallback,
    React.useReducer,
    React.Fragment,
    customConsole
  );

  return typeof Comp === 'function' ? Comp : null;
}

export async function runReactCode(code: string): Promise<ExecutionResult> {
  const startTime = performance.now();
  const logs: string[] = [];

  const customConsole: Pick<Console, 'log' | 'warn' | 'error' | 'info'> = {
    log: (...args: any[]) => logs.push(args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ')),
    warn: (...args: any[]) => logs.push('[Aviso] ' + args.map(String).join(' ')),
    error: (...args: any[]) => logs.push('[Erro] ' + args.map(String).join(' ')),
    info: (...args: any[]) => logs.push(args.map(String).join(' ')),
  };

  try {
    const Comp = buildReactComponent(code, customConsole);
    let renderedHtml = '';
    if (Comp) {
      renderedHtml = renderToStaticMarkup(React.createElement(Comp));
    }

    const plainText = renderedHtml
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const parts: string[] = [];
    if (logs.length > 0) {
      parts.push(...logs);
    }
    if (renderedHtml) {
      parts.push(`[Renderização React]\nTexto visível: ${plainText || '(elemento sem texto)'}\nHTML gerado:\n${renderedHtml}`);
    } else if (logs.length === 0) {
      parts.push('Código React compilado com sucesso. Defina "function App() { return (...); }" para renderizar na Visualização Web.');
    }

    return {
      stdout: parts.join('\n\n'),
      executionTimeMs: Math.round(performance.now() - startTime),
    };
  } catch (err: any) {
    return {
      stdout: logs.join('\n'),
      stderr: `Erro React/JSX: ${err.message || String(err)}`,
      executionTimeMs: Math.round(performance.now() - startTime),
    };
  }
}
