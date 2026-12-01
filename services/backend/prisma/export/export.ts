import type { PrismaClient } from '@prisma/client';

type CustomDeckExport = {
  name: string;
  white: Array<{ text: string }>;
  black: Array<{ text: string; pick: number }>;
  official: false;
  watermark: string;
  createdBy: string | null;
};

export async function exportCustomDecks(prisma: PrismaClient): Promise<CustomDeckExport[]> {
  const decks = await prisma.deck.findMany({
    where: { type: 'custom' },
    orderBy: { id: 'asc' },
    select: {
      name: true,
      watermark: true,
      createdBy: true,
      whiteCards: { select: { content: true }, orderBy: { id: 'asc' } },
      blackCards: { select: { content: true, pickCount: true }, orderBy: { id: 'asc' } },
    },
  });
  return decks.map((deck) => ({
    name: deck.name,
    white: deck.whiteCards.map((card) => ({ text: card.content })),
    black: deck.blackCards.map((card) => ({ text: card.content, pick: card.pickCount })),
    official: false,
    watermark: deck.watermark,
    createdBy: deck.createdBy,
  }));
}
