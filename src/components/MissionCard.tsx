import React from 'react';

interface MissionDetails {
  id: number;
  titulo: string;
  descricao: string;
  recompensa: string;
  status: 'PENDENTE' | 'ATIVA' | 'CONCLUIDA' | 'CANCELADA';
}

interface MissionCardProps {
  mission: MissionDetails; 
  assignedMissionStatus: 'NAO_INICIADA' | 'ATIVA' | 'CONCLUIDA' | 'CANCELADA'; 
  onStart?: () => void;
  onComplete?: () => void;
}

const MissionCard: React.FC<MissionCardProps> = ({ mission, assignedMissionStatus, onStart, onComplete }) => {
  return (
    <div className="mission-card">
      <h3>{mission.titulo}</h3>
      <p>Descrição: {mission.descricao}</p>
      <p>Recompensa: {mission.recompensa}</p>
      <p>Status da Atribuição: {assignedMissionStatus}</p>
      <div className="mission-actions">
        {assignedMissionStatus === 'NAO_INICIADA' && onStart && (
          <button className="start-button" onClick={onStart}>▶️ Iniciar</button>
        )}
        {assignedMissionStatus === 'ATIVA' && onComplete && (
          <button className="complete-button" onClick={onComplete}>✅ Completar</button>
        )}
      </div>
    </div>
  );
};

export default MissionCard;
