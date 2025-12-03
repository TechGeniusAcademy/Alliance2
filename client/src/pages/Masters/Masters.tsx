import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiChevronRight, 
  FiSearch,
  FiStar,
  FiBriefcase,
  FiMapPin,
  FiCheck,
  FiHeart,
  FiGrid,
  FiList,
  FiChevronLeft,
  FiMessageCircle,
  FiArrowRight
} from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import { ROUTES } from '../../constants';
import { Button } from '../../components/ui/Button';
import styles from './Masters.module.css';

export const MastersPage = () => {
  const { t } = useLanguage();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('rating');

  const masters = [
    {
      id: '1',
      name: 'Асланбек Омаров',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      specialization: 'Кухонная мебель',
      rating: 4.9,
      reviewsCount: 156,
      ordersCount: 89,
      city: 'Алматы',
      isVerified: true,
      isPro: true,
      isOnline: true,
      portfolio: [
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=100&h=100&fit=crop',
        'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=100&h=100&fit=crop',
        'https://images.unsplash.com/photo-1556909190-ec8d8e6c3cf4?w=100&h=100&fit=crop'
      ],
      moreWorks: 12
    },
    {
      id: '2',
      name: 'Дмитрий Козлов',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      specialization: 'Корпусная мебель',
      rating: 4.8,
      reviewsCount: 124,
      ordersCount: 67,
      city: 'Астана',
      isVerified: true,
      isPro: true,
      isOnline: false,
      portfolio: [
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&h=100&fit=crop',
        'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=100&h=100&fit=crop',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=100&h=100&fit=crop'
      ],
      moreWorks: 8
    },
    {
      id: '3',
      name: 'Ерлан Жумабеков',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      specialization: 'Офисная мебель',
      rating: 4.9,
      reviewsCount: 198,
      ordersCount: 112,
      city: 'Шымкент',
      isVerified: true,
      isPro: false,
      isOnline: true,
      portfolio: [
        'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=100&h=100&fit=crop',
        'https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop',
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=100&h=100&fit=crop'
      ],
      moreWorks: 15
    },
    {
      id: '4',
      name: 'Александр Петров',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face',
      specialization: 'Мягкая мебель',
      rating: 4.7,
      reviewsCount: 89,
      ordersCount: 45,
      city: 'Караганда',
      isVerified: true,
      isPro: true,
      isOnline: false,
      portfolio: [
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&h=100&fit=crop',
        'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=100&h=100&fit=crop',
        'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=100&h=100&fit=crop'
      ],
      moreWorks: 6
    },
    {
      id: '5',
      name: 'Марат Сериков',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
      specialization: 'Детская мебель',
      rating: 4.8,
      reviewsCount: 76,
      ordersCount: 52,
      city: 'Алматы',
      isVerified: true,
      isPro: false,
      isOnline: true,
      portfolio: [
        'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=100&h=100&fit=crop',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&h=100&fit=crop',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=100&h=100&fit=crop'
      ],
      moreWorks: 9
    },
    {
      id: '6',
      name: 'Нурлан Ахметов',
      avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150&h=150&fit=crop&crop=face',
      specialization: 'Гардеробные системы',
      rating: 4.9,
      reviewsCount: 143,
      ordersCount: 78,
      city: 'Астана',
      isVerified: true,
      isPro: true,
      isOnline: false,
      portfolio: [
        'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=100&h=100&fit=crop',
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=100&h=100&fit=crop',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&h=100&fit=crop'
      ],
      moreWorks: 11
    }
  ];

  // Фильтрация мастеров
  const filteredMasters = masters.filter((master) => {
    // Поиск по имени, специализации или городу
    const matchesSearch = searchQuery === '' || 
      master.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      master.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      master.city.toLowerCase().includes(searchQuery.toLowerCase());

    // Фильтры по категориям
    let matchesFilter = true;
    switch (activeFilter) {
      case 'kitchen':
        matchesFilter = master.specialization.toLowerCase().includes('кухон');
        break;
      case 'wardrobes':
        matchesFilter = master.specialization.toLowerCase().includes('гардероб') || 
                        master.specialization.toLowerCase().includes('корпусн');
        break;
      case 'soft':
        matchesFilter = master.specialization.toLowerCase().includes('мягк');
        break;
      case 'rating':
        matchesFilter = master.rating >= 4.5;
        break;
      case 'verified':
        matchesFilter = master.isVerified;
        break;
      default:
        matchesFilter = true;
    }

    return matchesSearch && matchesFilter;
  });

  // Сортировка
  const sortedMasters = [...filteredMasters].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'orders':
        return b.ordersCount - a.ordersCount;
      case 'reviews':
        return b.reviewsCount - a.reviewsCount;
      default:
        return 0;
    }
  });

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <nav className={styles.breadcrumbs}>
            <Link to={ROUTES.HOME}>{t('nav.home')}</Link>
            <FiChevronRight className={styles.breadcrumbSeparator} />
            <span>{t('nav.masters')}</span>
          </nav>
          <h1 className={styles.heroTitle}>Каталог мастеров</h1>
          <p className={styles.heroSubtitle}>
            2,500+ проверенных специалистов мебельной индустрии
          </p>
          <div className={styles.search}>
            <div className={styles.searchInputWrapper}>
              <FiSearch className={styles.searchIcon} />
              <input 
                type="text" 
                className={styles.searchInput}
                placeholder="Поиск по имени, специализации или городу..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="primary" size="large">
              Найти
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.main}>
        <div className={styles.mainContainer}>
          {/* Quick Filters */}
          <div className={styles.quickFilters}>
            <button 
              className={`${styles.filterChip} ${activeFilter === 'all' ? styles.active : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              Все специализации
            </button>
            <button 
              className={`${styles.filterChip} ${activeFilter === 'kitchen' ? styles.active : ''}`}
              onClick={() => setActiveFilter('kitchen')}
            >
              Кухни
            </button>
            <button 
              className={`${styles.filterChip} ${activeFilter === 'wardrobes' ? styles.active : ''}`}
              onClick={() => setActiveFilter('wardrobes')}
            >
              Шкафы
            </button>
            <button 
              className={`${styles.filterChip} ${activeFilter === 'soft' ? styles.active : ''}`}
              onClick={() => setActiveFilter('soft')}
            >
              Мягкая мебель
            </button>
            <button 
              className={`${styles.filterChip} ${activeFilter === 'rating' ? styles.active : ''}`}
              onClick={() => setActiveFilter('rating')}
            >
              <FiStar /> 4.5+
            </button>
            <button 
              className={`${styles.filterChip} ${activeFilter === 'verified' ? styles.active : ''}`}
              onClick={() => setActiveFilter('verified')}
            >
              <FiCheck /> Верифицированные
            </button>
            <button 
              className={styles.filterReset}
              onClick={() => {
                setActiveFilter('all');
                setSearchQuery('');
              }}
            >
              Сбросить
            </button>
          </div>

          {/* Toolbar */}
          <div className={styles.toolbar}>
            <div className={styles.resultsCount}>
              Найдено: <strong>{sortedMasters.length}</strong> мастеров
            </div>
            <div className={styles.toolbarRight}>
              <div className={styles.viewToggle}>
                <button 
                  className={`${styles.viewButton} ${viewMode === 'grid' ? styles.active : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  <FiGrid />
                </button>
                <button 
                  className={`${styles.viewButton} ${viewMode === 'list' ? styles.active : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  <FiList />
                </button>
              </div>
              <select 
                className={styles.sortSelect}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="rating">По рейтингу</option>
                <option value="orders">По количеству заказов</option>
                <option value="reviews">По отзывам</option>
                <option value="date">По дате регистрации</option>
              </select>
            </div>
          </div>

          {/* Masters Grid */}
          <div className={styles.mastersGrid}>
            {sortedMasters.map((master) => (
              <div key={master.id} className={styles.masterCard}>
                <div className={styles.cardHeader}>
                  <button className={styles.favoriteBtn}>
                    <FiHeart />
                  </button>
                  <div className={styles.avatar}>
                    <img src={master.avatar} alt={master.name} />
                    {master.isOnline && <div className={styles.onlineBadge}></div>}
                  </div>
                  <div className={styles.masterInfo}>
                    <h3 className={styles.masterName}>
                      {master.name}
                      {master.isVerified && (
                        <span className={styles.verifiedBadge}>
                          <FiCheck />
                        </span>
                      )}
                      {master.isPro && <span className={styles.proBadge}>PRO</span>}
                    </h3>
                    <p className={styles.specialization}>{master.specialization}</p>
                    <div className={styles.location}>
                      <FiMapPin />
                      <span>{master.city}</span>
                    </div>
                  </div>
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.stats}>
                    <div className={styles.stat}>
                      <FiStar />
                      <span className={styles.rating}>{master.rating}</span>
                      <span>({master.reviewsCount})</span>
                    </div>
                    <div className={styles.stat}>
                      <FiBriefcase />
                      <span>{master.ordersCount} заказов</span>
                    </div>
                  </div>
                  <div className={styles.portfolioPreview}>
                    {master.portfolio.map((img, idx) => (
                      <div key={idx} className={styles.portfolioItem}>
                        <img src={img} alt={`Работа ${idx + 1}`} />
                      </div>
                    ))}
                    {master.moreWorks > 0 && (
                      <div className={styles.portfolioMore}>+{master.moreWorks}</div>
                    )}
                  </div>
                </div>
                <div className={styles.cardFooter}>
                  <Button variant="outline" size="small">
                    <FiMessageCircle />
                    Написать
                  </Button>
                  <Button 
                    variant="primary" 
                    size="small" 
                    as={Link} 
                    to={`${ROUTES.MASTERS}/${master.id}`}
                  >
                    Профиль
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className={styles.pagination}>
            <button 
              className={styles.pageButton} 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
            >
              <FiChevronLeft />
            </button>
            {[1, 2, 3, 4, 5].map((page) => (
              <button 
                key={page}
                className={`${styles.pageButton} ${currentPage === page ? styles.active : ''}`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
            <button className={styles.pageButton}>...</button>
            <button 
              className={styles.pageButton}
              onClick={() => setCurrentPage(p => p + 1)}
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContainer}>
          <h2 className={styles.ctaTitle}>Не нашли нужного мастера?</h2>
          <p className={styles.ctaText}>
            Опубликуйте заказ — мастера сами найдут вас
          </p>
          <Button 
            variant="primary" 
            size="large" 
            as={Link} 
            to={ROUTES.ORDERS}
            rightIcon={<FiArrowRight />}
          >
            Создать заказ бесплатно
          </Button>
        </div>
      </section>
    </>
  );
};
