import { findBestMatchUx } from './src/lib/questions';

async function run() {
  try {
    const res = await findBestMatchUx("C'est quoi un trou noir ?", true);
    console.log('--- MODE ---');
    console.log(res.type);
    if ('debug' in res) {
      console.log('--- DEBUG ---');
      console.log(JSON.stringify(res.debug, null, 2));
    }
  } catch(e) {
    console.error(e);
  }
}
run();
