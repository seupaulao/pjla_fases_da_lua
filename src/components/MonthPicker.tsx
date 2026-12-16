import { IonItem, IonLabel, IonSelect, IonSelectOption } from '@ionic/react';
import { useTranslation } from 'react-i18next';
import './MonthPicker.css';

interface MonthPickerProps {
  year: number;
  month: number;
  onYearChange: (year: number) => void;
  onMonthChange: (month: number) => void;
}

const currentYear = new Date().getFullYear();

const MonthPicker: React.FC<MonthPickerProps> = ({ year, month, onYearChange, onMonthChange }) => {
  const { t } = useTranslation();

  const years = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);

  return (
    <div className="month-picker">
      <IonItem className="month-picker__item">
        <IonLabel>{t('info.selectMonth')}</IonLabel>
        <IonSelect
          value={month}
          onIonChange={e => onMonthChange(e.detail.value)}
          interface="popover"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <IonSelectOption key={i} value={i}>
              {t(`month.${i}`)}
            </IonSelectOption>
          ))}
        </IonSelect>
      </IonItem>

      <IonItem className="month-picker__item">
        <IonLabel>Ano</IonLabel>
        <IonSelect
          value={year}
          onIonChange={e => onYearChange(e.detail.value)}
          interface="popover"
        >
          {years.map(y => (
            <IonSelectOption key={y} value={y}>
              {y}
            </IonSelectOption>
          ))}
        </IonSelect>
      </IonItem>
    </div>
  );
};

export default MonthPicker;
