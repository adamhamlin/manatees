import { z } from 'zod';

export {
  gameCancelledReasonSchema,
  gameRoundSkippedReasonSchema,
  gameplayStateSchema,
  playerCurrentGameplayInfoSchema,
  playerLeftGameReasonSchema,
  playersAndScoresSchema,
} from '@manatees/shared/types';

export const gameAdminActionSchema = z.enum([
  'start',
  'updateConfig',
  'skipToNextRound',
  'cancel',
  'delete',
  'removePlayer',
  'addNonHumanPlayer',
  'approvePlayerJoin',
  'rejectPlayerJoin',
  'changePlayerScore',
  'autoPlayPlayer',
]);
