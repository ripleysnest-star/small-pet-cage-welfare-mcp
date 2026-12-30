export const SPECIES_MINIMUMS = {
  rat: { minFloorCm2: 4000, minVolumeCm3: 200000, maxBarSpacingMm: 13, minGroup: 2 },
  syrian_hamster: { minFloorCm2: 5000, minVolumeCm3: 0, maxBarSpacingMm: 10, minGroup: 1 },
  dwarf_hamster: { minFloorCm2: 4000, minVolumeCm3: 0, maxBarSpacingMm: 7, minGroup: 1 },
  mouse: { minFloorCm2: 3200, minVolumeCm3: 0, maxBarSpacingMm: 7, minGroup: 2 },
  guinea_pig: { minFloorCm2: 7200, minVolumeCm3: 0, maxBarSpacingMm: 35, minGroup: 2 },
};

export function evaluateSmallPetCage(species, widthCm, depthCm, heightCm, barSpacingMm) {
  const rule = SPECIES_MINIMUMS[species];
  if (!rule) throw new Error('Unknown species: ' + species);
  const floorCm2 = Math.round(widthCm * depthCm);
  const volumeCm3 = Math.round(widthCm * depthCm * heightCm);
  const floorPass = floorCm2 >= rule.minFloorCm2;
  const volumePass = volumeCm3 >= rule.minVolumeCm3;
  const barPass = barSpacingMm <= rule.maxBarSpacingMm;
  return { species, floorCm2, volumeCm3, barSpacingMm, floorPass, volumePass, barPass, overallPass: floorPass && volumePass && barPass, minimums: rule };
}
