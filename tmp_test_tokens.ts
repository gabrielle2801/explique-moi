import { processQuery } from './src/lib/engine/pipeline';
import * as fs from 'fs';

const out1 = processQuery("Pourquoi il pleut ?");
const out2 = processQuery("Pourquoi les avions volent ?");

fs.writeFileSync("tmp_test_tokens_out.json", JSON.stringify([out1, out2], null, 2));
