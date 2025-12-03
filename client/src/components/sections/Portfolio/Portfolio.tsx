import { Link } from 'react-router-dom';
import { FiArrowRight, FiEye } from 'react-icons/fi';
import { useLanguage } from '../../../context/LanguageContext';
import { ROUTES } from '../../../constants';
import { Button } from '../../ui/Button';
import styles from './Portfolio.module.css';

export const Portfolio = () => {
  const { t } = useLanguage();

  const projects = [
    {
      id: '1',
      title: 'Современная кухня',
      category: t('categories.kitchen'),
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop',
      views: 1250,
    },
    {
      id: '2',
      title: 'Спальня в стиле модерн',
      category: t('categories.bedroom'),
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&h=400&fit=crop',
      views: 980,
    },
    {
      id: '3',
      title: 'Офисный кабинет',
      category: t('categories.office'),
      image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&h=400&fit=crop',
      views: 756,
    },
    {
      id: '4',
      title: 'Гостиная комната',
      category: t('categories.living'),
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop',
      views: 1120,
    },
    {
      id: '5',
      title: 'Детская комната',
      category: t('categories.other'),
      image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&h=400&fit=crop',
      views: 890,
    },
    {
      id: '6',
      title: 'Ванная комната',
      category: t('categories.bathroom'),
      image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&h=400&fit=crop',
      views: 670,
    },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <h2 className={styles.title}>{t('portfolio.title')}</h2>
            <p className={styles.subtitle}>{t('portfolio.subtitle')}</p>
          </div>
          <Button 
            variant="outline" 
            as={Link} 
            to={ROUTES.PROJECTS}
            rightIcon={<FiArrowRight />}
          >
            {t('portfolio.viewAll')}
          </Button>
        </div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <Link
              key={project.id}
              to={`${ROUTES.PROJECTS}/${project.id}`}
              className={`${styles.card} ${index === 0 ? styles.large : ''}`}
            >
              <div className={styles.imageWrapper}>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className={styles.projectImage}
                />
                <div className={styles.overlay}>
                  <span className={styles.viewProject}>{t('portfolio.viewProject')}</span>
                </div>
              </div>
              <div className={styles.cardContent}>
                <span className={styles.category}>{project.category}</span>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <div className={styles.views}>
                  <FiEye />
                  <span>{project.views}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
