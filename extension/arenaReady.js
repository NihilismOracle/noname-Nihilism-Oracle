import { installSkillAccess } from './rules/skillAccess.js';
import { installTools } from './tools/runtime.js';

export async function arenaReady() {
    installSkillAccess();
    installTools();
}
