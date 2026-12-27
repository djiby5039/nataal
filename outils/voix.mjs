// Crée les voix wolof manquantes et les range dans audio/wo (lancé par GitHub, voir .github/workflows/voix.yml).
import fs from 'node:fs';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const boite = vm.createContext({ fetch, AbortController, setTimeout, clearTimeout, Blob, console });
vm.runInContext(fs.readFileSync('guides.js', 'utf8') + ';globalThis.sortie = { GUIDES, IA };', boite);
const { GUIDES, IA } = boite.sortie, dossier = 'audio/wo';
fs.mkdirSync(dossier, { recursive: true });
const voulus = Object.keys(GUIDES).map(id => [id, `${id}.${IA.empreinte(id)}.mp3`]);
let manque = 0;
for (const [id, nom] of voulus) {
  if (fs.existsSync(`${dossier}/${nom}`)) continue;
  let fait = false;
  for (let essai = 1; essai <= 4 && !fait; essai++) {
    try {
      const son = await IA.creer(id);
      fs.writeFileSync('/tmp/voix.wav', Buffer.from(await son.arrayBuffer()));
      execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', '/tmp/voix.wav', '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,loudnorm=I=-16:TP=-1.5', '-ac', '1', '-ar', '24000', '-b:a', '48k', `${dossier}/${nom}`]);
      fait = true; console.log('créée', nom, fs.statSync(`${dossier}/${nom}`).size);
    } catch (e) { console.log('essai', essai, id, e.message); await new Promise(r => setTimeout(r, 5000 * essai)); }
  }
  if (!fait) manque++;
}
const noms = new Set(voulus.map(v => v[1]));
for (const f of fs.readdirSync(dossier)) if (/\.\d+\.mp3$/.test(f) && !noms.has(f)) fs.unlinkSync(`${dossier}/${f}`);
const liste = voulus.map(v => v[1]).filter(n => fs.existsSync(`${dossier}/${n}`));
fs.writeFileSync('audio/liste.js', '/* Voix wolof rangées dans audio/wo. Fichier écrit automatiquement par outils/voix.mjs. */\nwindow.AUDIO_WO = ' + JSON.stringify(liste) + ';\n');
console.log(liste.length, 'voix sur', voulus.length); if (manque) process.exitCode = 1;
