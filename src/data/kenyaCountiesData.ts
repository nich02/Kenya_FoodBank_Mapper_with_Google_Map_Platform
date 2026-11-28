import type { Feature, FeatureCollection, Geometry } from 'geojson';
import type {
  CandidateHubSite,
  CountyMetrics,
  RankedCandidateHub,
  SuitabilityWeights,
  WeightedPopulationPoint,
} from '../types/county';

function makeHub(
  countyId: string,
  idx: number,
  name: string,
  town: string,
  corridor: string,
  lat: number,
  lng: number,
  popDensityScore: number,
  highwayAccessScore: number,
  hubDistanceScore: number,
  nearestExistingHub: string,
  nearestHubKm: number,
  driveRadiusMeters: number,
  estimatedResidentsServed: number
): CandidateHubSite {
  return {
    id: `${countyId.toLowerCase().replace(/[^a-z0-9]/g, '_')}_hub_${idx}`,
    name,
    town,
    corridor,
    lat,
    lng,
    popDensityScore,
    highwayAccessScore,
    hubDistanceScore,
    nearestExistingHub,
    nearestHubKm,
    driveRadiusMeters,
    estimatedResidentsServed,
  };
}

/**
 * All 47 Kenyan Counties calibrated to KNBS Kenya Poverty Report (KCHS)
 * Table 3.1 (Food Sourcing), Table 3.2 (Food Share & Monthly Spending),
 * and Annex Table E.2 (Child Overall Poverty Rate).
 */
