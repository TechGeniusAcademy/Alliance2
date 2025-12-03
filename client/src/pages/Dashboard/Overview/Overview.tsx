import { useLanguage } from '../../../context/LanguageContext';
import { useAuth } from '../../../context/AuthContext';
import styles from './Overview.module.css';

export const DashboardOverviewPage = () => {
  const { t } = useLanguage();
  const { user } = useAuth();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        {t('dashboard.welcome')}, {user?.firstName}!
      </h1>
      <p className={styles.subtitle}>{t('dashboard.overviewSubtitle')}</p>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statValue}>12</div>
          <div className={styles.statLabel}>{t('dashboard.activeOrders')}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>45</div>
          <div className={styles.statLabel}>{t('dashboard.completedOrders')}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>4.9</div>
          <div className={styles.statLabel}>{t('dashboard.rating')}</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>₸ 450 000</div>
          <div className={styles.statLabel}>{t('dashboard.monthlyEarnings')}</div>
        </div>
      </div>
    </div>
  );
};
