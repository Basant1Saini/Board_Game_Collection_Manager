import { Router } from 'express';
import protect from '../middleware/auth.js';
import { getGames, getGame, createGame, updateGame, deleteGame } from '../controllers/gameController.js';

const router = Router();

router.use(protect);

router.route('/').get(getGames).post(createGame);
router.route('/:id').get(getGame).put(updateGame).delete(deleteGame);

export default router;
