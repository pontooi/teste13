import { TrackId, ExecutionResult } from '../../types';
import { runJavaCode } from './javaRunner';
import { runPythonCode } from './pythonRunner';
import { runJavaScriptCode } from './jsRunner';
import { runCCode } from './cRunner';
import { runCppCode } from './cppRunner';
import { runCSharpCode } from './csharpRunner';
import { runSqlCode } from './sqlRunner';
import { runReactCode } from './reactRunner';
import { runNodeCode } from './nodeRunner';

export async function executeCode(trackId: TrackId, code: string): Promise<ExecutionResult> {
  switch (trackId) {
    case 'java':
      return await runJavaCode(code);
    case 'python':
      return await runPythonCode(code);
    case 'javascript':
      return await runJavaScriptCode(code);
    case 'c':
      return await runCCode(code);
    case 'cpp':
      return await runCppCode(code);
    case 'csharp':
      return await runCSharpCode(code);
    case 'sql':
      return await runSqlCode(code);
    case 'react':
      return await runReactCode(code);
    case 'nodejs':
      return await runNodeCode(code);
    case 'html':
    case 'css':
      // For HTML/CSS, return simulated execution result
      return {
        stdout: 'Renderização do documento HTML/CSS concluída com sucesso no visualizador.',
        executionTimeMs: 15,
      };
    default:
      return {
        stdout: '',
        stderr: `Linguagem não suportada: ${trackId}`,
        executionTimeMs: 0,
      };
  }
}
