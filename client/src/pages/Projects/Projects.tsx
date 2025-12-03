import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiMapPin,
  FiCalendar,
  FiDollarSign,
  FiStar,
  FiHeart,
  FiEye,
  FiGrid,
  FiList,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiArrowRight
} from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import styles from './Projects.module.css';

export const ProjectsPage = () => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    { id: 'all', label: 'Все проекты' },
    { id: 'kitchen', label: 'Кухни' },
    { id: 'bedroom', label: 'Спальни' },
    { id: 'living', label: 'Гостиные' },
    { id: 'office', label: 'Офисы' },
    { id: 'children', label: 'Детские' },
    { id: 'bathroom', label: 'Ванные' }
  ];

  const projects = [
    {
      id: 1,
      title: 'Современная кухня в стиле минимализм',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=450&fit=crop',
      category: 'Кухни',
      location: 'Алматы',
      date: 'Январь 2025',
      budget: '850 000 ₸',
      master: {
        name: 'Алексей Ким',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        rating: 4.9
      },
      views: 1245,
      likes: 89
    },
    {
      id: 2,
      title: 'Спальня в скандинавском стиле',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&h=450&fit=crop',
      category: 'Спальни',
      location: 'Астана',
      date: 'Декабрь 2024',
      budget: '520 000 ₸',
      master: {
        name: 'Марина Джумабаева',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        rating: 5.0
      },
      views: 987,
      likes: 124
    },
    {
      id: 3,
      title: 'Рабочий кабинет для руководителя',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=450&fit=crop',
      category: 'Офисы',
      location: 'Алматы',
      date: 'Ноябрь 2024',
      budget: '1 200 000 ₸',
      master: {
        name: 'Сергей Петров',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        rating: 4.8
      },
      views: 756,
      likes: 67
    },
    {
      id: 4,
      title: 'Детская комната для двоих',
      image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&h=450&fit=crop',
      category: 'Детские',
      location: 'Шымкент',
      date: 'Октябрь 2024',
      budget: '680 000 ₸',
      master: {
        name: 'Айгуль Сатова',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        rating: 4.9
      },
      views: 1120,
      likes: 156
    },
    {
      id: 5,
      title: 'Гостиная с ТВ-зоной и библиотекой',
      image: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=600&h=450&fit=crop',
      category: 'Гостиные',
      location: 'Астана',
      date: 'Сентябрь 2024',
      budget: '950 000 ₸',
      master: {
        name: 'Тимур Ахметов',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
        rating: 4.7
      },
      views: 834,
      likes: 98
    },
    {
      id: 6,
      title: 'Ванная комната с встроенной мебелью',
      image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&h=450&fit=crop',
      category: 'Ванные',
      location: 'Караганда',
      date: 'Август 2024',
      budget: '420 000 ₸',
      master: {
        name: 'Елена Волкова',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
        rating: 4.9
      },
      views: 645,
      likes: 72
    },
    {
      id: 7,
      title: 'Кухня-гостиная в стиле лофт',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=450&fit=crop',
      category: 'Кухни',
      location: 'Алматы',
      date: 'Июль 2024',
      budget: '1 450 000 ₸',
      master: {
        name: 'Алексей Ким',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        rating: 4.9
      },
      views: 1567,
      likes: 203
    },
    {
      id: 8,
      title: 'Спальня с гардеробной системой',
      image: 'https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?w=600&h=450&fit=crop',
      category: 'Спальни',
      location: 'Астана',
      date: 'Июнь 2024',
      budget: '780 000 ₸',
      master: {
        name: 'Марина Джумабаева',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        rating: 5.0
      },
      views: 1023,
      likes: 145
    },
    {
      id: 9,
      title: 'Open space офис на 30 мест',
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=450&fit=crop',
      category: 'Офисы',
      location: 'Астана',
      date: 'Май 2024',
      budget: '4 500 000 ₸',
      master: {
        name: 'ТОО "МебельПро"',
        avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
        rating: 4.8
      },
      views: 2340,
      likes: 178
    }
  ];

  return (
    <div className={styles.projects}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.breadcrumbs}>
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Проекты</span>
          </div>
          
          <h1>Галерея проектов</h1>
          <p>
            Вдохновляйтесь работами лучших мастеров мебельного дела Казахстана
          </p>
          
          <div className={styles.heroStats}>
            <div className={styles.statItem}>
              <span>2,450+</span>
              <span>Проектов</span>
            </div>
            <div className={styles.statItem}>
              <span>850+</span>
              <span>Мастеров</span>
            </div>
            <div className={styles.statItem}>
              <span>15</span>
              <span>Категорий</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className={styles.filtersSection}>
        <div className={styles.filtersContainer}>
          <div className={styles.filterCategories}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`${styles.filterBtn} ${activeCategory === cat.id ? styles.active : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
          
          <select 
            className={styles.sortSelect}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Сначала новые</option>
            <option value="popular">По популярности</option>
            <option value="budget-high">По бюджету (убыв.)</option>
            <option value="budget-low">По бюджету (возр.)</option>
          </select>
        </div>
      </section>

      {/* Main Content */}
      <div className={styles.mainContent}>
        <div className={styles.resultsHeader}>
          <div className={styles.resultsInfo}>
            Найдено <strong>{projects.length}</strong> проектов
          </div>
          
          <div className={styles.viewToggle}>
            <button 
              className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.active : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <FiGrid />
            </button>
            <button 
              className={`${styles.viewBtn} ${viewMode === 'list' ? styles.active : ''}`}
              onClick={() => setViewMode('list')}
            >
              <FiList />
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <article key={project.id} className={styles.projectCard}>
              <div className={styles.imageWrapper}>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className={styles.projectImage}
                />
                <span className={styles.categoryBadge}>{project.category}</span>
                <div className={styles.imageOverlay}>
                  <div className={styles.overlayActions}>
                    <button className={styles.actionBtn}>
                      <FiHeart />
                    </button>
                    <button className={styles.actionBtn}>
                      <FiExternalLink />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className={styles.projectContent}>
                <h3>
                  <Link to={`/projects/${project.id}`}>{project.title}</Link>
                </h3>
                
                <div className={styles.projectMeta}>
                  <span>
                    <FiMapPin />
                    {project.location}
                  </span>
                  <span>
                    <FiCalendar />
                    {project.date}
                  </span>
                  <span>
                    <FiDollarSign />
                    {project.budget}
                  </span>
                </div>
                
                <div className={styles.projectFooter}>
                  <div className={styles.masterInfo}>
                    <img 
                      src={project.master.avatar}
                      alt={project.master.name}
                      className={styles.masterAvatar}
                    />
                    <div className={styles.masterDetails}>
                      <span className={styles.masterName}>{project.master.name}</span>
                      <span className={styles.masterRating}>
                        <FiStar /> {project.master.rating}
                      </span>
                    </div>
                  </div>
                  
                  <div className={styles.projectStats}>
                    <span><FiEye /> {project.views}</span>
                    <span><FiHeart /> {project.likes}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div className={styles.pagination}>
          <button className={styles.pageBtn} disabled>
            <FiChevronLeft />
          </button>
          <button className={`${styles.pageBtn} ${styles.active}`}>1</button>
          <button className={styles.pageBtn}>2</button>
          <button className={styles.pageBtn}>3</button>
          <button className={styles.pageBtn}>...</button>
          <button className={styles.pageBtn}>15</button>
          <button className={styles.pageBtn}>
            <FiChevronRight />
          </button>
        </div>
      </div>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <div className={styles.ctaText}>
            <h2>Хотите показать свои работы?</h2>
            <p>
              Зарегистрируйтесь как мастер и добавьте свои проекты в галерею. 
              Тысячи заказчиков увидят ваше портфолио.
            </p>
          </div>
          
          <div className={styles.ctaButtons}>
            <Link to="/register" className={`${styles.ctaBtn} ${styles.ctaBtnPrimary}`}>
              Стать мастером
              <FiArrowRight />
            </Link>
            <Link to="/masters" className={`${styles.ctaBtn} ${styles.ctaBtnOutline}`}>
              Каталог мастеров
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
