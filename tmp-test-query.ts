import { processQuery } from './src/lib/engine/pipeline';
import fs from 'fs';

async function run() {
  try {
    const q = processQuery("C'est quoi un trou noir ?");
    fs.writeFileSync('tmp-query.json', JSON.stringify(q, null, 2), 'utf8');
  } catch (e) {
    console.error(e);
  }
}
run();
