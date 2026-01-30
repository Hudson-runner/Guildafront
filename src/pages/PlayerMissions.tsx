import React, { useEffect, useState, type SubmitEvent } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/api.ts';
import MissionCard from '../components/MissionCard.tsx';

// Interface for the detailed mission information
interface MissionDetails {
  id: number; // Assuming missionId is a number from the API response
  titulo: string;
  descricao: string;
  recompensa: string;
  status: 'PENDENTE' | 'ATIVA' | 'CONCLUIDA' | 'CANCELADA';
}

// Interface for a player's assigned mission entry
interface AssignedMission {
  id: number; // This is the ID of the assigned mission entry
  jogadorId: number;
  missaoId: number; // This refers to MissionDetails.id
  progresso: 'NAO_INICIADA' | 'ATIVA' | 'CONCLUIDA' | 'CANCELADA'; // Using progresso as the status
  atribuidaEm: string;
  concluidaEm: string | null;
  missao: MissionDetails; // Nested mission details
}

const PlayerMissions: React.FC = () => {
  const { playerId } = useParams<{ playerId: string }>();
  const [assignedMissions, setAssignedMissions] = useState<AssignedMission[]>([]);
  const [availableMissions, setAvailableMissions] = useState<MissionDetails[]>([]); // Assuming GET /missions returns MissionDetails
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMissionId, setSelectedMissionId] = useState<string>('');
  const [assigningMission, setAssigningMission] = useState<boolean>(false);
  const [assignError, setAssignError] = useState<string | null>(null);

  useEffect(() => {
    fetchAssignedMissions();
    fetchAllMissions();
  }, [playerId]);

  const fetchAssignedMissions = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get<AssignedMission[]>(`/players/${playerId}/missions`);
      setAssignedMissions(response.data);
    } catch (err) {
      setError('Failed to fetch player missions.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllMissions = async () => {
    try {
      const response = await api.get<MissionDetails[]>('/missions'); // API returns MissionDetails for available missions
      setAvailableMissions(response.data);
    } catch (err) {
      console.error('Failed to fetch all missions:', err);
    }
  };

  const handleStartMission = async (assignedMissionId: number) => {
    try {
      await api.patch(`/players/${playerId}/missions/${assignedMissionId}/start`);
      fetchAssignedMissions(); // Refresh missions after starting
    } catch (err) {
      console.error('Failed to start mission:', err);
      // Optionally, show an error message to the user
    }
  };

  const handleCompleteMission = async (assignedMissionId: number) => {
    try {
      await api.patch(`/players/${playerId}/missions/${assignedMissionId}/complete`);
      fetchAssignedMissions(); // Refresh missions after completing
    } catch (err) {
      console.error('Failed to complete mission:', err);
      // Optionally, show an error message to the user
    }
  };

  const handleAssignMission = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedMissionId) return;

    try {
      setAssigningMission(true);
      setAssignError(null);
      await api.post(`/players/${playerId}/missions/${selectedMissionId}/assign`);
      setSelectedMissionId(''); // Clear selection
      fetchAssignedMissions(); // Refresh player's missions
    } catch (err) {
      setAssignError('Failed to assign mission.');
      console.error(err);
    } finally {
      setAssigningMission(false);
    }
  };

  if (loading) return <div>Carregando missões...</div>;
  if (error) return <div>Erro: {error}</div>;

  return (
    <div>
      <h1>Missões para Jogador {playerId}</h1>

      <form onSubmit={handleAssignMission}>
        <select
          value={selectedMissionId}
          onChange={(e) => setSelectedMissionId(e.target.value)}
          disabled={assigningMission}
        >
          <option value="">Selecione uma missão para atribuir</option>
          {availableMissions.map((mission) => (
            <option key={mission.id} value={mission.id}>
              {mission.titulo}
            </option>
          ))}
        </select>
        <button type="submit" disabled={assigningMission || !selectedMissionId}>
          {assigningMission ? 'Atribuindo...' : 'Atribuir Missão'}
        </button>
        {assignError && <p style={{ color: 'red' }}>{assignError}</p>}
      </form>

      <div className="mission-list">
        {assignedMissions.map((assignedMission) => (
          <MissionCard
            key={assignedMission.id} // Key is the assigned mission ID
            mission={assignedMission.missao} // Pass the nested mission details
            assignedMissionStatus={assignedMission.progresso} // Pass the assigned mission status
            onStart={() => handleStartMission(assignedMission.id)}
            onComplete={() => handleCompleteMission(assignedMission.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default PlayerMissions;
