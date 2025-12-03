import { Link } from 'react-router-dom';
import { FiStar, FiMapPin, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { useLanguage } from '../../../context/LanguageContext';
import { ROUTES } from '../../../constants';
import { Button } from '../../ui/Button';
import styles from './TopMasters.module.css';

export const TopMasters = () => {
  const { t } = useLanguage();

  // Mock data for demonstration
  const masters = [
    {
      id: '1',
      name: 'Асланбек Омаров',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      specialization: t('categories.kitchen'),
      rating: 4.9,
      reviewsCount: 156,
      projectsCount: 89,
      city: 'Алматы',
      isVerified: true,
      isPro: true,
    },
    {
      id: '2',
      name: 'Дмитрий Козлов',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      specialization: t('categories.bedroom'),
      rating: 4.8,
      reviewsCount: 124,
      projectsCount: 67,
      city: 'Астана',
      isVerified: true,
      isPro: true,
    },
    {
      id: '3',
      name: 'Ерлан Жумабеков',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      specialization: t('categories.office'),
      rating: 4.9,
      reviewsCount: 198,
      projectsCount: 112,
      city: 'Шымкент',
      isVerified: true,
      isPro: false,
    },
    {
      id: '4',
      name: 'Александр Петров',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face',
      specialization: t('categories.living'),
      rating: 4.7,
      reviewsCount: 89,
      projectsCount: 45,
      city: 'Караганда',
      isVerified: true,
      isPro: true,
    },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <h2 className={styles.title}>{t('topMasters.title')}</h2>
            <p className={styles.subtitle}>{t('topMasters.subtitle')}</p>
          </div>
          <Button 
            variant="outline" 
            as={Link} 
            to={ROUTES.MASTERS}
            rightIcon={<FiArrowRight />}
          >
            {t('topMasters.viewAll')}
          </Button>
        </div>

        <div className={styles.grid}>
          {masters.map((master) => (
            <Link
              key={master.id}
              to={`${ROUTES.MASTERS}/${master.id}`}
              className={styles.card}
            >
              <div className={styles.cardHeader}>
                <div className={styles.avatar}>
                  {master.avatar ? (
                    <img src={master.avatar} alt={master.name} />
                  ) : (
                    <span className={styles.avatarInitial}>
                      {master.name.charAt(0)}
                    </span>
                  )}
                  {master.isVerified && (
                    <div className={styles.verifiedBadge}>
                      <FiCheckCircle />
                    </div>
                  )}
                </div>
                {master.isPro && (
                  <div className={styles.proBadge}>PRO</div>
                )}
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.name}>{master.name}</h3>
                <p className={styles.specialization}>{master.specialization}</p>
                
                <div className={styles.location}>
                  <FiMapPin />
                  <span>{master.city}</span>
                </div>

                <div className={styles.stats}>
                  <div className={styles.rating}>
                    <FiStar className={styles.starIcon} />
                    <span className={styles.ratingValue}>{master.rating}</span>
                    <span className={styles.reviewsCount}>({master.reviewsCount})</span>
                  </div>
                  <div className={styles.projects}>
                    {master.projectsCount} {t('topMasters.projects')}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
