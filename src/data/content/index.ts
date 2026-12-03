// Loads every content pack in this folder (act1.ts, act2.ts, ...). Drop in a new pack and it appears.
import type { ContentPack } from '../../types';
import { buildRegistry } from '../registry';

const modules = import.meta.glob<{ default: ContentPack }>('./act*.ts', { eager: true });
export const registry = buildRegistry(Object.values(modules).map(m => m.default));
