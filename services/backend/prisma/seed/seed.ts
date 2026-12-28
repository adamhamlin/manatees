import fs from 'fs';
import path from 'path';

import { PrismaClient } from '@prisma/client';
import { chain } from 'stream-chain';
import { withParser } from 'stream-json/streamers/StreamArray';

type DeckJson = {
  name: string;
  watermark: string;
  white: Array<{ text: string }>;
  black: Array<{ text: string; pick: number }>;
  official: boolean;
  createdBy?: string | null;
};

// NOTE: File downloaded from https://crhallberg.com/cah/
const SOURCE_FILE = path.resolve(__dirname, 'cah-cards.json');

/**
 * Idempotent seed operation
 */
export async function seed(prisma: PrismaClient, sourceFile = SOURCE_FILE): Promise<void> {
  const streamChain = chain([
    fs.createReadStream(sourceFile, { encoding: 'utf8' }),
    withParser(),
    (parsed: { value: DeckJson }) => parsed.value,
  ]);

  for await (const deck of streamChain) {
    await upsertDeck(prisma, deck);
  }
}

async function upsertDeck(prisma: PrismaClient, deck: DeckJson): Promise<void> {
  const deckName = deck.official ? deck.name.replace(/^CAH:? /, '') : deck.name;
  const res = await prisma.deck.upsert({
    where: {
      name: deckName,
    },
    create: {
      name: deckName,
      watermark: deck.watermark,
      type: deck.official ? 'official' : 'custom',
      createdBy: deck.createdBy ?? null,
      whiteCards: {
        createMany: {
          skipDuplicates: true, // official deck json has duplicates
          data: deck.white.map((el) => ({ content: el.text })),
        },
      },
      blackCards: {
        createMany: {
          skipDuplicates: true, // official deck json has duplicates
          data: deck.black.map((el) => ({ content: el.text, pickCount: el.pick })),
        },
      },
    },
    update: {}, // if already exists, do nothing
  });
  console.log(`Successfully upserted deck ${res.id}: '${deckName}'`);
}
