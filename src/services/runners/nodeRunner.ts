import { ExecutionResult } from '../../types';

export async function runNodeCode(code: string): Promise<ExecutionResult> {
  const startTime = performance.now();
  const output: string[] = [];

  // In-memory Virtual File System for Node.js fs module lessons
  const vfs = new Map<string, string>([
    [
      'package.json',
      JSON.stringify({ name: 'dualdev-node-app', version: '1.0.0', main: 'index.js' }, null, 2),
    ],
    ['dados.txt', 'Linha 1: Bem-vindo ao Node.js\nLinha 2: JavaScript no Back-end\n'],
    [
      'usuarios.json',
      JSON.stringify(
        [
          { id: 1, nome: 'Ana', cargo: 'Back-end' },
          { id: 2, nome: 'Lucas', cargo: 'Full-Stack' },
        ],
        null,
        2
      ),
    ],
  ]);

  const normalizePath = (p: string) => p.replace(/^\.\//, '').replace(/^\/projeto-node\//, '');

  const fsModule = {
    existsSync: (p: string) => vfs.has(normalizePath(p)),
    readFileSync: (p: string, _enc?: string) => {
      const key = normalizePath(p);
      if (!vfs.has(key)) throw new Error(`ENOENT: no such file or directory, open '${p}'`);
      return vfs.get(key)!;
    },
    writeFileSync: (p: string, data: string) => {
      vfs.set(normalizePath(p), String(data));
    },
    appendFileSync: (p: string, data: string) => {
      const key = normalizePath(p);
      vfs.set(key, (vfs.get(key) || '') + String(data));
    },
    readdirSync: () => Array.from(vfs.keys()),
    unlinkSync: (p: string) => {
      const key = normalizePath(p);
      if (!vfs.has(key)) throw new Error(`ENOENT: file not found '${p}'`);
      vfs.delete(key);
    },
    promises: {
      readFile: async (p: string) => {
        const key = normalizePath(p);
        if (!vfs.has(key)) throw new Error(`ENOENT: no such file or directory, open '${p}'`);
        return vfs.get(key)!;
      },
      writeFile: async (p: string, data: string) => {
        vfs.set(normalizePath(p), String(data));
      },
      readdir: async () => Array.from(vfs.keys()),
    },
  };

  const pathModule = {
    sep: '/',
    join: (...segments: string[]) =>
      segments
        .filter(Boolean)
        .join('/')
        .replace(/\/+/g, '/'),
    resolve: (...segments: string[]) =>
      ('/projeto-node/' + segments.filter(Boolean).join('/')).replace(/\/+/g, '/'),
    basename: (p: string, ext?: string) => {
      const base = p.split('/').filter(Boolean).pop() || '';
      return ext && base.endsWith(ext) ? base.slice(0, -ext.length) : base;
    },
    dirname: (p: string) => {
      const idx = p.lastIndexOf('/');
      return idx <= 0 ? '.' : p.slice(0, idx);
    },
    extname: (p: string) => {
      const base = p.split('/').pop() || '';
      const dot = base.lastIndexOf('.');
      return dot > 0 ? base.slice(dot) : '';
    },
  };

  const osModule = {
    platform: () => 'linux',
    arch: () => 'x64',
    homedir: () => '/home/dev',
    EOL: '\n',
    cpus: () => [
      { model: 'DualDev Virtual CPU', speed: 3200 },
      { model: 'DualDev Virtual CPU', speed: 3200 },
    ],
    totalmem: () => 8 * 1024 * 1024 * 1024,
    freemem: () => 4 * 1024 * 1024 * 1024,
  };

  class EventEmitter {
    private listeners = new Map<string, ((...args: any[]) => void)[]>();
    on(event: string, fn: (...args: any[]) => void) {
      const arr = this.listeners.get(event) || [];
      arr.push(fn);
      this.listeners.set(event, arr);
      return this;
    }
    once(event: string, fn: (...args: any[]) => void) {
      const wrapper = (...args: any[]) => {
        this.off(event, wrapper);
        fn(...args);
      };
      return this.on(event, wrapper);
    }
    off(event: string, fn: (...args: any[]) => void) {
      const arr = this.listeners.get(event) || [];
      this.listeners.set(
        event,
        arr.filter((l) => l !== fn)
      );
      return this;
    }
    emit(event: string, ...args: any[]) {
      const arr = this.listeners.get(event) || [];
      arr.forEach((fn) => fn(...args));
      return arr.length > 0;
    }
    listenerCount(event: string) {
      return (this.listeners.get(event) || []).length;
    }
  }

  const cryptoModule = {
    randomUUID: () => {
      if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
      }
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    },
    randomBytes: (size: number) => ({
      toString: (enc = 'hex') => {
        const bytes = Array.from({ length: size }, () => Math.floor(Math.random() * 256));
        return enc === 'hex'
          ? bytes.map((b) => b.toString(16).padStart(2, '0')).join('')
          : btoa(String.fromCharCode(...bytes));
      },
    }),
    createHash: (_alg: string) => {
      let buf = '';
      return {
        update(data: string) {
          buf += String(data);
          return this;
        },
        digest(enc = 'hex') {
          let h = 2166136261;
          for (let i = 0; i < buf.length; i++) {
            h ^= buf.charCodeAt(i);
            h = Math.imul(h, 16777619);
          }
          const hex = (h >>> 0).toString(16).padStart(8, '0').repeat(4);
          return enc === 'hex' ? hex : btoa(hex);
        },
      };
    },
  };

  const httpModule = {
    createServer: (handler: (req: any, res: any) => void) => {
      return {
        listen: (port: number, cb?: () => void) => {
          if (cb) cb();
          // Simulate two HTTP test requests against the student's server handler
          for (const url of ['/', '/api/status']) {
            let statusCode = 200;
            const headers: Record<string, string> = {};
            let body = '';
            const req = { method: 'GET', url, headers: { host: `localhost:${port}` } };
            const res = {
              statusCode: 200,
              writeHead(code: number, hdrs: Record<string, string> = {}) {
                statusCode = code;
                Object.assign(headers, hdrs);
              },
              setHeader(k: string, v: string) {
                headers[k] = v;
              },
              end(chunk = '') {
                body += String(chunk);
                output.push(`[HTTP GET ${url} -> ${statusCode}] ${body}\n`);
              },
            };
            handler(req, res);
          }
        },
      };
    },
  };

  const nodeRequire = (name: string) => {
    const clean = name.replace(/^node:/, '');
    if (clean === 'fs') return fsModule;
    if (clean === 'fs/promises') return fsModule.promises;
    if (clean === 'path') return pathModule;
    if (clean === 'os') return osModule;
    if (clean === 'events') return { EventEmitter };
    if (clean === 'crypto') return cryptoModule;
    if (clean === 'http') return httpModule;
    if (clean === 'url') return { URL, URLSearchParams };
    throw new Error(`Módulo Node "${name}" não encontrado no sandbox.`);
  };

  const nodeProcess = {
    version: 'v22.12.0',
    platform: 'linux',
    argv: ['node', 'app.js'],
    env: {
      NODE_ENV: 'development',
      PORT: '3000',
      APP_NAME: 'DualDev-API',
    },
    cwd: () => '/projeto-node',
  };

  const nodeBuffer = {
    from: (str: string) => ({
      toString: (enc = 'utf8') => {
        if (enc === 'base64') return btoa(unescape(encodeURIComponent(str)));
        if (enc === 'hex') {
          return Array.from(str)
            .map((c) => c.charCodeAt(0).toString(16).padStart(2, '0'))
            .join('');
        }
        return str;
      },
      length: str.length,
    }),
  };

  const formatArg = (arg: any): string => {
    if (typeof arg === 'object' && arg !== null) {
      try {
        return JSON.stringify(arg, null, 2);
      } catch {
        return String(arg);
      }
    }
    return String(arg);
  };

  const customConsole = {
    log: (...args: any[]) => output.push(args.map(formatArg).join(' ') + '\n'),
    info: (...args: any[]) => output.push(args.map(formatArg).join(' ') + '\n'),
    warn: (...args: any[]) => output.push('[Aviso]: ' + args.map(formatArg).join(' ') + '\n'),
    error: (...args: any[]) => output.push('[Erro]: ' + args.map(formatArg).join(' ') + '\n'),
  };

  const pendingTimers: Promise<void>[] = [];
  const customSetTimeout = (fn: (...args: any[]) => void, ms = 0, ...args: any[]) => {
    const clamped = Math.min(250, Math.max(0, ms));
    const p = new Promise<void>((resolve) => {
      setTimeout(() => {
        try {
          fn(...args);
        } finally {
          resolve();
        }
      }, clamped);
    });
    pendingTimers.push(p);
    return p;
  };

  try {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    const moduleObj = { exports: {} as any };
    const fn = new AsyncFunction(
      'console',
      'require',
      'process',
      'Buffer',
      'module',
      'exports',
      '__filename',
      '__dirname',
      'setTimeout',
      `"use strict";\n${code}`
    );

    await fn(
      customConsole,
      nodeRequire,
      nodeProcess,
      nodeBuffer,
      moduleObj,
      moduleObj.exports,
      '/projeto-node/app.js',
      '/projeto-node',
      customSetTimeout
    );

    if (pendingTimers.length > 0) {
      await Promise.all(pendingTimers);
    }

    return {
      stdout: output.join(''),
      executionTimeMs: Math.round(performance.now() - startTime),
    };
  } catch (err: any) {
    return {
      stdout: output.join(''),
      stderr: `Erro Node.js: ${err.message || String(err)}`,
      executionTimeMs: Math.round(performance.now() - startTime),
    };
  }
}
