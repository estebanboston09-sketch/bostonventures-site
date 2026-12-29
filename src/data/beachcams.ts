// Live beach cams. All streams are run by Webcams de México on YouTube.
// Each video ID was checked against the webcamsdemexico.com page on 2026-12-08 (the Presidente page only opened as a 2026-12-06 copy).
// Re-checked 2026-12-22 and still the same: langosta, punta-cancun, punta-west, grand-park-royal, cozumel-gpr (live-aqua matched a 2026-12-18 copy). If a stream stops,
// look up the new ID on the webcamsdemexico.com page in `page`.
// 2026-12-29: 8 IDs updated from the automatic checker (worker/cams.js, /api/beach-cams). Presidente and Park Royal Beach were offline and their camera pages unreadable.
export interface BeachCam { id: string; yt: string; name: string; area: string; view: string; at: [number, number]; page: string }
const W = 'https://webcamsdemexico.com/webcam/';
export const CAMS: BeachCam[] = [
  { id: 'isla-mujeres', yt: 'SGeItpuqcEk', name: 'Playa Norte', area: 'Isla Mujeres', view: 'Playa Norte from the Ixchel Beach Hotel', at: [21.2605, -86.7515], page: W + 'isla-mujeres/' },
  { id: 'langosta', yt: 'GYZs0ijxUCc', name: 'Playa Langosta', area: 'Cancún', view: 'Calm bay-side beach at the start of the Hotel Zone', at: [21.1418, -86.789], page: W + 'cancun-playa-langosta/' },
  { id: 'presidente', yt: 's5slWbxzar8', name: 'Hotel Presidente beach', area: 'Cancún', view: 'Bay-side beach from Presidente InterContinental', at: [21.1372, -86.7585], page: W + 'cancun-playa-hotel-presidente/' },
  { id: 'punta-cancun', yt: 'IEq-ybYkNnA', name: 'Punta Cancún', area: 'Cancún', view: 'Panoramic view from the Krystal, at the point', at: [21.1348, -86.7425], page: W + 'punta-cancun/' },
  { id: 'punta-west', yt: '72Cy1h3u7qU', name: 'Punta Cancún (west)', area: 'Cancún', view: 'Looking west from Fiesta Americana Villas', at: [21.1362, -86.7462], page: W + 'punta-cancun-poniente/' },
  { id: 'grand-park-royal', yt: 'hAGNCcPGae8', name: 'Grand Park Royal', area: 'Cancún', view: 'Caribbean side of the Hotel Zone', at: [21.1205, -86.752], page: W + 'cancun-grand-park-royal/' },
  { id: 'emporio', yt: 'dF84IWWlLaQ', name: 'Hotel Emporio', area: 'Cancún', view: 'Caribbean side, mid Hotel Zone', at: [21.1085, -86.7585], page: W + 'cancun-hotel-emporio/' },
  { id: 'live-aqua', yt: 'EQgngcJjApk', name: 'Live Aqua', area: 'Cancún', view: 'Looking south along the Hotel Zone beach', at: [21.0995, -86.7625], page: W + 'playa-cancun/' },
  { id: 'cozumel-presidente', yt: 'lTwfmHr_QdQ', name: 'Presidente Cozumel', area: 'Cozumel', view: 'Beach at Presidente InterContinental Cozumel', at: [20.4635, -86.9805], page: W + 'playa-cozumel/' },
  { id: 'cozumel-gpr', yt: 'CTivhpHqQ0o', name: 'Grand Park Royal Cozumel', area: 'Cozumel', view: 'Panoramic beach view', at: [20.4755, -86.9725], page: W + 'cozumel-grand-park-royal/' },
  { id: 'park-royal-beach', yt: 'MiPd4vHwqXk', name: 'Park Royal Beach', area: 'Cancún', view: 'Caribbean side of the Hotel Zone from Park Royal Beach', at: [21.1118, -86.7608], page: W + 'cancun-park-royal/' },
  { id: 'cozumel-underwater', yt: 'JRY3NPhit3w', name: 'Underwater cam', area: 'Cozumel', view: 'Live underwater view of the reef at Hotel B Cozumel', at: [20.5345, -86.9395], page: W + 'vista-subacuatica-de-cozumel/' },
  { id: 'xcaret', yt: 'HgmXsj2Yof8', name: 'Parque Xcaret', area: 'Riviera Maya', view: 'Live view of Xcaret park, south of Playa del Carmen', at: [20.582, -87.1217], page: W + 'parque-xcaret/' },
  { id: 'xel-ha', yt: 'kL_N8ES-w_4', name: 'Xel-Há', area: 'Riviera Maya', view: 'Live view of the Xel-Há inlet park, north of Tulum', at: [20.3185, -87.3583], page: W + 'xel-ha/' },
  { id: 'bacalar', yt: 'xH2Rwt6EtZA', name: 'Bacalar lagoon', area: 'Bacalar', view: 'The Bacalar lagoon from Hotel Laguna (no seaweed here: it is a freshwater lagoon)', at: [18.6571, -88.4053], page: W + 'bacalar-hotel-laguna/' },
];
