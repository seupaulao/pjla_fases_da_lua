import { IonModal, IonButton, IonToast } from '@ionic/react';
import { useState } from 'react';
import { useAdsContext } from '../contexts/AdsContext';
import { admobService } from '../services/AdMobService';
import './FinancialHelpModal.css';

const FinancialHelpModal: React.FC = () => {
  const { modalVisible, hideModal, blockAdsForDuration } = useAdsContext();
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleWatch = async () => {
    try {
      await admobService.showRewardVideo(() => {
        setToastMessage('Você ganhou 120 minutos sem ADS');
        setShowToast(true);
        blockAdsForDuration(120 * 60 * 1000);
      });
    } catch (error) {
      console.error('Erro ao exibir vídeo de recompensa:', error);
    }
  };

  return (
    <>
      <IonModal isOpen={modalVisible} backdropDismiss={false} className="financial-help-modal">
        <div className="financial-help-content">
          <p className="financial-help-message">
            Veja o video e ganhe 120 minutos sem Ads
          </p>
          <div className="financial-help-buttons">
            <IonButton
              className="btn-watch"
              onClick={handleWatch}
            >
              Ver
            </IonButton>
            <IonButton
              className="btn-close"
              onClick={hideModal}
            >
              Fechar
            </IonButton>
          </div>
        </div>
      </IonModal>
      <IonToast
        isOpen={showToast}
        message={toastMessage}
        duration={4000}
        position="bottom"
        onDidDismiss={() => setShowToast(false)}
      />
    </>
  );
};

export default FinancialHelpModal;
