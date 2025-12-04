import { IonPage, IonHeader, IonTitle, IonToolbar, IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon } from '@ionic/react';
import { useTranslation } from 'react-i18next';
import { peopleOutline, personOutline, cashOutline, calendarOutline, bookOutline } from 'ionicons/icons';

export default function Home() {
  const { t } = useTranslation();

  const items = [
    { 
      title: t('students', { defaultValue: 'Étudiants' }), 
      path: '/students',
      icon: peopleOutline,
      color: '#3880ff',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    { 
      title: t('teachers', { defaultValue: 'Professeurs' }), 
      path: '/teachers',
      icon: personOutline,
      color: '#2dd36f',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    { 
      title: t('payments', { defaultValue: 'Paiements' }), 
      path: '/payments',
      icon: cashOutline,
      color: '#ffc409',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    { 
      title: t('attendance', { defaultValue: 'Présences' }), 
      path: '/attendance',
      icon: calendarOutline,
      color: '#eb445a',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    { 
      title: t('quran', { defaultValue: 'Avancement Coran' }), 
      path: '/quran',
      icon: bookOutline,
      color: '#92949c',
      gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    },
  ];

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>{t('appName', { defaultValue: 'MADARSA' })}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding" style={{ '--background': '#f5f5f5' }}>
        <div style={{ 
          textAlign: 'center', 
          padding: '20px 0',
          marginBottom: '20px'
        }}>
          <h1 style={{ 
            fontSize: '2rem', 
            fontWeight: 'bold',
            color: '#333',
            margin: '10px 0'
          }}>
            {t('appName', { defaultValue: 'MADARSA' })}
          </h1>
          <p style={{ 
            color: '#666',
            fontSize: '1.1rem',
            margin: '10px 0'
          }}>
            {t('home', { defaultValue: 'Gestion de l\'école coranique' })}
          </p>
        </div>
        
        <IonGrid>
          <IonRow>
            {items.map((it) => (
              <IonCol size="12" sizeMd="6" sizeLg="4" key={it.path}>
                <IonCard 
                  button 
                  routerLink={it.path}
                  style={{
                    margin: '10px 0',
                    borderRadius: '16px',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    overflow: 'hidden',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)';
                  }}
                >
                  <div style={{
                    background: it.gradient,
                    padding: '30px 20px',
                    textAlign: 'center',
                    color: 'white'
                  }}>
                    <IonIcon 
                      icon={it.icon} 
                      style={{ 
                        fontSize: '48px',
                        marginBottom: '10px',
                        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
                      }} 
                    />
                  </div>
                  <IonCardHeader style={{ padding: '20px' }}>
                    <IonCardTitle style={{ 
                      fontSize: '1.3rem',
                      fontWeight: '600',
                      textAlign: 'center',
                      color: '#333'
                    }}>
                      {it.title}
                    </IonCardTitle>
                  </IonCardHeader>
                  <IonCardContent style={{ 
                    padding: '0 20px 20px',
                    textAlign: 'center',
                    color: '#666',
                    fontSize: '0.9rem'
                  }}>
                    {t('home', { defaultValue: 'Gérer' })} {it.title.toLowerCase()}
                  </IonCardContent>
                </IonCard>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
}
