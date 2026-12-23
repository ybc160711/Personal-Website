import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { profile } from '../data/profile';

export function hasCv(): boolean {
  return existsSync(resolve(process.cwd(), 'public', profile.cvFile));
}

export function hasCvPreview(): boolean {
  return existsSync(resolve(process.cwd(), 'public', profile.cvPreview));
}
