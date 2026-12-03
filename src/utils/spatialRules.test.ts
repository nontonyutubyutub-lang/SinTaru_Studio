import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractAdminFeatureProps,
  findMatchingKecamatanPreset,
  getAturanZonasi,
  getKecamatanColor,
  classifyPolaRuangFeature,
  calculateKkprFeasibility,
  toDMS
} from './spatialRules';
import { KECAMATAN_BONE_BOLANGO } from '../data/boneBolangoKecamatan';
import { SPATIAL_ZONES } from '../data/zoningData';

test('extractAdminFeatureProps parses Purworejo GeoJSON Shape_Area and WADMKC accurately', () => {
  const preset = findMatchingKecamatanPreset('Pituruh');
  const parsed = extractAdminFeatureProps(
    {
      OBJECTID_1: 1,
      OBJECTID: 32,
      NAMOBJ: 'Blekatuk',
      WADMKC: 'Pituruh',
      WADMKK: 'Kabupaten Purworejo',
      Shape_Area: 89006725.5705
    },
    preset
  );

  assert.equal(parsed.admName, 'Pituruh');
  assert.equal(parsed.areaKm2, 89.01);
  assert.equal(parsed.areaLabel, '89.01 km²');
  assert.equal(parsed.pcode, '32');
});

test('findMatchingKecamatanPreset matches all 16 Purworejo kecamatans cleanly', () => {
  assert.equal(KECAMATAN_BONE_BOLANGO.length, 16);
  const names = [
    'Purworejo',
    'Kutoarjo',
    'Banyuurip',
    'Bayan',
    'Grabag',
    'Ngombol',
    'Purwodadi',
    'Bagelen',
    'Kaligesing',
    'Butuh',
    'Pituruh',
    'Kemiri',
    'Bruno',
    'Gebang',
    'Loano',
    'Bener'
  ];

  const matchedIds = new Set(names.map((n) => findMatchingKecamatanPreset(n).id));
  assert.equal(matchedIds.size, 16);
  assert.equal(findMatchingKecamatanPreset('Kec. Purwodadi').id, 'purwodadi');
  assert.equal(findMatchingKecamatanPreset('Purworejo').id, 'purworejo');
});

test('getKecamatanColor assigns distinct colors for Purworejo kecamatans', () => {
  assert.equal(getKecamatanColor('Purworejo'), '#FFB6C1');
  assert.equal(getKecamatanColor('Kecamatan Kutoarjo'), '#FA8072');
  assert.equal(getKecamatanColor('Bener'), '#E6E6FA');
});

test('getAturanZonasi and classifyPolaRuangFeature follow Perda Purworejo No. 10/2021', () => {
  const kp2b = getAturanZonasi('P-1');
  assert.equal(kp2b.kodeZona, 'P-1');
  assert.equal(kp2b.intensitasBangunan?.kdbMax, 40);

  const classified = classifyPolaRuangFeature({
    properties: { NAMOBJ: 'Kawasan Suaka Pesisir & Mangrove' }
  });
  assert.equal(classified.code, 'SP');
  assert.equal(classified.category, 'lindung');
});

test('calculateKkprFeasibility returns SESUAI, BERSYARAT, and TIDAK_SESUAI correctly', () => {
  const pkZone = SPATIAL_ZONES.find((z) => z.code === 'PK')!;
  const valid = calculateKkprFeasibility({
    zone: pkZone,
    selectedActivity: 'Rumah Tinggal / Permukiman Perkotaan',
    landAreaM2: 1000,
    footprintM2: 500,
    totalFloorAreaM2: 1500,
    greenSpaceM2: 350,
    frontSetbackM: 10
  });
  assert.equal(valid.status, 'SESUAI');
  assert.equal(valid.isFeasible, true);

  const conditional = calculateKkprFeasibility({
    zone: pkZone,
    selectedActivity: 'Rumah Tinggal / Permukiman Perkotaan',
    landAreaM2: 1000,
    footprintM2: 500,
    totalFloorAreaM2: 1500,
    greenSpaceM2: 200, // < 30% KDH min
    frontSetbackM: 10
  });
  assert.equal(conditional.status, 'BERSYARAT');
  assert.equal(conditional.kdhStatus, false);

  const invalid = calculateKkprFeasibility({
    zone: pkZone,
    selectedActivity: 'Rumah Tinggal / Permukiman Perkotaan',
    landAreaM2: 1000,
    footprintM2: 850, // > 70% KDB max
    totalFloorAreaM2: 1500,
    greenSpaceM2: 300,
    frontSetbackM: 10
  });
  assert.equal(invalid.status, 'TIDAK_SESUAI');
  assert.equal(invalid.isFeasible, false);
});

test('toDMS formats Purworejo southern coordinates correctly', () => {
  const latStr = toDMS(-7.7075, true);
  const lngStr = toDMS(110.0153, false);
  assert.match(latStr, /^7°\d+'\d+"S$/);
  assert.match(lngStr, /^110°\d+'\d+"E$/);
});
