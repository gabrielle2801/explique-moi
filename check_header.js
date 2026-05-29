const fs = require('fs');
const path = 'scripts/data/objets_pilot.ts';
const buffer = Buffer.alloc(20);
const fd = fs.openSync(path, 'r');
fs.readSync(fd, buffer, 0, 20, 0);
fs.closeSync(fd);
console.log('Bytes:', buffer);
console.log('String:', buffer.toString());
