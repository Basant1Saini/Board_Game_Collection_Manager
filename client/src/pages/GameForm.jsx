import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getGame, createGame, updateGame } from '../services/gameService.js';

const EMPTY = { title: '', genre: '', players: '', playTime: '', rating: '', status: 'owned' };
const GENRES = ['Strategy', 'Party', 'Cooperative', 'Deck-building', 'RPG', 'Abstract'];

const validate = ({ title, genre, players, playTime, rating }) => {
  if (!title.trim()) return 'Title is required';
  if (!genre) return 'Genre is required';
  if (!players || Number(players) < 1 || Number(players) > 20)
    return 'Players must be between 1 and 20';
  if (!playTime || Number(playTime) < 1 || Number(playTime) > 1440)
    return 'Play time must be between 1 and 1440 minutes';
  if (rating !== '' && (Number(rating) < 1 || Number(rating) > 10))
    return 'Rating must be between 1 and 10';
  return null;
};

const GameForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isEdit) return;
    getGame(id)
      .then(({ data }) =>
        setForm({
          title: data.title,
          genre: data.genre,
          players: data.players,
          playTime: data.playTime,
          rating: data.rating ?? '',
          status: data.status,
        })
      )
      .catch(() => setError('Failed to load game'))
      .finally(() => setFetching(false));
  }, [id, isEdit]);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const validationError = validate(form);
    if (validationError) return setError(validationError);
    setError('');
    setLoading(true);
    try {
      const payload = {
        ...form,
        title: form.title.trim(),
        players: Number(form.players),
        playTime: Number(form.playTime),
        rating: form.rating !== '' ? Number(form.rating) : undefined,
      };
      isEdit ? await updateGame(id, payload) : await createGame(payload);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save game');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="max-w-lg mx-auto p-6 space-y-4 animate-pulse">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-10 bg-gray-200 rounded" />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6">{isEdit ? 'Edit Game' : 'Add Game'}</h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded text-sm mb-4">
          {error}
        </div>
      )}

      <form onSubmit={submit} className="space-y-4" noValidate>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input name="title" placeholder="e.g. Catan" value={form.title} onChange={handle}
            required className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Genre</label>
          <select name="genre" value={form.genre} onChange={handle} required
            className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400">
            <option value="">Select genre</option>
            {GENRES.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Players</label>
            <input name="players" type="number" min="1" max="20" placeholder="1–20"
              value={form.players} onChange={handle} required
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Play Time (min)</label>
            <input name="playTime" type="number" min="1" max="1440" placeholder="e.g. 60"
              value={form.playTime} onChange={handle} required
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rating (optional)</label>
            <input name="rating" type="number" min="1" max="10" step="0.1" placeholder="1–10"
              value={form.rating} onChange={handle}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select name="status" value={form.status} onChange={handle}
              className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400">
              <option value="owned">Owned</option>
              <option value="wishlist">Wishlist</option>
              <option value="played">Played</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={() => navigate('/')}
            className="flex-1 border rounded py-2 text-sm hover:bg-gray-50 transition">
            Cancel
          </button>
          <button disabled={loading}
            className="flex-1 bg-indigo-600 text-white rounded py-2 text-sm font-medium hover:bg-indigo-700 transition disabled:opacity-60">
            {loading ? 'Saving…' : isEdit ? 'Update Game' : 'Add Game'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default GameForm;
