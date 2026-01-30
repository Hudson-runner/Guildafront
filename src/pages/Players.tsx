import React, { useEffect, useState } from 'react';
import { api } from '../api/api.ts';
import PlayerCard from '../components/PlayerCard.tsx';

interface Player {
  id: string;
  nome: string;
  classe: string;
  nivel: string;
}

const Players: React.FC = () => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [newPlayerName, setNewPlayerName] = useState<string>('');
  const [newPlayerClass, setNewPlayerClass] = useState<string>('');
  const [newPlayerLevel, setNewPlayerLevel] = useState<string>('');
  const [creatingPlayer, setCreatingPlayer] = useState<boolean>(false);
  const [createError, setCreateError] = useState<string | null>(null);

  useEffect(() => {
    fetchPlayers();
  }, []);

  const fetchPlayers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get<Player[]>('/players');
      setPlayers(response.data);
    } catch (err) {
      setError('Failed to fetch players.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePlayer = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newPlayerName.trim() || !newPlayerClass.trim() || !newPlayerLevel.trim()) {
      setCreateError('All fields (name, class, level) are required.');
      return;
    }

    try {
      setCreatingPlayer(true);
      setCreateError(null);
      const response = await api.post<Player>('/players', {
        nome: newPlayerName,
        classe: newPlayerClass,
        nivel: newPlayerLevel,
      });
      setPlayers((prevPlayers) => [...prevPlayers, response.data]);
      setNewPlayerName('');
      setNewPlayerClass('');
      setNewPlayerLevel('');
    } catch (err) {
      setCreateError('Failed to create player.');
      console.error(err);
    } finally {
      setCreatingPlayer(false);
    }
  };

  const handleDeletePlayer = async (id: string) => {
    try {
      await api.delete(`/players/${id}`);
      setPlayers((prevPlayers) => prevPlayers.filter((player) => player.id !== id));
    } catch (err) {
      console.error('Failed to delete player:', err);
      // Optionally, show an error message to the user
    }
  };

  const handleEditPlayer = async (id: string, updatedPlayer: Omit<Player, 'id'>) => {
    try {
      const response = await api.put<Player>(`/players/${id}`, updatedPlayer);
      setPlayers((prevPlayers) =>
        prevPlayers.map((player) => (player.id === id ? response.data : player))
      );
    } catch (err) {
      console.error('Failed to update player:', err);
      // Optionally, show an error message to the user
    }
  };

  if (loading) return <div>Loading players...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Players</h1>

      <form onSubmit={handleCreatePlayer}>
        <input
          type="text"
          placeholder="Nome do Jogador"
          value={newPlayerName}
          onChange={(e) => setNewPlayerName(e.target.value)}
          disabled={creatingPlayer}
        />
        <input
          type="text"
          placeholder="Classe do Jogador"
          value={newPlayerClass}
          onChange={(e) => setNewPlayerClass(e.target.value)}
          disabled={creatingPlayer}
        />
        <input
          type="number"
          placeholder="Nível do Jogador"
          value={newPlayerLevel}
          onChange={(e) => setNewPlayerLevel(e.target.value)}
          disabled={creatingPlayer}
        />
        <button type="submit" disabled={creatingPlayer}>
          {creatingPlayer ? 'Creating...' : '➕ Create Player'}
        </button>
        {createError && <p style={{ color: 'red' }}>{createError}</p>}
      </form>

      <div className="player-list">
        {players.map((player) => (
          <PlayerCard
            key={player.id}
            player={player}
            onDelete={handleDeletePlayer}
            onEdit={handleEditPlayer}
          />
        ))}
      </div>
    </div>
  );
};

export default Players;
