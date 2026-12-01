const { mkdirSync, writeFileSync } = require('node:fs');

mkdirSync('/output', { recursive: true });
writeFileSync(
  '/output/entry.txt',
  "Meet the RugRoller, a mop that lays carpet over spills. We cleaned the demo kitchen six times. Mind the step down into the hall.",
  'utf8',
);
