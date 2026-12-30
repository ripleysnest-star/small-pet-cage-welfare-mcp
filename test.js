import assert from 'node:assert/strict';
import { evaluateSmallPetCage } from './src/index.js';
const r = evaluateSmallPetCage('rat', 80, 50, 80, 12);
assert.equal(r.overallPass, true);
const fail = evaluateSmallPetCage('syrian_hamster', 60, 40, 35, 12);
assert.equal(fail.overallPass, false);
console.log('PASS small-pet-cage-welfare-mcp');