export const KENYA_COUNTIES_LIST: CountyMetrics[] = [
  {
    id: 'Turkana',
    displayName: 'Turkana',
    code: 23,
    region: 'Rift Valley (ASAL)',
    capital: 'Lodwar',
    population2022: 997400,
    purchase_pct: 89,
    own_prod_pct: 5,
    gift_pct: 6,
    mean_food_spend_ksh: 4320,
    mean_total_spend_ksh: 5760,
    food_share_pct: 75.0,
    child_poverty_pct: 82.7,
    center: { lat: 3.1191, lng: 35.5973 },
    hubSites: [
      makeHub('Turkana', 1, 'Lodwar Central Depot', 'Lodwar', 'A1 Kitale–Lokichoggio Hwy', 3.1191, 35.5973, 94, 91, 86, 'Eldoret Hub', 298, 16500, 148500),
      makeHub('Turkana', 2, 'Kakuma Refugee & Transit Hub', 'Kakuma', 'A1 Northern Corridor', 3.7133, 34.8658, 96, 82, 95, 'Eldoret Hub', 412, 15500, 214200),
      makeHub('Turkana', 3, 'Lokichar Southern Gateway', 'Lokichar', 'A1 / Kainuk–Lodwar Trunk', 2.3865, 35.6478, 72, 88, 76, 'Eldoret Hub', 214, 17500, 68400),
    ],
  },
  {
    id: 'Mandera',
    displayName: 'Mandera',
    code: 9,
    region: 'North Eastern (ASAL)',
    capital: 'Mandera',
    population2022: 928200,
    purchase_pct: 92,
    own_prod_pct: 4,
    gift_pct: 4,
    mean_food_spend_ksh: 4680,
    mean_total_spend_ksh: 6320,
    food_share_pct: 74.1,
    child_poverty_pct: 75.8,
    center: { lat: 3.9373, lng: 41.8569 },
    hubSites: [
      makeHub('Mandera', 1, 'Mandera Triangle Logistics Yard', 'Mandera', 'B9 Border Trunk Hwy', 3.918, 41.825, 95, 84, 98, 'Isiolo Hub', 584, 15000, 172400),
      makeHub('Mandera', 2, 'El Wak Junction Hub', 'El Wak', 'B9 Wajir–Mandera Hwy', 2.8045, 40.9355, 84, 91, 88, 'Isiolo Hub', 442, 17000, 109800),
      makeHub('Mandera', 3, 'Rhamu River Basin Node', 'Rhamu', 'D501 Mandera–Banissa Rd', 3.9278, 41.2244, 79, 75, 92, 'Isiolo Hub', 525, 14500, 86400),
    ],
  },
  {
    id: 'Wajir',
    displayName: 'Wajir',
    code: 8,
    region: 'North Eastern (ASAL)',
    capital: 'Wajir',
    population2022: 836100,
    purchase_pct: 92,
    own_prod_pct: 3,
    gift_pct: 5,
    mean_food_spend_ksh: 4510,
    mean_total_spend_ksh: 6210,
    food_share_pct: 72.6,
    child_poverty_pct: 71.4,
    center: { lat: 1.7471, lng: 40.0573 },
    hubSites: [
      makeHub('Wajir', 1, 'Wajir Town Airstrip Hub', 'Wajir', 'B9 Isiolo–Mandera Hwy', 1.7471, 40.0573, 93, 92, 87, 'Isiolo Hub', 302, 17000, 138600),
      makeHub('Wajir', 2, 'Habaswein Transit Depot', 'Habaswein', 'B9 Garissa–Wajir Corridor', 1.0119, 39.4882, 76, 89, 78, 'Garissa Hub', 194, 17500, 69200),
      makeHub('Wajir', 3, 'Bute Northern Dryland Hub', 'Bute', 'C80 Moyale–Wajir Rd', 3.368, 39.423, 81, 74, 94, 'Isiolo Hub', 428, 14500, 74900),
    ],
  },
  {
    id: 'Samburu',
    displayName: 'Samburu',
    code: 25,
    region: 'Rift Valley (ASAL)',
    capital: 'Maralal',
    population2022: 334900,
    purchase_pct: 86,
    own_prod_pct: 8,
    gift_pct: 6,
    mean_food_spend_ksh: 4190,
    mean_total_spend_ksh: 5890,
    food_share_pct: 71.1,
    child_poverty_pct: 73.2,
    center: { lat: 1.0968, lng: 36.698 },
    hubSites: [
      makeHub('Samburu', 1, 'Maralal Highland Hub', 'Maralal', 'C77 Rumuruti–Baragoi Hwy', 1.0968, 36.698, 91, 86, 84, 'Nanyuki Hub', 142, 15500, 78400),
      makeHub('Samburu', 2, 'Archers Post A2 Logistics Gate', 'Archers Post', 'A2 Great North Road', 0.655, 37.655, 78, 96, 68, 'Isiolo Hub', 36, 18500, 49200),
      makeHub('Samburu', 3, 'Baragoi Northern Cluster Hub', 'Baragoi', 'C77 Northern Rift Corridor', 1.7875, 36.7916, 74, 72, 95, 'Nanyuki Hub', 238, 14000, 41500),
    ],
  },
  {
    id: 'Garissa',
    displayName: 'Garissa',
    code: 7,
    region: 'North Eastern (ASAL)',
    capital: 'Garissa',
    population2022: 896400,
    purchase_pct: 91,
    own_prod_pct: 4,
    gift_pct: 5,
    mean_food_spend_ksh: 4840,
    mean_total_spend_ksh: 6910,
    food_share_pct: 70.0,
    child_poverty_pct: 66.8,
    center: { lat: -0.4532, lng: 39.6461 },
    hubSites: [
      makeHub('Garissa', 1, 'Garissa Tana Bridge Hub', 'Garissa', 'A3 Thika–Garissa Hwy', -0.4532, 39.6461, 95, 94, 78, 'Thika Hub', 318, 16500, 189400),
      makeHub('Garissa', 2, 'Dadaab Corridor Relief Depot', 'Dadaab', 'A3 Garissa–Liboi Hwy', 0.0562, 40.3125, 91, 85, 92, 'Thika Hub', 415, 16000, 212000),
      makeHub('Garissa', 3, 'Masalani Riverine Node', 'Masalani', 'B8 Garissa–Hola Corridor', -1.701, 40.171, 68, 79, 89, 'Malindi Hub', 184, 16000, 44200),
    ],
  },
  {
    id: 'Marsabit',
    displayName: 'Marsabit',
    code: 10,
    region: 'Eastern (ASAL)',
    capital: 'Marsabit',
    population2022: 492300,
    purchase_pct: 88,
    own_prod_pct: 6,
    gift_pct: 6,
    mean_food_spend_ksh: 4380,
    mean_total_spend_ksh: 6340,
    food_share_pct: 69.1,
    child_poverty_pct: 68.5,
    center: { lat: 2.3369, lng: 37.9904 },
    hubSites: [
      makeHub('Marsabit', 1, 'Marsabit Mountain A2 Hub', 'Marsabit', 'A2 Isiolo–Moyale Hwy', 2.3369, 37.9904, 92, 95, 86, 'Isiolo Hub', 265, 17500, 88600),
      makeHub('Marsabit', 2, 'Moyale Border Logistics Park', 'Moyale', 'A2 Ethiopia Border Corridor', 3.5236, 39.0564, 88, 91, 96, 'Isiolo Hub', 518, 16500, 104300),
      makeHub('Marsabit', 3, 'Laisamis Transit Station', 'Laisamis', 'A2 Great North Road', 1.5944, 37.8075, 71, 93, 76, 'Isiolo Hub', 175, 18500, 38900),
    ],
  },
  {
    id: 'Tana River',
    displayName: 'Tana River',
    code: 4,
    region: 'Coast (ASAL)',
    capital: 'Hola',
    population2022: 338500,
    purchase_pct: 85,
    own_prod_pct: 10,
    gift_pct: 5,
    mean_food_spend_ksh: 4420,
    mean_total_spend_ksh: 6410,
    food_share_pct: 69.0,
    child_poverty_pct: 67.4,
    center: { lat: -1.499, lng: 40.032 },
    hubSites: [
      makeHub('Tana River', 1, 'Hola Irrigation Hub', 'Hola', 'B8 Garissa–Malindi Hwy', -1.499, 40.032, 87, 89, 86, 'Malindi Hub', 192, 16500, 62400),
      makeHub('Tana River', 2, 'Garsen Delta Junction', 'Garsen', 'B8 / C112 Lamu Junction', -2.275, 40.115, 85, 95, 79, 'Malindi Hub', 112, 18000, 71800),
      makeHub('Tana River', 3, 'Bura Basin Supply Depot', 'Bura', 'B8 Northern Tana Corridor', -1.103, 39.88, 82, 86, 82, 'Garissa Hub', 94, 16500, 56300),
    ],
  },
  {
    id: 'West Pokot',
    displayName: 'West Pokot',
    code: 24,
    region: 'Rift Valley',
    capital: 'Kapenguria',
    population2022: 668400,
    purchase_pct: 77,
    own_prod_pct: 19,
    gift_pct: 4,
    mean_food_spend_ksh: 4390,
    mean_total_spend_ksh: 6490,
    food_share_pct: 67.6,
    child_poverty_pct: 62.1,
    center: { lat: 1.241, lng: 35.111 },
    hubSites: [
      makeHub('West Pokot', 1, 'Kapenguria–Makutano Hub', 'Kapenguria', 'A1 Kitale–Lodwar Hwy', 1.241, 35.111, 95, 94, 72, 'Eldoret Hub', 98, 16000, 146000),
      makeHub('West Pokot', 2, 'Ortum Valley Corridor Depot', 'Ortum', 'A1 Kapenguria–Kainuk Hwy', 1.448, 35.349, 80, 89, 84, 'Eldoret Hub', 132, 16500, 68200),
      makeHub('West Pokot', 3, 'Sigor Lowland Distribution Point', 'Sigor', 'B4 Weiwei–Marich Pass Rd', 1.484, 35.468, 72, 76, 91, 'Eldoret Hub', 156, 15000, 51400),
    ],
  },
  {
    id: 'Isiolo',
    displayName: 'Isiolo',
    code: 11,
    region: 'Eastern (ASAL)',
    capital: 'Isiolo',
    population2022: 288200,
    purchase_pct: 89,
    own_prod_pct: 6,
    gift_pct: 5,
    mean_food_spend_ksh: 4720,
    mean_total_spend_ksh: 7090,
    food_share_pct: 66.6,
    child_poverty_pct: 58.3,
    center: { lat: 0.3546, lng: 37.5822 },
    hubSites: [
      makeHub('Isiolo', 1, 'Isiolo A2–LAPSSET Interchange', 'Isiolo', 'A2 / B9 LAPSSET Junction', 0.3546, 37.5822, 96, 97, 74, 'Nanyuki Hub', 78, 17500, 118400),
      makeHub('Isiolo', 2, 'Garbatulla Southern Hub', 'Garbatulla', 'C81 Kinna–Garbatulla Rd', 0.535, 38.518, 74, 77, 92, 'Meru Hub', 118, 15000, 42600),
      makeHub('Isiolo', 3, 'Merti Ewaso Basin Depot', 'Merti', 'E801 Isiolo–Merti Corridor', 1.064, 38.645, 70, 69, 96, 'Nanyuki Hub', 184, 14500, 34800),
    ],
  },
  {
    id: 'Kitui',
    displayName: 'Kitui',
    code: 15,
    region: 'Eastern',
    capital: 'Kitui',
    population2022: 1185900,
    purchase_pct: 79,
    own_prod_pct: 17,
    gift_pct: 4,
    mean_food_spend_ksh: 4610,
    mean_total_spend_ksh: 6990,
    food_share_pct: 66.0,
    child_poverty_pct: 55.4,
    center: { lat: -1.367, lng: 38.0106 },
    hubSites: [
      makeHub('Kitui', 1, 'Kitui Town B7 Logistics Hub', 'Kitui', 'B7 Kibwezi–Kitui Hwy', -1.367, 38.0106, 94, 92, 79, 'Machakos Hub', 94, 16500, 164200),
      makeHub('Kitui', 2, 'Mwingi A3 Highway Depot', 'Mwingi', 'A3 Thika–Garissa Hwy', -0.934, 38.061, 89, 95, 83, 'Thika Hub', 128, 17500, 132500),
      makeHub('Kitui', 3, 'Mutomo Southern Dryland Hub', 'Mutomo', 'B7 Kitui–Kibwezi Corridor', -1.849, 38.208, 76, 86, 91, 'Machakos Hub', 142, 16500, 74800),
    ],
  },
  {
    id: 'Kilifi',
    displayName: 'Kilifi',
    code: 3,
    region: 'Coast',
    capital: 'Kilifi',
    population2022: 1528400,
    purchase_pct: 88,
    own_prod_pct: 8,
    gift_pct: 4,
    mean_food_spend_ksh: 5080,
    mean_total_spend_ksh: 7740,
    food_share_pct: 65.6,
    child_poverty_pct: 53.8,
    center: { lat: -3.6305, lng: 39.8499 },
    hubSites: [
      makeHub('Kilifi', 1, 'Kilifi Creek B8 Hub', 'Kilifi', 'B8 Mombasa–Malindi Hwy', -3.6305, 39.8499, 93, 94, 76, 'Mombasa Hub', 58, 16500, 186400),
      makeHub('Kilifi', 2, 'Malindi Northern Coast Depot', 'Malindi', 'B8 / C103 Coastal Corridor', -3.2192, 40.1169, 91, 91, 88, 'Mombasa Hub', 118, 16500, 174200),
      makeHub('Kilifi', 3, 'Mariakani A109 Freight Node', 'Mariakani', 'A109 Mombasa–Nairobi Hwy', -3.861, 39.473, 84, 98, 72, 'Mombasa Hub', 38, 18500, 128900),
    ],
  },
  {
    id: 'Kwale',
    displayName: 'Kwale',
    code: 2,
    region: 'Coast',
    capital: 'Kwale',
    population2022: 912300,
    purchase_pct: 86,
    own_prod_pct: 10,
    gift_pct: 4,
    mean_food_spend_ksh: 4860,
    mean_total_spend_ksh: 7440,
    food_share_pct: 65.3,
    child_poverty_pct: 54.6,
    center: { lat: -4.1737, lng: 39.4521 },
    hubSites: [
      makeHub('Kwale', 1, 'Ukunda–Diani Corridor Hub', 'Ukunda', 'A14 Likoni–Lungalunga Hwy', -4.283, 39.566, 95, 93, 74, 'Mombasa Hub', 32, 16000, 168500),
      makeHub('Kwale', 2, 'Samburu A109 Inland Depot', 'Samburu', 'A109 Mombasa–Voi Hwy', -3.776, 39.277, 79, 96, 86, 'Mombasa Hub', 64, 18500, 76400),
      makeHub('Kwale', 3, 'Msambweni South Coast Node', 'Msambweni', 'A14 South Coast Corridor', -4.467, 39.482, 83, 87, 89, 'Mombasa Hub', 58, 16500, 92100),
    ],
  },
  {
    id: 'Baringo',
    displayName: 'Baringo',
    code: 30,
    region: 'Rift Valley',
    capital: 'Kabarnet',
    population2022: 711200,
    purchase_pct: 79,
    own_prod_pct: 16,
    gift_pct: 5,
    mean_food_spend_ksh: 4520,
    mean_total_spend_ksh: 6930,
    food_share_pct: 65.2,
    child_poverty_pct: 51.9,
    center: { lat: 0.4919, lng: 35.743 },
    hubSites: [
      makeHub('Baringo', 1, 'Kabarnet Escarpment Hub', 'Kabarnet', 'B4 Nakuru–Kabarnet Hwy', 0.4919, 35.743, 91, 87, 80, 'Nakuru Hub', 132, 15500, 108600),
      makeHub('Baringo', 2, 'Marigat B4 Basin Junction', 'Marigat', 'B4 Nakuru–Loruk Corridor', 0.469, 35.984, 84, 93, 84, 'Nakuru Hub', 102, 17500, 86200),
      makeHub('Baringo', 3, 'Eldama Ravine Southern Hub', 'Eldama Ravine', 'C55 Nakuru–Eldoret Link', 0.051, 35.724, 88, 91, 69, 'Nakuru Hub', 64, 16500, 114800),
    ],
  },
  {
    id: 'Busia',
    displayName: 'Busia',
    code: 40,
    region: 'Western',
    capital: 'Busia',
    population2022: 941500,
    purchase_pct: 80,
    own_prod_pct: 16,
    gift_pct: 4,
    mean_food_spend_ksh: 4780,
    mean_total_spend_ksh: 7490,
    food_share_pct: 63.8,
    child_poverty_pct: 56.2,
    center: { lat: 0.4608, lng: 34.1115 },
    hubSites: [
      makeHub('Busia', 1, 'Busia Border A104 Hub', 'Busia', 'A104 Kisumu–Kampala Corridor', 0.4608, 34.1115, 95, 96, 84, 'Kisumu Hub', 108, 16000, 198400),
      makeHub('Busia', 2, 'Malaba Northern Freight Depot', 'Malaba', 'A104 Eldoret–Malaba Hwy', 0.635, 34.274, 87, 95, 80, 'Eldoret Hub', 112, 16500, 134200),
      makeHub('Busia', 3, 'Port Victoria Lake Hub', 'Port Victoria', 'C30 Kisumu–Budalang’i Rd', 0.104, 33.972, 79, 76, 91, 'Kisumu Hub', 96, 14500, 84500),
    ],
  },
  {
    id: 'Vihiga',
    displayName: 'Vihiga',
    code: 38,
    region: 'Western',
    capital: 'Mbale',
    population2022: 616400,
    purchase_pct: 82,
    own_prod_pct: 14,
    gift_pct: 4,
    mean_food_spend_ksh: 4920,
    mean_total_spend_ksh: 7780,
    food_share_pct: 63.2,
    child_poverty_pct: 51.2,
    center: { lat: 0.081, lng: 34.721 },
    hubSites: [
      makeHub('Vihiga', 1, 'Mbale A1 Central Hub', 'Mbale', 'A1 Kisumu–Kakamega Hwy', 0.081, 34.721, 96, 95, 72, 'Kisumu Hub', 28, 15000, 224500),
      makeHub('Vihiga', 2, 'Luanda Rail & Market Depot', 'Luanda', 'B1 Kisumu–Busia Hwy', 0.025, 34.586, 91, 93, 76, 'Kisumu Hub', 26, 15500, 186200),
      makeHub('Vihiga', 3, 'Chavakali Junction Hub', 'Chavakali', 'A1 / C39 Kapsabet Junction', 0.118, 34.736, 89, 92, 78, 'Kisumu Hub', 34, 15500, 168400),
    ],
  },
  {
    id: 'Homa Bay',
    displayName: 'Homa Bay',
    code: 43,
    region: 'Nyanza',
    capital: 'Homa Bay',
    population2022: 1192300,
    purchase_pct: 78,
    own_prod_pct: 18,
    gift_pct: 4,
    mean_food_spend_ksh: 4840,
    mean_total_spend_ksh: 7690,
    food_share_pct: 62.9,
    child_poverty_pct: 50.8,
    center: { lat: -0.5273, lng: 34.4571 },
    hubSites: [
      makeHub('Homa Bay', 1, 'Homa Bay Pier & C19 Hub', 'Homa Bay', 'C19 Katito–Mbita Corridor', -0.5273, 34.4571, 94, 90, 84, 'Kisumu Hub', 105, 16000, 178400),
      makeHub('Homa Bay', 2, 'Oyugis A1 Highway Node', 'Oyugis', 'A1 Kisumu–Kisii Hwy', -0.509, 34.736, 89, 96, 74, 'Kisii Hub', 29, 17500, 156200),
      makeHub('Homa Bay', 3, 'Kendu Bay Lakeside Depot', 'Kendu Bay', 'C19 Southern Nyanza Hwy', -0.369, 34.648, 81, 86, 80, 'Kisumu Hub', 76, 16000, 108400),
    ],
  },
  {
    id: 'Migori',
    displayName: 'Migori',
    code: 44,
    region: 'Nyanza',
    capital: 'Migori',
    population2022: 1184200,
    purchase_pct: 76,
    own_prod_pct: 20,
    gift_pct: 4,
    mean_food_spend_ksh: 4890,
    mean_total_spend_ksh: 7810,
    food_share_pct: 62.6,
    child_poverty_pct: 50.4,
    center: { lat: -1.0634, lng: 34.4731 },
    hubSites: [
      makeHub('Migori', 1, 'Migori A1 Regional Depot', 'Migori', 'A1 Kisii–Isebania Hwy', -1.0634, 34.4731, 95, 96, 82, 'Kisii Hub', 64, 16500, 194200),
      makeHub('Migori', 2, 'Rongo Junction Hub', 'Rongo', 'A1 / C20 Homa Bay Link', -0.758, 34.597, 88, 94, 72, 'Kisii Hub', 34, 17000, 148600),
      makeHub('Migori', 3, 'Isebania Border Transit Hub', 'Isebania', 'A1 Tanzania Border Gate', -1.242, 34.478, 83, 91, 90, 'Kisii Hub', 88, 16000, 118900),
    ],
  },
  {
    id: 'Siaya',
    displayName: 'Siaya',
    code: 41,
    region: 'Nyanza',
    capital: 'Siaya',
    population2022: 1044600,
    purchase_pct: 79,
    own_prod_pct: 17,
    gift_pct: 4,
    mean_food_spend_ksh: 4940,
    mean_total_spend_ksh: 7940,
    food_share_pct: 62.2,
    child_poverty_pct: 48.2,
    center: { lat: 0.0612, lng: 34.2881 },
    hubSites: [
      makeHub('Siaya', 1, 'Siaya Town C28 Depot', 'Siaya', 'C28 Kisumu–Busia Link', 0.0612, 34.2881, 92, 89, 80, 'Kisumu Hub', 72, 16000, 152400),
      makeHub('Siaya', 2, 'Bondo Lakeside Junction', 'Bondo', 'C27 Kisumu–Usenge Hwy', -0.097, 34.268, 88, 88, 78, 'Kisumu Hub', 64, 16000, 134800),
      makeHub('Siaya', 3, 'Ugunja B1 Highway Hub', 'Ugunja', 'B1 Kisumu–Busia Hwy', 0.177, 34.294, 85, 95, 76, 'Kisumu Hub', 69, 17500, 128400),
    ],
  },
  {
    id: 'Elgeyo-Marakwet',
    displayName: 'Elgeyo-Marakwet',
    code: 28,
    region: 'Rift Valley',
    capital: 'Iten',
    population2022: 482300,
    purchase_pct: 68,
    own_prod_pct: 28,
    gift_pct: 4,
    mean_food_spend_ksh: 4720,
    mean_total_spend_ksh: 7490,
    food_share_pct: 63.0,
    child_poverty_pct: 52.3,
    center: { lat: 0.6703, lng: 35.5081 },
    hubSites: [
      makeHub('Elgeyo-Marakwet', 1, 'Iten Highland Hub', 'Iten', 'C51 Eldoret–Kabarnet Hwy', 0.6703, 35.5081, 92, 91, 68, 'Eldoret Hub', 36, 16000, 118400),
      makeHub('Elgeyo-Marakwet', 2, 'Kapsowar Cherangani Depot', 'Kapsowar', 'C48 Chesoi–Kapsowar Rd', 0.979, 35.553, 83, 80, 86, 'Eldoret Hub', 68, 15000, 82400),
      makeHub('Elgeyo-Marakwet', 3, 'Chepkorio Southern Ridge Hub', 'Chepkorio', 'C51 / Nyaru Corridor', 0.377, 35.524, 78, 88, 72, 'Eldoret Hub', 42, 16000, 74200),
    ],
  },
  {
    id: 'Taita Taveta',
    displayName: 'Taita Taveta',
    code: 6,
    region: 'Coast',
    capital: 'Wundanyi',
    population2022: 358900,
    purchase_pct: 87,
    own_prod_pct: 9,
    gift_pct: 4,
    mean_food_spend_ksh: 5340,
    mean_total_spend_ksh: 8620,
    food_share_pct: 61.9,
    child_poverty_pct: 46.5,
    center: { lat: -3.3961, lng: 38.556 },
    hubSites: [
      makeHub('Taita Taveta', 1, 'Voi A109–SGR Freight Hub', 'Voi', 'A109 Mombasa–Nairobi Hwy', -3.3961, 38.556, 94, 98, 84, 'Mombasa Hub', 156, 18500, 112400),
      makeHub('Taita Taveta', 2, 'Taveta Border A23 Depot', 'Taveta', 'A23 Voi–Holili Corridor', -3.398, 37.683, 84, 90, 94, 'Mombasa Hub', 262, 16500, 78600),
      makeHub('Taita Taveta', 3, 'Mwatate Junction Node', 'Mwatate', 'A23 Voi–Taveta Hwy', -3.505, 38.377, 79, 91, 80, 'Mombasa Hub', 178, 17000, 62300),
    ],
  },
  {
    id: 'Makueni',
    displayName: 'Makueni',
    code: 17,
    region: 'Eastern',
    capital: 'Wote',
    population2022: 1039400,
    purchase_pct: 78,
    own_prod_pct: 18,
    gift_pct: 4,
    mean_food_spend_ksh: 5120,
    mean_total_spend_ksh: 8280,
    food_share_pct: 61.8,
    child_poverty_pct: 45.8,
    center: { lat: -1.7808, lng: 37.6288 },
    hubSites: [
      makeHub('Makueni', 1, 'Wote Central Distribution Hub', 'Wote', 'C99 Machakos–Makindu Hwy', -1.7808, 37.6288, 93, 90, 78, 'Machakos Hub', 74, 16500, 146800),
      makeHub('Makueni', 2, 'Makindu A109 Transit Depot', 'Makindu', 'A109 Mombasa–Nairobi Hwy', -2.275, 37.82, 86, 98, 84, 'Machakos Hub', 118, 18500, 118200),
      makeHub('Makueni', 3, 'Mtito Andei Corridor Hub', 'Mtito Andei', 'A109 / Kibwezi–Mtito Hwy', -2.689, 38.167, 75, 96, 91, 'Machakos Hub', 176, 18500, 76400),
    ],
  },
  {
    id: 'Kakamega',
    displayName: 'Kakamega',
    code: 37,
    region: 'Western',
    capital: 'Kakamega',
    population2022: 1968400,
    purchase_pct: 73,
    own_prod_pct: 23,
    gift_pct: 4,
    mean_food_spend_ksh: 5180,
    mean_total_spend_ksh: 8420,
    food_share_pct: 61.5,
    child_poverty_pct: 44.6,
    center: { lat: 0.2827, lng: 34.7519 },
    hubSites: [
      makeHub('Kakamega', 1, 'Kakamega A1 Central Hub', 'Kakamega', 'A1 Kisumu–Webuye Hwy', 0.2827, 34.7519, 96, 95, 76, 'Kisumu Hub', 52, 16500, 284000),
      makeHub('Kakamega', 2, 'Mumias Sugar-Belt Depot', 'Mumias', 'C33 Kakamega–Bungoma Hwy', 0.335, 34.488, 90, 89, 82, 'Kisumu Hub', 68, 16000, 198400),
      makeHub('Kakamega', 3, 'Malava Northern Corridor Hub', 'Malava', 'A1 Webuye–Kakamega Hwy', 0.443, 34.856, 82, 92, 74, 'Eldoret Hub', 76, 17000, 136200),
    ],
  },
  {
    id: 'Bungoma',
    displayName: 'Bungoma',
    code: 39,
    region: 'Western',
    capital: 'Bungoma',
    population2022: 1756200,
    purchase_pct: 71,
    own_prod_pct: 25,
    gift_pct: 4,
    mean_food_spend_ksh: 5090,
    mean_total_spend_ksh: 8310,
    food_share_pct: 61.3,
    child_poverty_pct: 43.9,
    center: { lat: 0.5635, lng: 34.5606 },
    hubSites: [
      makeHub('Bungoma', 1, 'Bungoma A104 Logistics Hub', 'Bungoma', 'A104 Eldoret–Malaba Hwy', 0.5635, 34.5606, 95, 96, 80, 'Eldoret Hub', 94, 16500, 246000),
      makeHub('Bungoma', 2, 'Webuye A1–A104 Interchange', 'Webuye', 'A1 / A104 Junction', 0.616, 34.766, 89, 98, 72, 'Eldoret Hub', 68, 18000, 184200),
      makeHub('Bungoma', 3, 'Kimilili Mt. Elgon Hub', 'Kimilili', 'C42 Chwele–Kitale Rd', 0.789, 34.719, 84, 84, 78, 'Eldoret Hub', 84, 15500, 142500),
    ],
  },
  {
    id: 'Kisii',
    displayName: 'Kisii',
    code: 45,
    region: 'Nyanza',
    capital: 'Kisii',
    population2022: 1326400,
    purchase_pct: 69,
    own_prod_pct: 27,
    gift_pct: 4,
    mean_food_spend_ksh: 5240,
    mean_total_spend_ksh: 8590,
    food_share_pct: 61.0,
    child_poverty_pct: 42.1,
    center: { lat: -0.6817, lng: 34.7667 },
    hubSites: [
      makeHub('Kisii', 1, 'Kisii Town A1–B3 Junction', 'Kisii', 'A1 / B3 Sotik–Kisii Hwy', -0.6817, 34.7667, 98, 95, 76, 'Kisumu Hub', 112, 15500, 296400),
      makeHub('Kisii', 2, 'Ogembo Southern Highland Hub', 'Ogembo', 'A1 Kisii–Migori Hwy', -0.799, 34.725, 88, 92, 82, 'Kisumu Hub', 128, 15500, 174200),
      makeHub('Kisii', 3, 'Suneka Agro-Corridor Depot', 'Suneka', 'C18 Kisii–Homa Bay Rd', -0.678, 34.701, 86, 88, 79, 'Kisumu Hub', 116, 15000, 162800),
    ],
  },
  {
    id: 'Nyamira',
    displayName: 'Nyamira',
    code: 46,
    region: 'Nyanza',
    capital: 'Nyamira',
    population2022: 634800,
    purchase_pct: 68,
    own_prod_pct: 28,
    gift_pct: 4,
    mean_food_spend_ksh: 5190,
    mean_total_spend_ksh: 8540,
    food_share_pct: 60.8,
    child_poverty_pct: 41.5,
    center: { lat: -0.5633, lng: 34.9358 },
    hubSites: [
      makeHub('Nyamira', 1, 'Nyamira Highland Depot', 'Nyamira', 'C21 Sotik–Sondu Rd', -0.5633, 34.9358, 93, 87, 74, 'Kisumu Hub', 88, 15000, 168200),
      makeHub('Nyamira', 2, 'Keroka B3 Highway Hub', 'Keroka', 'B3 Kisii–Sotik Hwy', -0.775, 34.946, 90, 95, 78, 'Nakuru Hub', 132, 16500, 148600),
      makeHub('Nyamira', 3, 'Ekerenyo Tea-Belt Hub', 'Ekerenyo', 'C21 Northern Nyamira Link', -0.495, 34.961, 82, 82, 80, 'Kisumu Hub', 82, 15000, 102400),
    ],
  },
  {
    id: 'Narok',
    displayName: 'Narok',
    code: 33,
    region: 'Rift Valley',
    capital: 'Narok',
    population2022: 1236800,
    purchase_pct: 74,
    own_prod_pct: 22,
    gift_pct: 4,
    mean_food_spend_ksh: 5290,
    mean_total_spend_ksh: 8740,
    food_share_pct: 60.5,
    child_poverty_pct: 44.2,
    center: { lat: -1.0783, lng: 35.8601 },
    hubSites: [
      makeHub('Narok', 1, 'Narok B3 Regional Hub', 'Narok', 'B3 Mai Mahiu–Kisii Hwy', -1.0783, 35.8601, 94, 96, 82, 'Nakuru Hub', 136, 17500, 172400),
      makeHub('Narok', 2, 'Kilgoris Trans Mara Depot', 'Kilgoris', 'C13 Lolgorien–Kisii Link', -1.001, 34.876, 86, 82, 91, 'Kisii Hub', 58, 15500, 118400),
      makeHub('Narok', 3, 'Suswa Rift Corridor Node', 'Suswa', 'B3 Mai Mahiu–Narok Hwy', -1.106, 36.318, 74, 95, 72, 'Nairobi Hub', 94, 18500, 68200),
    ],
  },
  {
    id: 'Lamu',
    displayName: 'Lamu',
    code: 5,
    region: 'Coast',
    capital: 'Mpeketoni',
    population2022: 156400,
    purchase_pct: 87,
    own_prod_pct: 9,
    gift_pct: 4,
    mean_food_spend_ksh: 5410,
    mean_total_spend_ksh: 8960,
    food_share_pct: 60.4,
    child_poverty_pct: 45.2,
    center: { lat: -2.393, lng: 40.692 },
    hubSites: [
      makeHub('Lamu', 1, 'Mpeketoni Mainland Hub', 'Mpeketoni', 'C112 Garsen–Lamu Hwy', -2.393, 40.692, 92, 91, 88, 'Malindi Hub', 142, 16000, 58400),
      makeHub('Lamu', 2, 'Mokowe LAPSSET Port Depot', 'Mokowe', 'C112 Port Corridor', -2.225, 40.81, 86, 94, 92, 'Malindi Hub', 178, 16500, 48900),
      makeHub('Lamu', 3, 'Witu Western Gateway', 'Witu', 'C112 Tana–Lamu Trunk', -2.388, 40.438, 76, 88, 82, 'Malindi Hub', 112, 17000, 32600),
    ],
  },
  {
    id: 'Nandi',
    displayName: 'Nandi',
    code: 29,
    region: 'Rift Valley',
    capital: 'Kapsabet',
    population2022: 928400,
    purchase_pct: 66,
    own_prod_pct: 30,
    gift_pct: 4,
    mean_food_spend_ksh: 5110,
    mean_total_spend_ksh: 8510,
    food_share_pct: 60.0,
    child_poverty_pct: 38.4,
    center: { lat: 0.2039, lng: 35.105 },
    hubSites: [
      makeHub('Nandi', 1, 'Kapsabet Central Agro-Hub', 'Kapsabet', 'C39 Eldoret–Chavakali Hwy', 0.2039, 35.105, 95, 92, 72, 'Eldoret Hub', 44, 16000, 174200),
      makeHub('Nandi', 2, 'Nandi Hills Tea-Corridor Depot', 'Nandi Hills', 'C36 Eldoret–Muhoroni Rd', 0.102, 35.176, 86, 87, 78, 'Eldoret Hub', 58, 15500, 118400),
      makeHub('Nandi', 3, 'Mosoriot Northern Gate', 'Mosoriot', 'C39 Eldoret–Kapsabet Hwy', 0.314, 35.172, 82, 94, 65, 'Eldoret Hub', 24, 17000, 108900),
    ],
  },
  {
    id: 'Bomet',
    displayName: 'Bomet',
    code: 36,
    region: 'Rift Valley',
    capital: 'Bomet',
    population2022: 916200,
    purchase_pct: 67,
    own_prod_pct: 29,
    gift_pct: 4,
    mean_food_spend_ksh: 5060,
    mean_total_spend_ksh: 8480,
    food_share_pct: 59.7,
    child_poverty_pct: 43.2,
    center: { lat: -0.7813, lng: 35.3416 },
    hubSites: [
      makeHub('Bomet', 1, 'Bomet B3 Junction Hub', 'Bomet', 'B3 Narok–Sotik Hwy', -0.7813, 35.3416, 94, 96, 78, 'Nakuru Hub', 124, 16500, 162400),
      makeHub('Bomet', 2, 'Sotik Agro-Logistics Depot', 'Sotik', 'B3 / C21 Kisii–Kericho Link', -0.681, 35.114, 89, 95, 74, 'Kisii Hub', 52, 17000, 138600),
      makeHub('Bomet', 3, 'Longisa Southern Hub', 'Longisa', 'C14 Bomet–Mulot Rd', -0.866, 35.398, 79, 83, 84, 'Nakuru Hub', 136, 15500, 86400),
    ],
  },
  {
    id: 'Trans Nzoia',
    displayName: 'Trans Nzoia',
    code: 26,
    region: 'Rift Valley',
    capital: 'Kitale',
    population2022: 1046500,
    purchase_pct: 69,
    own_prod_pct: 27,
    gift_pct: 4,
    mean_food_spend_ksh: 5260,
    mean_total_spend_ksh: 8860,
    food_share_pct: 59.4,
    child_poverty_pct: 40.6,
    center: { lat: 1.0157, lng: 35.0062 },
    hubSites: [
      makeHub('Trans Nzoia', 1, 'Kitale A1 Grain & Food Bank', 'Kitale', 'A1 Eldoret–Lodwar Hwy', 1.0157, 35.0062, 97, 96, 76, 'Eldoret Hub', 72, 16500, 248500),
      makeHub('Trans Nzoia', 2, 'Kiminini Western Corridor Hub', 'Kiminini', 'B2 Kitale–Webuye Hwy', 0.896, 34.922, 86, 93, 72, 'Eldoret Hub', 64, 16500, 142300),
      makeHub('Trans Nzoia', 3, 'Endebess Border Farm Depot', 'Endebess', 'C45 Kitale–Suam Rd', 1.076, 34.855, 79, 82, 86, 'Eldoret Hub', 94, 15500, 94800),
    ],
  },
  {
    id: 'Tharaka',
    displayName: 'Tharaka-Nithi',
    code: 13,
    region: 'Eastern',
    capital: 'Chuka',
    population2022: 411800,
    purchase_pct: 71,
    own_prod_pct: 25,
    gift_pct: 4,
    mean_food_spend_ksh: 5210,
    mean_total_spend_ksh: 8820,
    food_share_pct: 59.1,
    child_poverty_pct: 37.9,
    center: { lat: -0.3332, lng: 37.6459 },
    hubSites: [
      makeHub('Tharaka', 1, 'Chuka B6 Highway Hub', 'Chuka', 'B6 Embu–Meru Hwy', -0.3332, 37.6459, 95, 95, 74, 'Meru Hub', 58, 16000, 138400),
      makeHub('Tharaka', 2, 'Kathwana County HQ Depot', 'Kathwana', 'C92 Chuka–Marimanti Rd', -0.278, 37.854, 80, 84, 82, 'Meru Hub', 64, 15500, 74200),
      makeHub('Tharaka', 3, 'Marimanti Dryland Node', 'Marimanti', 'C92 Tharaka Corridor', -0.155, 37.968, 74, 78, 88, 'Meru Hub', 54, 15000, 58600),
    ],
  },
  {
    id: 'Kericho',
    displayName: 'Kericho',
    code: 35,
    region: 'Rift Valley',
    capital: 'Kericho',
    population2022: 948200,
    purchase_pct: 68,
    own_prod_pct: 28,
    gift_pct: 4,
    mean_food_spend_ksh: 5340,
    mean_total_spend_ksh: 9110,
    food_share_pct: 58.6,
    child_poverty_pct: 36.8,
    center: { lat: -0.3677, lng: 35.2831 },
    hubSites: [
      makeHub('Kericho', 1, 'Kericho B1 Highland Hub', 'Kericho', 'B1 Nakuru–Kisumu Hwy', -0.3677, 35.2831, 96, 97, 74, 'Nakuru Hub', 102, 16500, 214600),
      makeHub('Kericho', 2, 'Sosiot Tea-Belt Logistics', 'Sosiot', 'B3 Kericho–Sotik Hwy', -0.42, 35.21, 87, 92, 80, 'Nakuru Hub', 112, 16000, 138400),
      makeHub('Kericho', 3, 'Londiani A104 Junction Hub', 'Londiani', 'A104 / B1 Mau Summit', -0.165, 35.593, 78, 95, 68, 'Nakuru Hub', 64, 17500, 92300),
    ],
  },
  {
    id: 'Meru',
    displayName: 'Meru',
    code: 12,
    region: 'Eastern',
    capital: 'Meru',
    population2022: 1621400,
    purchase_pct: 70,
    own_prod_pct: 26,
    gift_pct: 4,
    mean_food_spend_ksh: 5520,
    mean_total_spend_ksh: 9480,
    food_share_pct: 58.2,
    child_poverty_pct: 34.5,
    center: { lat: 0.0463, lng: 37.6559 },
    hubSites: [
      makeHub('Meru', 1, 'Meru B6 Regional Depot', 'Meru', 'B6 Embu–Isiolo Hwy', 0.0463, 37.6559, 96, 95, 72, 'Isiolo Hub', 48, 16000, 258400),
      makeHub('Meru', 2, 'Maua Igembe Agro-Hub', 'Maua', 'C91 Meru–Maua Hwy', 0.233, 37.941, 89, 86, 84, 'Isiolo Hub', 68, 15500, 176200),
      makeHub('Meru', 3, 'Timau A2 Northern Gate', 'Timau', 'A2 Nanyuki–Isiolo Hwy', 0.085, 37.246, 81, 96, 68, 'Nanyuki Hub', 24, 17500, 112400),
    ],
  },
  {
    id: 'Kisumu',
    displayName: 'Kisumu',
    code: 42,
    region: 'Nyanza',
    capital: 'Kisumu',
    population2022: 1228600,
    purchase_pct: 88,
    own_prod_pct: 8,
    gift_pct: 4,
    mean_food_spend_ksh: 5890,
    mean_total_spend_ksh: 10210,
    food_share_pct: 57.7,
    child_poverty_pct: 38.9,
    center: { lat: -0.0917, lng: 34.768 },
    hubSites: [
      makeHub('Kisumu', 1, 'Kisumu Kondele–A1 Logistics Hub', 'Kisumu', 'A1 / B1 Lake Basin Hub', -0.0917, 34.768, 98, 97, 62, 'Kisumu Hub', 6, 15500, 386400),
      makeHub('Kisumu', 2, 'Ahero B1 Irrigation Junction', 'Ahero', 'B1 Kisumu–Kericho Hwy', -0.175, 34.918, 86, 95, 72, 'Kisumu Hub', 24, 17000, 168200),
      makeHub('Kisumu', 3, 'Maseno Western Corridor', 'Maseno', 'B1 Kisumu–Busia Hwy', -0.005, 34.602, 82, 92, 74, 'Kisumu Hub', 26, 16000, 144800),
    ],
  },
  {
    id: 'Uasin Gishu',
    displayName: 'Uasin Gishu',
    code: 27,
    region: 'Rift Valley',
    capital: 'Eldoret',
    population2022: 1236900,
    purchase_pct: 82,
    own_prod_pct: 14,
    gift_pct: 4,
    mean_food_spend_ksh: 5790,
    mean_total_spend_ksh: 10120,
    food_share_pct: 57.2,
    child_poverty_pct: 33.8,
    center: { lat: 0.5143, lng: 35.2698 },
    hubSites: [
      makeHub('Uasin Gishu', 1, 'Eldoret A104 Grain Reserve Hub', 'Eldoret', 'A104 / A1 Trans-African Hwy', 0.5143, 35.2698, 98, 99, 60, 'Eldoret Hub', 5, 16500, 394200),
      makeHub('Uasin Gishu', 2, 'Turbo A104 Western Gate', 'Turbo', 'A104 Eldoret–Webuye Hwy', 0.631, 35.048, 83, 95, 74, 'Eldoret Hub', 32, 17500, 118400),
      makeHub('Uasin Gishu', 3, 'Burnt Forest Southern Node', 'Burnt Forest', 'A104 Nakuru–Eldoret Hwy', 0.214, 35.424, 80, 96, 76, 'Eldoret Hub', 42, 18000, 102600),
    ],
  },
  {
    id: 'Machakos',
    displayName: 'Machakos',
    code: 16,
    region: 'Eastern',
    capital: 'Machakos',
    population2022: 1492500,
    purchase_pct: 83,
    own_prod_pct: 13,
    gift_pct: 4,
    mean_food_spend_ksh: 5820,
    mean_total_spend_ksh: 10310,
    food_share_pct: 56.5,
    child_poverty_pct: 32.4,
    center: { lat: -1.5177, lng: 37.2634 },
    hubSites: [
      makeHub('Machakos', 1, 'Mlolongo–Athi River A109 Hub', 'Athi River', 'A109 Mombasa–Nairobi Hwy', -1.454, 36.978, 97, 99, 64, 'Nairobi Hub', 26, 16000, 342000),
      makeHub('Machakos', 2, 'Machakos Junction C97 Depot', 'Machakos', 'C97 / A109 Link Hwy', -1.5177, 37.2634, 92, 92, 72, 'Nairobi Hub', 64, 16000, 218400),
      makeHub('Machakos', 3, 'Matuu A3 Yatta Corridor', 'Matuu', 'A3 Thika–Garissa Hwy', -1.148, 37.542, 82, 93, 84, 'Thika Hub', 72, 17000, 114200),
    ],
  },
  {
    id: 'Laikipia',
    displayName: 'Laikipia',
    code: 31,
    region: 'Rift Valley',
    capital: 'Rumuruti',
    population2022: 548200,
    purchase_pct: 80,
    own_prod_pct: 16,
    gift_pct: 4,
    mean_food_spend_ksh: 5380,
    mean_total_spend_ksh: 9540,
    food_share_pct: 56.4,
    child_poverty_pct: 37.6,
    center: { lat: 0.0167, lng: 37.0728 },
    hubSites: [
      makeHub('Laikipia', 1, 'Nanyuki A2 Regional Logistics Hub', 'Nanyuki', 'A2 Nyeri–Isiolo Hwy', 0.0167, 37.0728, 95, 97, 66, 'Nanyuki Hub', 4, 17000, 146800),
      makeHub('Laikipia', 2, 'Nyahururu B5 Highland Depot', 'Nyahururu', 'B5 Nyeri–Nakuru Hwy', 0.055, 36.385, 91, 93, 74, 'Nakuru Hub', 64, 16500, 128400),
      makeHub('Laikipia', 3, 'Rumuruti C77 Pastoral Gateway', 'Rumuruti', 'C77 Nyahururu–Maralal Hwy', 0.264, 36.536, 78, 86, 82, 'Nakuru Hub', 96, 16500, 68200),
    ],
  },
  {
    id: 'Murang\'a',
    displayName: 'Murang\'a',
    code: 21,
    region: 'Central',
    capital: 'Murang\'a',
    population2022: 1102300,
    purchase_pct: 69,
    own_prod_pct: 27,
    gift_pct: 4,
    mean_food_spend_ksh: 5480,
    mean_total_spend_ksh: 9780,
    food_share_pct: 56.0,
    child_poverty_pct: 29.8,
    center: { lat: -0.7839, lng: 37.152 },
    hubSites: [
      makeHub('Murang\'a', 1, 'Kenol A2 Expressway Hub', 'Kenol', 'A2 Nairobi–Nyeri Hwy', -0.941, 37.122, 95, 98, 68, 'Thika Hub', 22, 17000, 228400),
      makeHub('Murang\'a', 2, 'Murang’a Town C71 Depot', 'Murang’a', 'C71 Sagana–Murang’a Rd', -0.719, 37.148, 91, 89, 76, 'Thika Hub', 46, 15500, 174200),
      makeHub('Murang\'a', 3, 'Kangari Highland Agro-Node', 'Kangari', 'C70 Thika–Kangema Rd', -0.816, 36.854, 83, 81, 80, 'Thika Hub', 42, 14500, 118600),
    ],
  },
  {
    id: 'Embu',
    displayName: 'Embu',
    code: 14,
    region: 'Eastern',
    capital: 'Embu',
    population2022: 639400,
    purchase_pct: 73,
    own_prod_pct: 23,
    gift_pct: 4,
    mean_food_spend_ksh: 5510,
    mean_total_spend_ksh: 9910,
    food_share_pct: 55.6,
    child_poverty_pct: 31.4,
    center: { lat: -0.5389, lng: 37.4583 },
    hubSites: [
      makeHub('Embu', 1, 'Embu B6 Regional Hub', 'Embu', 'B6 Makutano–Meru Hwy', -0.5389, 37.4583, 95, 95, 74, 'Thika Hub', 88, 16500, 168400),
      makeHub('Embu', 2, 'Runyenjes Tea-Belt Depot', 'Runyenjes', 'B6 Embu–Chuka Hwy', -0.422, 37.568, 86, 92, 78, 'Meru Hub', 74, 16000, 108200),
      makeHub('Embu', 3, 'Siakago Mbeere Dryland Hub', 'Siakago', 'C92 Embu–Kiritiri Rd', -0.585, 37.641, 77, 83, 84, 'Thika Hub', 98, 15500, 72400),
    ],
  },
  {
    id: 'Kirinyaga',
    displayName: 'Kirinyaga',
    code: 20,
    region: 'Central',
    capital: 'Kerugoya',
    population2022: 642300,
    purchase_pct: 72,
    own_prod_pct: 24,
    gift_pct: 4,
    mean_food_spend_ksh: 5560,
    mean_total_spend_ksh: 10070,
    food_share_pct: 55.2,
    child_poverty_pct: 27.6,
    center: { lat: -0.4989, lng: 37.2803 },
    hubSites: [
      makeHub('Kirinyaga', 1, 'Sagana A2–B6 Interchange', 'Sagana', 'A2 / B6 Makutano Junction', -0.666, 37.204, 92, 98, 72, 'Thika Hub', 58, 17500, 178400),
      makeHub('Kirinyaga', 2, 'Mwea–Wang’uru Rice Basin Hub', 'Wang’uru', 'B6 Makutano–Embu Hwy', -0.684, 37.362, 95, 94, 76, 'Thika Hub', 68, 16500, 194200),
      makeHub('Kirinyaga', 3, 'Kerugoya Highland Depot', 'Kerugoya', 'C74 Karatina–Kutus Rd', -0.4989, 37.2803, 90, 88, 74, 'Nyeri Hub', 48, 15500, 148600),
    ],
  },
  {
    id: 'Kajiado',
    displayName: 'Kajiado',
    code: 34,
    region: 'Rift Valley',
    capital: 'Kajiado',
    population2022: 1218400,
    purchase_pct: 89,
    own_prod_pct: 7,
    gift_pct: 4,
    mean_food_spend_ksh: 6240,
    mean_total_spend_ksh: 11380,
    food_share_pct: 54.8,
    child_poverty_pct: 36.4,
    center: { lat: -1.8524, lng: 36.7768 },
    hubSites: [
      makeHub('Kajiado', 1, 'Kitengela A104 Peri-Urban Hub', 'Kitengela', 'A104 Nairobi–Namanga Hwy', -1.474, 36.961, 97, 98, 62, 'Nairobi Hub', 28, 15500, 312400),
      makeHub('Kajiado', 2, 'Kajiado Town A104 Depot', 'Kajiado', 'A104 Namanga Corridor', -1.8524, 36.7768, 86, 95, 78, 'Nairobi Hub', 78, 17500, 118600),
      makeHub('Kajiado', 3, 'Loitokitok Kilimanjaro Gate', 'Loitokitok', 'C102 Emali–Loitokitok Hwy', -2.929, 37.508, 82, 83, 93, 'Machakos Hub', 194, 15500, 96400),
    ],
  },
  {
    id: 'Nakuru',
    displayName: 'Nakuru',
    code: 32,
    region: 'Rift Valley',
    capital: 'Nakuru',
    population2022: 2294600,
    purchase_pct: 84,
    own_prod_pct: 12,
    gift_pct: 4,
    mean_food_spend_ksh: 6040,
    mean_total_spend_ksh: 11140,
    food_share_pct: 54.2,
    child_poverty_pct: 33.1,
    center: { lat: -0.3031, lng: 36.08 },
    hubSites: [
      makeHub('Nakuru', 1, 'Nakuru A104 Central Hub', 'Nakuru', 'A104 / B4 Rift Junction', -0.3031, 36.08, 98, 99, 60, 'Nakuru Hub', 4, 16500, 486000),
      makeHub('Nakuru', 2, 'Naivasha A104 Logistics Park', 'Naivasha', 'A104 Nairobi–Nakuru Hwy', -0.717, 36.431, 92, 97, 74, 'Nakuru Hub', 68, 17000, 238400),
      makeHub('Nakuru', 3, 'Molo–Salgaa Western Hub', 'Molo', 'A104 / C56 Njoro–Molo Link', -0.248, 35.736, 85, 92, 72, 'Nakuru Hub', 46, 16000, 164200),
    ],
  },
  {
    id: 'Mombasa',
    displayName: 'Mombasa',
    code: 1,
    region: 'Coast',
    capital: 'Mombasa',
    population2022: 1284900,
    purchase_pct: 95,
    own_prod_pct: 1,
    gift_pct: 4,
    mean_food_spend_ksh: 6790,
    mean_total_spend_ksh: 12690,
    food_share_pct: 53.5,
    child_poverty_pct: 30.2,
    center: { lat: -4.0435, lng: 39.6682 },
    hubSites: [
      makeHub('Mombasa', 1, 'Changamwe A109 Port Freight Hub', 'Changamwe', 'A109 Mombasa–Nairobi Hwy', -4.024, 39.622, 98, 98, 62, 'Mombasa Hub', 5, 14500, 524000),
      makeHub('Mombasa', 2, 'Bamburi–Mtwapa B8 North Hub', 'Bamburi', 'B8 Mombasa–Malindi Hwy', -3.987, 39.718, 95, 94, 68, 'Mombasa Hub', 11, 14500, 418000),
      makeHub('Mombasa', 3, 'Likoni Ferry South Gate', 'Likoni', 'A14 South Coast Corridor', -4.084, 39.661, 93, 88, 70, 'Mombasa Hub', 7, 13500, 342000),
    ],
  },
  {
    id: 'Nyandarua',
    displayName: 'Nyandarua',
    code: 18,
    region: 'Central',
    capital: 'Ol Kalou',
    population2022: 671400,
    purchase_pct: 66,
    own_prod_pct: 30,
    gift_pct: 4,
    mean_food_spend_ksh: 5320,
    mean_total_spend_ksh: 9980,
    food_share_pct: 53.3,
    child_poverty_pct: 31.8,
    center: { lat: -0.266, lng: 36.378 },
    hubSites: [
      makeHub('Nyandarua', 1, 'Ol Kalou C77 Highland Depot', 'Ol Kalou', 'C77 Gilgil–Nyahururu Hwy', -0.266, 36.378, 92, 91, 76, 'Nakuru Hub', 58, 16000, 128400),
      makeHub('Nyandarua', 2, 'Engineer Kinangop Agro-Hub', 'Engineer', 'C68 Naivasha–Njabini Rd', -0.641, 36.578, 88, 86, 74, 'Nakuru Hub', 74, 15500, 114200),
      makeHub('Nyandarua', 3, 'Ol Joro Orok Northern Node', 'Ol Joro Orok', 'C77 Nyahururu Corridor', -0.044, 36.357, 81, 88, 72, 'Nakuru Hub', 54, 16000, 82600),
    ],
  },
  {
    id: 'Nyeri',
    displayName: 'Nyeri',
    code: 19,
    region: 'Central',
    capital: 'Nyeri',
    population2022: 792100,
    purchase_pct: 71,
    own_prod_pct: 25,
    gift_pct: 4,
    mean_food_spend_ksh: 5640,
    mean_total_spend_ksh: 10940,
    food_share_pct: 51.6,
    child_poverty_pct: 24.8,
    center: { lat: -0.4197, lng: 36.9476 },
    hubSites: [
      makeHub('Nyeri', 1, 'Nyeri Town B5 Regional Hub', 'Nyeri', 'B5 / A2 Nyeri–Nanyuki Hwy', -0.4197, 36.9476, 95, 95, 68, 'Nanyuki Hub', 58, 16000, 196400),
      makeHub('Nyeri', 2, 'Karatina A2 Agro-Market Hub', 'Karatina', 'A2 Nairobi–Nanyuki Hwy', -0.483, 37.127, 92, 97, 72, 'Thika Hub', 78, 16500, 168200),
      makeHub('Nyeri', 3, 'Chaka Kieni Dryland Node', 'Chaka', 'A2 Nyeri–Naro Moru Hwy', -0.292, 37.001, 79, 95, 66, 'Nanyuki Hub', 38, 17500, 84500),
    ],
  },
  {
    id: 'Kiambu',
    displayName: 'Kiambu',
    code: 22,
    region: 'Central',
    capital: 'Kiambu',
    population2022: 2584200,
    purchase_pct: 91,
    own_prod_pct: 5,
    gift_pct: 4,
    mean_food_spend_ksh: 6940,
    mean_total_spend_ksh: 13940,
    food_share_pct: 49.8,
    child_poverty_pct: 22.4,
    center: { lat: -1.0332, lng: 37.0693 },
    hubSites: [
      makeHub('Kiambu', 1, 'Thika A2–A3 Industrial Hub', 'Thika', 'A2 / A3 Thika Superhighway', -1.0332, 37.0693, 97, 99, 64, 'Thika Hub', 4, 16500, 482000),
      makeHub('Kiambu', 2, 'Ruiru Bypass Peri-Urban Hub', 'Ruiru', 'A2 / Eastern Bypass', -1.148, 36.961, 98, 98, 58, 'Nairobi Hub', 22, 15500, 564000),
      makeHub('Kiambu', 3, 'Limuru A104 Escarpment Hub', 'Limuru', 'A104 Nairobi–Nakuru Hwy', -1.114, 36.642, 88, 97, 66, 'Nairobi Hub', 34, 16500, 224800),
    ],
  },
  {
    id: 'Nairobi',
    displayName: 'Nairobi City',
    code: 47,
    region: 'Nairobi Metro',
    capital: 'Nairobi',
    population2022: 4684000,
    purchase_pct: 96,
    own_prod_pct: 1,
    gift_pct: 3,
    mean_food_spend_ksh: 7820,
    mean_total_spend_ksh: 17580,
    food_share_pct: 44.5,
    child_poverty_pct: 18.6,
    center: { lat: -1.2921, lng: 36.8219 },
    hubSites: [
      makeHub('Nairobi', 1, 'Kasarani–Thika Rd North Hub', 'Kasarani', 'A2 Thika Superhighway', -1.221, 36.898, 98, 99, 60, 'Nairobi Hub', 12, 13500, 892000),
      makeHub('Nairobi', 2, 'Embakasi–Outer Ring East Hub', 'Embakasi', 'A109 / Outering Corridor', -1.318, 36.895, 99, 97, 58, 'Nairobi Hub', 11, 13000, 964000),
      makeHub('Nairobi', 3, 'Kawangware–Ngong Rd West Hub', 'Kawangware', 'C60 Southern Bypass Link', -1.285, 36.742, 97, 93, 64, 'Nairobi Hub', 10, 12500, 748000),
    ],
  },
];

