import { useState, useMemo } from 'react';
import { IonSearchbar, IonList, IonItem, IonLabel, IonRadio, IonRadioGroup, IonNote } from '@ionic/react';
import { useTranslation } from 'react-i18next';
import type { Location } from '../types/moon.types';
import { locais } from '../data/locations';
import './LocationPicker.css';

interface LocationPickerProps {
  currentLocation: Location;
  selectedLocation: Location;
  onSelect: (location: Location) => void;
}

const LocationPicker: React.FC<LocationPickerProps> = ({ currentLocation, selectedLocation, onSelect }) => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search.trim()) return locais.slice(0, 20);
    const q = search.toLowerCase();
    return locais.filter(l => l.nome.toLowerCase().includes(q)).slice(0, 20);
  }, [search]);

  const isCurrentSelected = selectedLocation.nome === 'Localização Atual';

  return (
    <div className="location-picker">
      <IonSearchbar
        value={search}
        onIonInput={e => setSearch(e.detail.value || '')}
        placeholder={t('info.searchLocation')}
        className="location-picker__search"
      />

      <IonRadioGroup
        value={isCurrentSelected ? 'current' : selectedLocation.nome}
        onIonChange={e => {
          if (e.detail.value === 'current') {
            onSelect(currentLocation);
          } else {
            const loc = locais.find(l => l.nome === e.detail.value);
            if (loc) onSelect(loc);
          }
        }}
      >
        <IonList className="location-picker__list">
          <IonItem>
            <IonLabel>{t('info.currentLocation')}</IonLabel>
            <IonNote slot="end">
              {currentLocation.lat.toFixed(2)}, {currentLocation.lng.toFixed(2)}
            </IonNote>
            <IonRadio value="current" slot="start" />
          </IonItem>

          {filtered.map(loc => (
            <IonItem key={loc.nome}>
              <IonLabel>{loc.nome}</IonLabel>
              <IonNote slot="end">
                {loc.lat.toFixed(2)}, {loc.lng.toFixed(2)}
              </IonNote>
              <IonRadio value={loc.nome} slot="start" />
            </IonItem>
          ))}
        </IonList>
      </IonRadioGroup>
    </div>
  );
};

export default LocationPicker;
