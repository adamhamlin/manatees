export const configuration = {
  game: {
    global: { maxGames: 10 },
    players: { minHumanPlayers: 3, maxPlayers: 12 },
    hand: { size: { min: 4, max: 20, default: 10 } },
    deck: { minWhiteCardsPerPlayer: 32, minBlackCardsPerPlayer: 12 },
    winningScore: { min: 1, max: 30, default: 7 },
  },
};