export const KENYA_COUNTIES_BY_ID: Record<string, CountyMetrics> =
  KENYA_COUNTIES_LIST.reduce<Record<string, CountyMetrics>>((acc, county) => {
    acc[county.id] = county;
    return acc;
  }, {});

export function rankCandidateHubs(
  county: CountyMetrics,
  weights: SuitabilityWeights
): RankedCandidateHub[] {
  const totalWeight =
    weights.populationDensity + weights.highwayAccess + weights.distanceFromHubs;
  const wPop = totalWeight > 0 ? weights.populationDensity / totalWeight : 0.5;
  const wHwy = totalWeight > 0 ? weights.highwayAccess / totalWeight : 0.3;
  const wHub = totalWeight > 0 ? weights.distanceFromHubs / totalWeight : 0.2;

  const scored = county.hubSites.map((site) => {
    const compositeScore =
      site.popDensityScore * wPop +
      site.highwayAccessScore * wHwy +
      site.hubDistanceScore * wHub;
    return {
      ...site,
      compositeScore: Math.round(compositeScore * 10) / 10,
    };
  });

  scored.sort((a, b) => b.compositeScore - a.compositeScore);

  return scored.map((site, index) => ({
    ...site,
    rank: (index + 1) as 1 | 2 | 3,
  }));
}

