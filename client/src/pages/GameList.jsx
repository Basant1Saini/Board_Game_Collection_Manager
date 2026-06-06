import { useState } from 'react';
import { Link } from 'react-router-dom';
import useGames from '../hooks/useGames.js';
import SearchFilter from '../components/SearchFilter.jsx';
import Toast from '../components/Toast.jsx';
import { deleteGame } from '../services/gameService.js';

const STATUS_COLOR = {
  owned: 'bg-green-100 text-green-700',
  wishlist: 'bg-yellow-100 text-yellow-700',
  played: 'bg-blue-100 text-blue-700',
};

const GameList = () => {
  const [filters, setFilters] = useState({});
  const [toast, setToast] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const { games, loading, error, refetch } = useGames(filters);

  const handleDelete = async (id) => {
    if (!confirm('Delete this game?')) return;
    setDeletingId(id);
    try {
      await deleteGame(id);
      await refetch();
      setToast({ message: 'Game deleted', type: 'success' });
    } catch {
      setToast({ message: 'Failed to delete game', type: 'error' });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">My Collection</h1>
        <Link to="/games/new"
          className="bg-indigo-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-indigo-700 transition">
          + Add Game
        </Link>
      </div>

      <SearchFilter filters={filters} onChange={setFilters} />

      {loading && (
        <div className="grid gap-4 sm:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="border rounded-lg p-4 animate-pulse space-y-3">
              <div className="h-4 bg-gray-200 rounded w-3/4" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded text-sm">
          {error}
        </div>
      )}

      {!loading && !error && games.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">🎲</p>
          <p className="text-lg font-medium">No games found</p>
          <p className="text-sm mt-1">
            <Link to="/games/new" className="text-indigo-600 underline">Add your first game</Link>
          </p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {games.map((game) => (
          <div key={game._id} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition bg-white">
            <div className="flex justify-between items-start gap-2">
              <Link to={`/games/${game._id}`}
                className="font-semibold text-lg text-indigo-700 hover:underline leading-tight">
                {game.title}
              </Link>
              <span className={`shrink-0 text-xs px-2 py-0.5 rounded-full font-medium capitalize ${STATUS_COLOR[game.status]}`}>
                {game.status}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              {game.genre} · {game.players} players · {game.playTime} min
            </p>
            {game.rating && (
              <p className="text-sm text-yellow-500 mt-1">★ {game.rating}/10</p>
            )}
            <div className="flex gap-3 mt-3 pt-3 border-t">
              <Link to={`/games/${game._id}/edit`}
                className="text-sm text-indigo-600 hover:underline">Edit</Link>
              <button
                onClick={() => handleDelete(game._id)}
                disabled={deletingId === game._id}
                className="text-sm text-red-500 hover:underline disabled:opacity-50">
                {deletingId === game._id ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default GameList;
