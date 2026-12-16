import { useState, useEffect, useMemo, useCallback } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonAccordion, IonAccordionGroup } from '@ionic/react';
import { useTranslation } from 'react-i18next';
import PhaseCard from '../components/PhaseCard';
import MonthPicker from '../components/MonthPicker';
import LocationPicker from '../components/LocationPicker';
import { getMonthPhases } from '../services/MoonService';
import { getCurrentPosition } from '../services/LocationService';
import type { Location } from '../types/moon.types';
import './MonthlyGrid.css';

const today = new Date();

const MonthlyGrid: React.FC = () => {
  const { t } = useTranslation();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  const initLocation = useCallback(async () => {
    const loc = await getCurrentPosition();
    setCurrentLocation(loc);
    setSelectedLocation(prev => prev || loc);
  }, []);

  useEffect(() => {
    initLocation();
  }, [initLocation]);

  const phases = useMemo(() => {
    return getMonthPhases(year, month);
  }, [year, month]);

  const todayDay = today.getFullYear() === year && today.getMonth() === month ? today.getDate() : -1;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{t('tab.monthly')}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <div className="monthly-grid">
          <MonthPicker
            year={year}
            month={month}
            onYearChange={setYear}
            onMonthChange={setMonth}
          />

          <IonAccordionGroup className="monthly-grid__location-accordion">
            <IonAccordion value="location">
              <IonHeader slot="header">
                <div className="monthly-grid__location-header">
                  {selectedLocation?.nome || t('info.selectLocation')}
                </div>
              </IonHeader>
              <div slot="content">
                {currentLocation && (
                  <LocationPicker
                    currentLocation={currentLocation}
                    selectedLocation={selectedLocation || currentLocation}
                    onSelect={setSelectedLocation}
                  />
                )}
              </div>
            </IonAccordion>
          </IonAccordionGroup>

          <div className="monthly-grid__header-row">
            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(d => (
              <div key={d} className="monthly-grid__weekday">{d}</div>
            ))}
          </div>

          <div className="monthly-grid__grid">
            {(() => {
              const firstDay = new Date(year, month, 1).getDay();
              const blanks = Array.from({ length: firstDay }, (_, i) => (
                <div key={`blank-${i}`} className="monthly-grid__blank" />
              ));

              const cards = phases.map(dp => (
                <PhaseCard
                  key={dp.day}
                  day={dp.day}
                  phase={dp.phase}
                  isToday={dp.day === todayDay}
                  compact
                />
              ));

              return [...blanks, ...cards];
            })()}
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default MonthlyGrid;
