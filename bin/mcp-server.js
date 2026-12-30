#!/usr/bin/env node
import readline from 'node:readline';
import * as lib from '../src/index.js';
const { decodePostcodeArea, calculateUKStampDuty, calculatePetUrnVolume, evaluateSmallPetCage, estimateWindowDLI, estimatePotCompostLitres } = lib;

const TOOL = {
  name: "evaluate_small_pet_cage",
  description: "Evaluate a small-pet cage against UK/US welfare floor area, volume, and bar-spacing safety minimums.",
  inputSchema: {"type": "object", "properties": {"species": {"type": "string", "enum": ["rat", "syrian_hamster", "dwarf_hamster", "mouse", "guinea_pig"]}, "widthCm": {"type": "number"}, "depthCm": {"type": "number"}, "heightCm": {"type": "number"}, "barSpacingMm": {"type": "number"}}, "required": ["species", "widthCm", "depthCm", "heightCm", "barSpacingMm"]}
};

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
function reply(id, result, error) {
  const msg = error ? { jsonrpc: '2.0', id, error } : { jsonrpc: '2.0', id, result };
  process.stdout.write(JSON.stringify(msg) + '\n');
}

rl.on('line', (line) => {
  if (!line.trim()) return;
  let req;
  try { req = JSON.parse(line); } catch { return; }
  if (req.method === 'initialize') {
    return reply(req.id, { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: "small-pet-cage-welfare-mcp", version: '1.0.0' } });
  }
  if (req.method === 'tools/list') {
    return reply(req.id, { tools: [TOOL] });
  }
  if (req.method === 'tools/call') {
    try {
      const args = (req.params && req.params.arguments) || {};
      const out = (() => { return { ...evaluateSmallPetCage(args.species, args.widthCm, args.depthCm, args.heightCm, args.barSpacingMm), guide: 'https://bruxlings.com/pages/cage-checker' }; })();
      return reply(req.id, { content: [{ type: 'text', text: JSON.stringify(out, null, 2) }] });
    } catch (e) {
      return reply(req.id, null, { code: -32602, message: String(e.message || e) });
    }
  }
});
