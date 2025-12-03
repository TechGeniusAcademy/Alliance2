import { Link } from 'react-router-dom';
import { FiSearch, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { useLanguage } from '../../../context/LanguageContext';
import { ROUTES } from '../../../constants';
import { Button } from '../../ui/Button';
import styles from './Hero.module.css';

export const Hero = () => {
  const { t } = useLanguage();

  const features = [
    t('hero.feature1'),
    t('hero.feature2'),
    t('hero.feature3'),
  ];

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            {t('hero.title')}
            <span className={styles.accent}>{t('hero.titleAccent')}</span>
          </h1>
          <p className={styles.subtitle}>
            {t('hero.subtitle')}
          </p>

          <div className={styles.search}>
            <div className={styles.searchInput}>
              <FiSearch className={styles.searchIcon} />
              <input
                type="text"
                placeholder={t('hero.searchPlaceholder')}
                className={styles.input}
              />
            </div>
            <Button variant="primary" size="large">
              {t('hero.searchButton')}
              <FiArrowRight />
            </Button>
          </div>

          <ul className={styles.features}>
            {features.map((feature, index) => (
              <li key={index} className={styles.featureItem}>
                <FiCheckCircle className={styles.featureIcon} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <Button 
              variant="outline" 
              size="large" 
              as={Link} 
              to={ROUTES.MASTERS}
              rightIcon={<FiArrowRight />}
            >
              {t('hero.findMaster')}
            </Button>
            <Button 
              variant="secondary" 
              size="large" 
              as={Link} 
              to={ROUTES.ORDERS}
              rightIcon={<FiArrowRight />}
            >
              {t('hero.postOrder')}
            </Button>
          </div>
        </div>

        <div className={styles.image}>
          <div className={styles.imageWrapper}>
            <img 
              src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80" 
              alt="Мебельная мастерская"
              className={styles.heroImage}
            />
            <div className={styles.statsCard}>
              <div className={styles.statNumber}>2000+</div>
              <div className={styles.statLabel}>{t('hero.mastersCount')}</div>
            </div>
            <div className={styles.projectCard}>
              <div className={styles.statNumber}>5000+</div>
              <div className={styles.statLabel}>{t('hero.projectsCount')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