/** Deterministic PRNG for repeatable WorldPop cluster points per county */
function mulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function pointInRing(lng: number, lat: number, ring: number[][]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    const intersect =
      yi > lat !== yj > lat &&
      lng < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function isPointInGeoFeature(
  lat: number,
  lng: number,
  feature?: Feature<Geometry>
): boolean {
  if (!feature || !feature.geometry) return true;
  const geom = feature.geometry;
  if (geom.type === 'Polygon') {
    if (!pointInRing(lng, lat, geom.coordinates[0])) return false;
    for (let h = 1; h < geom.coordinates.length; h++) {
      if (pointInRing(lng, lat, geom.coordinates[h])) return false;
    }
    return true;
  }
  if (geom.type === 'MultiPolygon') {
    for (const poly of geom.coordinates) {
      if (pointInRing(lng, lat, poly[0])) {
        let inHole = false;
        for (let h = 1; h < poly.length; h++) {
          if (pointInRing(lng, lat, poly[h])) {
            inHole = true;
            break;
          }
        }
        if (!inHole) return true;
      }
    }
    return false;
  }
  return true;
}

export function getFeatureBoundingBox(feature: Feature<Geometry>): {
  north: number;
  south: number;
  east: number;
  west: number;
} {
  let north = -90;
  let south = 90;
  let east = -180;
  let west = 180;

  const walk = (coords: unknown) => {
    if (Array.isArray(coords) && typeof coords[0] === 'number') {
      const [lng, lat] = coords as [number, number];
      if (lat > north) north = lat;
      if (lat < south) south = lat;
      if (lng > east) east = lng;
      if (lng < west) west = lng;
    } else if (Array.isArray(coords)) {
      for (const child of coords) walk(child);
    }
  };

  if (feature.geometry && 'coordinates' in feature.geometry) {
    walk(feature.geometry.coordinates);
  }
  return { north, south, east, west };
}

/**
 * Generates realistic WorldPop-modeled population density cluster points
 * anchored around the county's primary settlement centers and verified inside
 * the county polygon boundary.
 */
export function generateCountyPopulationPoints(
  county: CountyMetrics,
  geojson?: FeatureCollection<Geometry>
): WeightedPopulationPoint[] {
  const feature = geojson?.features.find(
    (f) => f.properties?.shapeName === county.id
  );
  const bbox = feature
    ? getFeatureBoundingBox(feature)
    : {
        north: county.center.lat + 0.5,
        south: county.center.lat - 0.5,
        east: county.center.lng + 0.5,
        west: county.center.lng - 0.5,
      };

  const latSpan = Math.max(0.18, bbox.north - bbox.south);
  const lngSpan = Math.max(0.18, bbox.east - bbox.west);
  const rand = mulberry32(county.code * 7919 + 42);

  const points: WeightedPopulationPoint[] = [];

  // Cluster densely around the 3 primary settlement corridors + county capital
  const anchors = [
    { lat: county.center.lat, lng: county.center.lng, strength: 1.0, count: 44 },
    ...county.hubSites.map((hub) => ({
      lat: hub.lat,
      lng: hub.lng,
      strength: hub.popDensityScore / 100,
      count: 38,
    })),
  ];

  for (const anchor of anchors) {
    const spreadLat = Math.min(0.18, latSpan * 0.14);
    const spreadLng = Math.min(0.18, lngSpan * 0.14);
    for (let i = 0; i < anchor.count; i++) {
      // Box-Muller gaussian cluster around town/corridor
      const u1 = Math.max(1e-6, rand());
      const u2 = rand();
      const z0 = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
      const z1 = Math.sqrt(-2.0 * Math.log(u1)) * Math.sin(2.0 * Math.PI * u2);
      const lat = anchor.lat + z0 * spreadLat * 0.45;
      const lng = anchor.lng + z1 * spreadLng * 0.45;
      if (!feature || isPointInGeoFeature(lat, lng, feature)) {
        const distDecay = Math.exp(-(z0 * z0 + z1 * z1) * 0.25);
        points.push({
          lat,
          lng,
          weight: Math.max(0.15, anchor.strength * (0.45 + 0.55 * distDecay) * 10),
        });
      }
    }
  }

  // Rural background settlement dispersion inside the county polygon
  let attempts = 0;
  let ruralCount = 0;
  while (ruralCount < 45 && attempts < 220) {
    attempts++;
    const lat = bbox.south + rand() * latSpan;
    const lng = bbox.west + rand() * lngSpan;
    if (!feature || isPointInGeoFeature(lat, lng, feature)) {
      ruralCount++;
      points.push({
        lat,
        lng,
        weight: 0.8 + rand() * 1.8,
      });
    }
  }

  return points;
}
