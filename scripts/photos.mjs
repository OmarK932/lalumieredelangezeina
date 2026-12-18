// Remplace les photos du projet par les originaux du site Hostinger actuel.
// À lancer AVANT de supprimer l'ancien site : npm run photos
import { writeFile } from 'node:fs/promises'

const base = 'https://assets.zyrosite.com/cdn-cgi/image/format=jpeg,w=1600/YyvZjWROg3UE1lJ8/'
const photos = {
  gilet: '489639118_983303114016287_6121740121021627870_n-dOqa1M8pGzIOgMBv',
  cuisine: '489610895_983303280682937_2286696514341859281_n-mv0WzL2PzzHgG5Pe',
  barquettes: '481924719_954855150194417_5629217579073708418_n-YbNBlbzeRpC6yvZD',
  colis: '481926495_955479880131944_6501226646910252783_n-AVL75PwRxxSZLk32',
  'equipe-cuisine': '173881773_274683370939366_2634546386679760667_n-AR0LOeob7eh3MlEY',
  bouchons: '473090198_1125034655904229_8097906588383803777_n-YrDW53rLbzuLNOp0',
  secours: '473179095_1125012269239801_1620451901894144395_n-mv0WzL6Grkf02J1a',
  fete: '481266282_953118077034791_8296518863393442951_n-AVL75PqZVJfoWX1o',
  stand: '481673949_956811406665458_4563681891096733798_n-Yyv96yOQkVH7wgGn',
  formation: '485768181_967260985620500_2958697483947651163_n-A1aP3e9Z3gIel9ZK',
}

for (const [nom, fichier] of Object.entries(photos)) {
  try {
    const r = await fetch(`${base}${fichier}.jpg`, { headers: { accept: 'image/jpeg' } })
    const octets = Buffer.from(await r.arrayBuffer())
    if (!r.ok || octets[0] !== 0xff || octets[1] !== 0xd8) throw new Error(`réponse ${r.status}`)
    await writeFile(new URL(`../src/photos/${nom}.jpg`, import.meta.url), octets)
    console.log(`ok     ${nom}.jpg (${Math.round(octets.length / 1024)} Ko)`)
  } catch (e) {
    console.log(`échec  ${nom}.jpg, photo actuelle conservée (${e.message})`)
  }
}
