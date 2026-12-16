import { useState, useEffect, useCallback } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonRefresher, IonRefresherContent } from '@ionic/react';
import { useTranslation } from 'react-i18next';
import MoonIcon from '../components/MoonIcon';
import { getMoonPhase, getMoonTimesForDate, formatMoonTime } from '../services/MoonService';
import { getCurrentPosition } from '../services/LocationService';
import type { MoonPhaseData, MoonTimes, Location } from '../types/moon.types';
import './CurrentPhase.css';

const CurrentPhase: React.FC = () => {
  const { t } = useTranslation();
  const [moonData, setMoonData] = useState<MoonPhaseData | null>(null);
  const [moonTimes, setMoonTimes] = useState<MoonTimes>({ rise: null, set: null });
  const [location, setLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const loc = await getCurrentPosition();
      setLocation(loc);

      const now = new Date();
      setMoonData(getMoonPhase(now));
      setMoonTimes(getMoonTimesForDate(now, loc.lat, loc.lng));
    } catch {
      setError(t('info.locationError'));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleRefresh = useCallback(async (e: CustomEvent) => {
    await loadData();
    e.detail.complete();
  }, [loadData]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Fases da Lua</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent />
        </IonRefresher>

        <div className="current-phase">
          {loading && (
            <div className="current-phase__loading">
              <p>{t('info.loadingLocation')}</p>
            </div>
          )}

          {error && (
            <div className="current-phase__error">
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && moonData && (
            <>
              <div className="current-phase__icon">
                <MoonIcon
                  phase={moonData.phase}
                  fraction={moonData.fraction}
                  size={160}
                />
              </div>

              <h2 className="current-phase__name">
                {t(`phase.${moonData.phaseName}`)}
              </h2>

              <p className="current-phase__illum">
                {t('info.illumination', { percent: (moonData.fraction * 100).toFixed(1) })}
              </p>

              {location && (
                <p className="current-phase__location">
                  📍 {location.nome}
                  {location.lat && location.lng && (
                    <span className="current-phase__coords">
                      ({location.lat.toFixed(4)}, {location.lng.toFixed(4)})
                    </span>
                  )}
                </p>
              )}

              <div className="current-phase__times">
                <div className="current-phase__time-card">
                  <span className="current-phase__time-label">{t('info.moonrise')}</span>
                  <span className="current-phase__time-value">{formatMoonTime(moonTimes.rise)}</span>
                </div>
                <div className="current-phase__time-card">
                  <span className="current-phase__time-label">{t('info.moonset')}</span>
                  <span className="current-phase__time-value">{formatMoonTime(moonTimes.set)}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default CurrentPhase;
