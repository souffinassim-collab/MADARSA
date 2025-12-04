import { IonApp, IonContent, IonTabs, IonTabBar, IonTabButton, IonRouterOutlet, setupIonicReact, IonMenu, IonHeader, IonToolbar, IonTitle, IonList, IonItem, IonSplitPane, IonSelect, IonSelectOption, IonToggle } from '@ionic/react';
import { IonIcon, IonLabel } from '@ionic/react';
import { peopleOutline, personOutline, cashOutline, calendarOutline, bookOutline, moonOutline, sunnyOutline } from 'ionicons/icons';
import { Switch, Route, Redirect } from 'react-router-dom';
import { IonReactRouter } from '@ionic/react-router';
import { useTranslation } from 'react-i18next';
import { ThemeProvider, useTheme } from './ThemeContext';
import Students from './Students';
import Teachers from './Teachers';
import Payments from './Payments';
import Attendance from './Attendance';
import Quran from './Quran';
import Home from './Home';
import './theme.css';

setupIonicReact();

function AppContent() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  
  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <IonApp>
      <IonReactRouter>
        <IonSplitPane when="lg" contentId="main">
          <IonMenu contentId="main">
            <IonHeader>
              <IonToolbar>
                <IonTitle>{t('appName')}</IonTitle>
              </IonToolbar>
            </IonHeader>
            <IonContent>
              <IonList>
                <IonItem>
                  <IonLabel>{t('language')}</IonLabel>
                  <IonSelect value={i18n.language} onIonChange={(e) => changeLanguage(e.detail.value)}>
                    <IonSelectOption value="fr">{t('french')}</IonSelectOption>
                    <IonSelectOption value="ar">{t('arabic')}</IonSelectOption>
                  </IonSelect>
                </IonItem>
                <IonItem>
                  <IonIcon icon={theme === 'dark' ? moonOutline : sunnyOutline} slot="start" />
                  <IonLabel>{t('theme')}</IonLabel>
                  <IonToggle checked={theme === 'dark'} onIonChange={toggleTheme} />
                </IonItem>
                <IonItem button routerLink="/">{t('home')}</IonItem>
                <IonItem button routerLink="/students">{t('students')}</IonItem>
                <IonItem button routerLink="/teachers">{t('teachers')}</IonItem>
                <IonItem button routerLink="/payments">{t('payments')}</IonItem>
                <IonItem button routerLink="/attendance">{t('attendance')}</IonItem>
                <IonItem button routerLink="/quran">{t('quran')}</IonItem>
              </IonList>
            </IonContent>
          </IonMenu>
          <IonContent id="main">
            <IonTabs>
              <IonRouterOutlet>
                <Switch>
                  <Route exact path="/" component={Home} />
                  <Route exact path="/students" component={Students} />
                  <Route exact path="/teachers" component={Teachers} />
                  <Route exact path="/payments" component={Payments} />
                  <Route exact path="/attendance" component={Attendance} />
                  <Route exact path="/quran" component={Quran} />
                  <Redirect to="/" />
                </Switch>
              </IonRouterOutlet>
              <IonTabBar slot="bottom">
                <IonTabButton tab="students" href="/students">
                  <IonIcon icon={peopleOutline} />
                  <IonLabel>{t('students')}</IonLabel>
                </IonTabButton>
                <IonTabButton tab="teachers" href="/teachers">
                  <IonIcon icon={personOutline} />
                  <IonLabel>{t('teachers')}</IonLabel>
                </IonTabButton>
                <IonTabButton tab="payments" href="/payments">
                  <IonIcon icon={cashOutline} />
                  <IonLabel>{t('payments')}</IonLabel>
                </IonTabButton>
                <IonTabButton tab="attendance" href="/attendance">
                  <IonIcon icon={calendarOutline} />
                  <IonLabel>{t('attendance')}</IonLabel>
                </IonTabButton>
                <IonTabButton tab="quran" href="/quran">
                  <IonIcon icon={bookOutline} />
                  <IonLabel>{t('quran')}</IonLabel>
                </IonTabButton>
              </IonTabBar>
            </IonTabs>
          </IonContent>
        </IonSplitPane>
      </IonReactRouter>
    </IonApp>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
