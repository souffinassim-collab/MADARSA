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
      <div className="islamic-bg"></div>
      <IonReactRouter>
        <IonSplitPane when="lg" contentId="main">
          <IonMenu contentId="main" type="overlay">
            <IonHeader className="ion-no-border">
              <IonToolbar>
                <div className="p-4 text-center">
                  <h1 className="text-2xl font-bold text-primary m-0" style={{ fontFamily: 'Amiri, serif' }}>
                    {t('appName')}
                  </h1>
                  <div className="text-xs text-medium opacity-70">Système de Gestion Scolaire</div>
                </div>
              </IonToolbar>
            </IonHeader>
            <IonContent>
              <IonList lines="none" className="p-2">
                <IonItem button routerLink="/" routerDirection="root" detail={false} className="mb-2 rounded-lg">
                  <IonIcon slot="start" icon={bookOutline} className="text-primary" />
                  <IonLabel>{t('home')}</IonLabel>
                </IonItem>
                <IonItem button routerLink="/students" routerDirection="root" detail={false} className="mb-2 rounded-lg">
                  <IonIcon slot="start" icon={peopleOutline} className="text-primary" />
                  <IonLabel>{t('students')}</IonLabel>
                </IonItem>
                <IonItem button routerLink="/teachers" routerDirection="root" detail={false} className="mb-2 rounded-lg">
                  <IonIcon slot="start" icon={personOutline} className="text-primary" />
                  <IonLabel>{t('teachers')}</IonLabel>
                </IonItem>
                <IonItem button routerLink="/payments" routerDirection="root" detail={false} className="mb-2 rounded-lg">
                  <IonIcon slot="start" icon={cashOutline} className="text-primary" />
                  <IonLabel>{t('payments')}</IonLabel>
                </IonItem>
                <IonItem button routerLink="/attendance" routerDirection="root" detail={false} className="mb-2 rounded-lg">
                  <IonIcon slot="start" icon={calendarOutline} className="text-primary" />
                  <IonLabel>{t('attendance')}</IonLabel>
                </IonItem>
                <IonItem button routerLink="/quran" routerDirection="root" detail={false} className="mb-2 rounded-lg">
                  <IonIcon slot="start" icon={bookOutline} className="text-primary" />
                  <IonLabel>{t('quran')}</IonLabel>
                </IonItem>
              </IonList>

              <div className="p-4 mt-4 border-t border-gray-200 dark:border-gray-700">
                <IonItem lines="none" className="mb-2">
                  <IonIcon icon={theme === 'dark' ? moonOutline : sunnyOutline} slot="start" className="text-secondary" />
                  <IonLabel>{t('theme')}</IonLabel>
                  <IonToggle checked={theme === 'dark'} onIonChange={toggleTheme} slot="end" />
                </IonItem>
                
                <IonItem lines="none">
                  <IonLabel>{t('language')}</IonLabel>
                  <IonSelect value={i18n.language} onIonChange={(e) => changeLanguage(e.detail.value)} interface="popover">
                    <IonSelectOption value="fr">Français</IonSelectOption>
                    <IonSelectOption value="ar">العربية</IonSelectOption>
                  </IonSelect>
                </IonItem>
              </div>
            </IonContent>
          </IonMenu>
          <IonContent id="main" className="ion-padding">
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
              <IonTabBar slot="bottom" className="border-t border-gray-200 dark:border-gray-800">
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
