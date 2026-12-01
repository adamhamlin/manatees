import path from 'node:path';
import { parseArgs } from 'node:util';

import { PrismaClient } from '@prisma/client';

import { seed } from './seed';

const seedClient = new PrismaClient();

const { values } = parseArgs({
  options: { filename: { type: 'string' } },
});

if (values.filename !== undefined && !values.filename) {
  throw new Error('--filename must not be empty');
}

const sourceFile = values.filename
  ? path.resolve(__dirname, '../../../../db/backups/custom-decks', values.filename)
  : undefined;

seed(seedClient, sourceFile)
  .then(async () => {
    await seedClient.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await seedClient.$disconnect();
    process.exit(1);
  });
