import { IonApp, IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Redirect, Route } from 'react-router-dom';
import { moon, calendar } from 'ionicons/icons';
import { useTranslation } from 'react-i18next';
import { AdsProvider } from './contexts/AdsContext';
import FinancialHelpModal from './components/FinancialHelpModal';
import CurrentPhase from './pages/CurrentPhase';
import MonthlyGrid from './pages/MonthlyGrid';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import '@ionic/react/css/palettes/dark.system.css';

import './theme/variables.css';

import './i18n';

setupIonicReact();

const App: React.FC = () => {
  const { t } = useTranslation();
  return (
  <AdsProvider>
    <IonApp>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route exact path="/current">
              <CurrentPhase />
            </Route>
            <Route exact path="/monthly">
              <MonthlyGrid />
            </Route>
            <Route exact path="/">
              <Redirect to="/current" />
            </Route>
          </IonRouterOutlet>

          <IonTabBar slot="bottom">
            <IonTabButton tab="current" href="/current">
              <IonIcon icon={moon} />
              <IonLabel>{t('tab.current')}</IonLabel>
            </IonTabButton>
            <IonTabButton tab="monthly" href="/monthly">
              <IonIcon icon={calendar} />
              <IonLabel>{t('tab.monthly')}</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
      <FinancialHelpModal />
    </IonApp>
  </AdsProvider>
  );
};

export default App;
