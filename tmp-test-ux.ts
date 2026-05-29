import { findBestMatchUx } from './src/lib/questions';
import fs from 'fs';

async function run() {
  try {
    const res = await findBestMatchUx("C'est quoi un trou noir ?", true);
    fs.writeFileSync('tmp-ux.json', JSON.stringify(res, null, 2), 'utf-8');
    console.log("Done");
  } catch (e) {
    console.error(e);
  }
}
run();
