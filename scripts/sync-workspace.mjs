import { cpSync, mkdirSync } from 'node:fs';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
mkdirSync(path.join(root, 'public'), { recursive: true });
cpSync(path.join(root, 'workspace'), path.join(root, 'public'), { recursive: true });
console.log('Workspace assets synchronized.');
