import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';

import { prismaClient } from '../client';
import { exportCustomDecks } from './export';

async function main(): Promise<void> {
  const { values } = parseArgs({ options: { help: { type: 'boolean', short: 'h' } } });
  if (values.help) {
    console.log('Usage: just download-custom-decks');
    return;
  }

  const backupDirectory = path.resolve(__dirname, '../../../../db/backups/custom-decks');
  const timestamp = new Date().toISOString().slice(0, 19).replace('T', '-').replace(/:/g, '');
  const outputPath = path.join(backupDirectory, `custom-decks-${timestamp}.json`);
  const decks = await exportCustomDecks(prismaClient);
  await mkdir(backupDirectory, { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(decks, null, 2)}\n`, { flag: 'wx' });
  console.log(outputPath);
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prismaClient.$disconnect();
  });
