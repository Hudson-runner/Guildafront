import { useEffect, useState } from 'react';
import type { SubmitEvent } from 'react';
import { api } from '../api/api';
import MissionCard from '../components/MissionCard';

interface Mission {
  id: number; // Changed from string to number
  titulo: string;
  descricao: string;
  recompensa: string;
  status: 'PENDENTE' | 'ATIVA' | 'CONCLUIDA' | 'CANCELADA';
}

const Missions = () => {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [newMissionTitle, setNewMissionTitle] = useState('');
  const [newMissionDescription, setNewMissionDescription] = useState('');
  const [newMissionReward, setNewMissionReward] = useState('');

  const [creatingMission, setCreatingMission] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  useEffect(() => {
    fetchMissions();
  }, []);

  const fetchMissions = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get<Mission[]>('/missions');
      setMissions(response.data);
    } catch {
      setError('Falha ao buscar missões.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMission = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setCreatingMission(true);
      setCreateError(null);

      const response = await api.post<Mission>('/missions', {
        titulo: newMissionTitle,
        descricao: newMissionDescription,
        recompensa: newMissionReward,
      });

      setMissions((prev) => [...prev, response.data]);

      setNewMissionTitle('');
      setNewMissionDescription('');
      setNewMissionReward('');
    } catch {
      setCreateError('Erro ao criar missão.');
    } finally {
      setCreatingMission(false);
    }
  };

  if (loading) {
    return <p>Carregando missões...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="missions-page">
      <h1>Missões</h1>

      <form onSubmit={handleCreateMission} className="mission-form">
        <input
          type="text"
          placeholder="Título da missão"
          value={newMissionTitle}
          onChange={(e) => setNewMissionTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Descrição da missão"
          value={newMissionDescription}
          onChange={(e) => setNewMissionDescription(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Recompensa"
          value={newMissionReward}
          onChange={(e) => setNewMissionReward(e.target.value)}
          required
        />

        <button type="submit" disabled={creatingMission}>
          {creatingMission ? 'Criando...' : 'Criar Missão'}
        </button>

        {createError && <p className="error">{createError}</p>}
      </form>

      <div className="missions-list">
        {missions.map((mission) => (
          <MissionCard
            key={mission.id}
            mission={mission}
            assignedMissionStatus={
              mission.status === 'ATIVA'
                ? 'ATIVA'
                : mission.status === 'CONCLUIDA'
                ? 'CONCLUIDA'
                : 'NAO_INICIADA'
            }
          />
        ))}
      </div>
    </div>
  );
};

export default Missions;