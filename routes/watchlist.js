import express from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { authorizeModification } from '../middleware/authorize.js';
import {
  getWatchlist,
  addMovie,
  updateMovie,
  deleteMovie
} from '../utils/db.js'; // Adatta i nomi ai metodi esportati da ./utils/db.js

const router = express.Router();

// Protegge tutte le rotte della watchlist con l'autenticazione
router.use(authenticate);

// GET /api/watchlist/:userId (accessibile a qualsiasi utente autenticato)
router.get('/:userId', async (req, res) => {
  const watchlist = await getWatchlist(req.params.userId);
  return res.status(200).json(watchlist);
});

// POST /api/watchlist/:userId/movies
router.post('/:userId/movies', authorizeModification, async (req, res) => {
  const newMovie = await addMovie(req.params.userId, req.body);
  return res.status(201).json(newMovie);
});

// PUT /api/watchlist/:userId/movies/:movieId
router.put('/:userId/movies/:movieId', authorizeModification, async (req, res) => {
  const updatedMovie = await updateMovie(
    req.params.userId,
    req.params.movieId,
    req.body
  );
  return res.status(200).json(updatedMovie);
});

// DELETE /api/watchlist/:userId/movies/:movieId
router.delete('/:userId/movies/:movieId', authorizeModification, async (req, res) => {
  const result = await deleteMovie(req.params.userId, req.params.movieId);
  return res.status(200).json(result);
});

export default router;