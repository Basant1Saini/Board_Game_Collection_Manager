import Game from '../models/Game.js';

export const getGame = async (req, res, next) => {
  try {
    const game = await Game.findOne({ _id: req.params.id, owner: req.userId });
    if (!game) return res.status(404).json({ message: 'Game not found' });
    res.json(game);
  } catch (err) {
    next(err);
  }
};

export const getGames = async (req, res, next) => {
  try {
    const { genre, status, rating } = req.query;
    const filter = { owner: req.userId };
    if (genre) filter.genre = genre;
    if (status) filter.status = status;
    if (rating) filter.rating = { $gte: Number(rating) };
    const games = await Game.find(filter).sort({ createdAt: -1 });
    res.json(games);
  } catch (err) {
    next(err);
  }
};

export const createGame = async (req, res, next) => {
  try {
    const { title, genre, players, playTime, rating, status } = req.body;

    if (!title || !genre || !players || !playTime)
      return res.status(400).json({ message: 'title, genre, players and playTime are required' });
    if (title.trim().length < 1)
      return res.status(400).json({ message: 'Title cannot be empty' });
    if (Number(players) < 1 || Number(players) > 20)
      return res.status(400).json({ message: 'Players must be between 1 and 20' });
    if (Number(playTime) < 1 || Number(playTime) > 1440)
      return res.status(400).json({ message: 'Play time must be between 1 and 1440 minutes' });
    if (rating !== undefined && (Number(rating) < 1 || Number(rating) > 10))
      return res.status(400).json({ message: 'Rating must be between 1 and 10' });

    const game = await Game.create({ title: title.trim(), genre, players, playTime, rating, status, owner: req.userId });
    res.status(201).json(game);
  } catch (err) {
    next(err);
  }
};

export const updateGame = async (req, res, next) => {
  try {
    const game = await Game.findOne({ _id: req.params.id, owner: req.userId });
    if (!game) return res.status(404).json({ message: 'Game not found' });

    const { players, playTime, rating } = req.body;
    if (players !== undefined && (Number(players) < 1 || Number(players) > 20))
      return res.status(400).json({ message: 'Players must be between 1 and 20' });
    if (playTime !== undefined && (Number(playTime) < 1 || Number(playTime) > 1440))
      return res.status(400).json({ message: 'Play time must be between 1 and 1440 minutes' });
    if (rating !== undefined && rating !== null && (Number(rating) < 1 || Number(rating) > 10))
      return res.status(400).json({ message: 'Rating must be between 1 and 10' });

    Object.assign(game, req.body);
    await game.save();
    res.json(game);
  } catch (err) {
    next(err);
  }
};

export const deleteGame = async (req, res, next) => {
  try {
    const game = await Game.findOneAndDelete({ _id: req.params.id, owner: req.userId });
    if (!game) return res.status(404).json({ message: 'Game not found' });
    res.json({ message: 'Game deleted' });
  } catch (err) {
    next(err);
  }
};
