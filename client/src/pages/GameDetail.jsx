import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getGame, deleteGame } from '../services/gameService.js';
import Toast from '../components/Toast.jsx';

const STATUS_COLOR = {
  owned: 'bg-green-100 text-green-700',
  wishlist: 'bg-yellow-100 text-yellow-700',
  played: 'bg-blue-100 text-blue-700',
};

const GameDetail = () => {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getGame(id)
      .then(({ data }) => setGame(data))
      .catch(() => setError('Failed to load game'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Delete this game?')) return;
    setDeleting(true);
    try {
      await deleteGame(id);
      navigate('/');
    } catch {
      setToast({ message: 'Failed to delete game', type: 'error' });
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-lg mx-auto px-4 py-6 animate-pulse space-y-4">
        <div className="h-4 bg-gray-200 rounded w-1/4" />
        <div className="h-8 bg-gray-200 rounded w-3/4" />
        {[...Array(4)].map((_, i) => <div key={i} className="h-4 bg-gray-200 rounded w-1/2" />)}
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-lg mx-auto px-4 py-6">
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded text-sm">
          {error}
        </div>
        <Link to="/" className="mt-4 inline-block text-indigo-600 text-sm underline">← Back</Link>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <Link to="/" className="text-indigo-600 text-sm hover:underline">← Back to collection</Link>

      <div className="mt-4 bg-white border rounded-lg p-6 shadow-sm">
        <div className="flex justify-between items-start gap-2 mb-4">
          <h1 className="text-2xl font-bold text-gray-800">{game.title}</h1>
          <span className={`shrink-0 text-xs px-2 py-1 rounded-full font-medium capitalize ${STATUS_COLOR[game.status]}`}>
            {game.status}
          </span>
        </div>

        <dl className="space-y-3 text-sm text-gray-700">
          <div className="flex justify-between border-b pb-2">
            <dt className="font-medium text-gray-500">Genre</dt>
            <dd>{game.genre}</dd>
          </div>
          <div className="flex justify-between border-b pb-2">
            <dt className="font-medium text-gray-500">Players</dt>
            <dd>{game.players}</dd>
          </div>
          <div className="flex justify-between border-b pb-2">
            <dt className="font-medium text-gray-500">Play Time</dt>
            <dd>{game.playTime} min</dd>
          </div>
          {game.rating && (
            <div className="flex justify-between border-b pb-2">
              <dt className="font-medium text-gray-500">Rating</dt>
              <dd className="text-yellow-500 font-medium">★ {game.rating}/10</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="font-medium text-gray-500">Added</dt>
            <dd>{new Date(game.createdAt).toLocaleDateString()}</dd>
          </div>
        </dl>
      </div>

      <div className="flex gap-3 mt-4">
        <Link to={`/games/${id}/edit`}
          className="flex-1 text-center border border-indigo-600 text-indigo-600 rounded py-2 text-sm hover:bg-indigo-50 transition">
          Edit
        </Link>
        <button onClick={handleDelete} disabled={deleting}
          className="flex-1 bg-red-500 text-white rounded py-2 text-sm hover:bg-red-600 transition disabled:opacity-60">
          {deleting ? 'Deleting…' : 'Delete'}
        </button>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default GameDetail;
