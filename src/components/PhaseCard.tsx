import { useTranslation } from 'react-i18next';
import MoonIcon from './MoonIcon';
import type { MoonPhaseData } from '../types/moon.types';
import './PhaseCard.css';

interface PhaseCardProps {
  day: number;
  phase: MoonPhaseData;
  isToday?: boolean;
  compact?: boolean;
}

const PhaseCard: React.FC<PhaseCardProps> = ({ day, phase, isToday, compact }) => {
  const { t } = useTranslation();

  return (
    <div className={`phase-card ${isToday ? 'phase-card--today' : ''} ${compact ? 'phase-card--compact' : ''}`}>
      <div className="phase-card__day">{day}</div>
      <MoonIcon phase={phase.phase} fraction={phase.fraction} size={compact ? 32 : 48} />
      <div className="phase-card__name">
        {compact ? t(`phaseShort.${phase.phaseName}`) : t(`phase.${phase.phaseName}`)}
      </div>
      {!compact && (
        <div className="phase-card__illum">
          {t('info.illumination', { percent: (phase.fraction * 100).toFixed(0) })}
        </div>
      )}
    </div>
  );
};

export default PhaseCard;
