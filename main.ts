// Reproducible offline package: no compilation, dependencies or network access.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';
const source=dirname(fileURLToPath(import.meta.url));
const destination=resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const caps: DossierCaps={text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648,game_path_max_bytes:1000};
mkdirSync(destination,{recursive:true});
for(const folder of ['game','screenshots'])cpSync(join(source,folder),join(destination,folder),{recursive:true});
writeFileSync(join(destination,'dossier.json'),buildDossier(destination,caps));
console.log('Lantern Tide packaged.');
