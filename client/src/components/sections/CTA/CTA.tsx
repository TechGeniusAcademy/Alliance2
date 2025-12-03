import { Link } from 'react-router-dom';
import { FiArrowRight, FiUsers, FiTool } from 'react-icons/fi';
import { useLanguage } from '../../../context/LanguageContext';
import { Button } from '../../ui/Button';
import styles from './CTA.module.css';

export const CTA = () => {
  const { t } = useLanguage();

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>{t('cta.title')}</h2>
          <p className={styles.subtitle}>{t('cta.subtitle')}</p>
        </div>

        <div className={styles.cards}>
          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <FiUsers className={styles.icon} />
            </div>
            <h3 className={styles.cardTitle}>{t('cta.customer.title')}</h3>
            <p className={styles.cardDescription}>{t('cta.customer.description')}</p>
            <Button 
              variant="primary" 
              as={Link} 
              to="/register?role=customer"
              rightIcon={<FiArrowRight />}
            >
              {t('cta.customer.button')}
            </Button>
          </div>

          <div className={`${styles.card} ${styles.cardAccent}`}>
            <div className={styles.iconWrapper}>
              <FiTool className={styles.icon} />
            </div>
            <h3 className={styles.cardTitle}>{t('cta.master.title')}</h3>
            <p className={styles.cardDescription}>{t('cta.master.description')}</p>
            <Button 
              variant="secondary" 
              as={Link} 
              to="/register?role=master"
              rightIcon={<FiArrowRight />}
            >
              {t('cta.master.button')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
