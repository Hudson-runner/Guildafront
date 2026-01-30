import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface Player {
  id: string;
  nome: string;
  classe: string;
  nivel: string;
}

interface PlayerCardProps {
  player: Player;
  onDelete: (id: string) => void;
  onEdit: (id: string, updatedPlayer: Omit<Player, 'id'>) => void;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedPlayer, setEditedPlayer] = useState({
    nome: player.nome,
    classe: player.classe,
    nivel: player.nivel,
  });

  const handleSave = () => {
    onEdit(player.id, editedPlayer);
    setIsEditing(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditedPlayer((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className={`player-card ${isEditing ? 'editing' : ''}`}>
      {isEditing ? (
        <div className="player-edit-form">
          <input
            type="text"
            name="nome"
            value={editedPlayer.nome}
            onChange={handleChange}
            placeholder="Nome"
          />
          <input
            type="text"
            name="classe"
            value={editedPlayer.classe}
            onChange={handleChange}
            placeholder="Classe"
          />
          <input
            type="number"
            name="nivel"
            value={editedPlayer.nivel}
            onChange={handleChange}
            placeholder="Nível"
          />
          <div className="player-actions">
            <button className="save-button" onClick={handleSave}>Salvar</button>
            <button className="cancel-button" onClick={() => setIsEditing(false)}>Cancelar</button>
          </div>
        </div>
      ) : (
        <>
          <Link to={`/player/${player.id}/missions`} className="player-card-link">
            <h3>{player.nome}</h3>
            <p>Classe: {player.classe}</p>
            <p>Nível: {player.nivel}</p>
          </Link>
          <div className="player-actions">
            <button className="edit-button" onClick={() => setIsEditing(true)}>✏️ Editar</button>
            <button className="delete-button" onClick={() => onDelete(player.id)}>🗑️ Deletar</button>
          </div>
        </>
      )}
    </div>
  );
};

export default PlayerCard;
