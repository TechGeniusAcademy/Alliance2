import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FiHome,
  FiChevronRight,
  FiUsers,
  FiFileText,
  FiGrid,
  FiList,
  FiStar,
  FiCheckCircle,
  FiMapPin,
  FiClock,
  FiDollarSign,
  FiLayers,
  FiTool,
  FiBox,
  FiShield,
  FiAward,
  FiArrowRight,
  FiSearch,
  FiChevronLeft
} from 'react-icons/fi';
import styles from './CategoryDetail.module.css';

// Mock category data based on slug
const categoriesData: Record<string, {
  name: string;
  description: string;
  icon: string;
  mastersCount: number;
  ordersCount: number;
  avgRating: number;
}> = {
  'kitchens': {
    name: 'Кухни на заказ',
    description: 'Изготовление кухонной мебели по индивидуальным проектам. Современные и классические кухни с установкой.',
    icon: '🍳',
    mastersCount: 156,
    ordersCount: 89,
    avgRating: 4.8
  },
  'wardrobes': {
    name: 'Шкафы и гардеробные',
    description: 'Встроенные шкафы-купе, гардеробные системы. Максимальное использование пространства.',
    icon: '🚪',
    mastersCount: 124,
    ordersCount: 67,
    avgRating: 4.7
  },
  'beds': {
    name: 'Кровати и спальни',
    description: 'Кровати, комоды, тумбы. Полный комплект мебели для спальни на заказ.',
    icon: '🛏️',
    mastersCount: 98,
    ordersCount: 45,
    avgRating: 4.9
  },
  'tables': {
    name: 'Столы и стулья',
    description: 'Обеденные, письменные, компьютерные столы. Барные и офисные стулья.',
    icon: '🪑',
    mastersCount: 87,
    ordersCount: 56,
    avgRating: 4.6
  },
  'children': {
    name: 'Детская мебель',
    description: 'Безопасная и функциональная мебель для детских комнат. Кровати, столы, шкафы.',
    icon: '🧸',
    mastersCount: 72,
    ordersCount: 34,
    avgRating: 4.8
  },
  'office': {
    name: 'Офисная мебель',
    description: 'Рабочие столы, кресла, системы хранения для офисов и home office.',
    icon: '💼',
    mastersCount: 63,
    ordersCount: 28,
    avgRating: 4.7
  }
};

// Mock masters data
const mastersData = [
  {
    id: 1,
    name: 'Алексей Петров',
    specialty: 'Мастер корпусной мебели',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    rating: 4.9,
    reviews: 127,
    projects: 89,
    experience: 12,
    verified: true,
    tags: ['Кухни', 'Шкафы', 'Гардеробные'],
    priceFrom: 15000
  },
  {
    id: 2,
    name: 'Сергей Иванов',
    specialty: 'Столяр-краснодеревщик',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    rating: 4.8,
    reviews: 98,
    projects: 156,
    experience: 15,
    verified: true,
    tags: ['Массив дерева', 'Реставрация', 'Эксклюзив'],
    priceFrom: 25000
  },
  {
    id: 3,
    name: 'Дмитрий Козлов',
    specialty: 'Дизайнер-конструктор',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    rating: 4.7,
    reviews: 64,
    projects: 45,
    experience: 8,
    verified: true,
    tags: ['3D-проект', 'Современный стиль', 'Минимализм'],
    priceFrom: 12000
  },
  {
    id: 4,
    name: 'Михаил Новиков',
    specialty: 'Мастер по детской мебели',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop',
    rating: 4.9,
    reviews: 82,
    projects: 67,
    experience: 10,
    verified: true,
    tags: ['Безопасность', 'Экоматериалы', 'Креатив'],
    priceFrom: 18000
  },
  {
    id: 5,
    name: 'Андрей Смирнов',
    specialty: 'Мебельщик-универсал',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop',
    rating: 4.6,
    reviews: 45,
    projects: 34,
    experience: 6,
    verified: false,
    tags: ['Сборка', 'Ремонт', 'Модернизация'],
    priceFrom: 8000
  },
  {
    id: 6,
    name: 'Виктор Морозов',
    specialty: 'Мастер встроенной мебели',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop',
    rating: 4.8,
    reviews: 76,
    projects: 52,
    experience: 9,
    verified: true,
    tags: ['Встроенные шкафы', 'Ниши', 'Антресоли'],
    priceFrom: 20000
  }
];

// Mock orders data
const ordersData = [
  {
    id: 1,
    title: 'Кухня П-образная 4.5 метра',
    description: 'Требуется изготовить кухню П-образной планировки. Фасады МДФ с покраской, столешница из искусственного камня.',
    budget: '180 000 - 250 000 ₸',
    location: 'Алматы, Бостандыкский р-н',
    deadline: '30 дней',
    responses: 12,
    isUrgent: false,
    isPremium: true,
    isNew: false,
    postedAt: '2 часа назад'
  },
  {
    id: 2,
    title: 'Шкаф-купе в прихожую',
    description: 'Нужен встроенный шкаф-купе 2.4м x 2.6м. Зеркальные двери, внутреннее наполнение по проекту.',
    budget: '120 000 - 150 000 ₸',
    location: 'Алматы, Медеуский р-н',
    deadline: '14 дней',
    responses: 8,
    isUrgent: true,
    isPremium: false,
    isNew: false,
    postedAt: '5 часов назад'
  },
  {
    id: 3,
    title: 'Детская комната под ключ',
    description: 'Комплект мебели для детской: двухъярусная кровать, шкаф, стол, полки. Экологичные материалы обязательно.',
    budget: '200 000 - 280 000 ₸',
    location: 'Астана, Есильский р-н',
    deadline: '45 дней',
    responses: 5,
    isUrgent: false,
    isPremium: false,
    isNew: true,
    postedAt: '1 день назад'
  },
  {
    id: 4,
    title: 'Обеденный стол из массива',
    description: 'Стол на 8 персон из массива дуба. Стиль лофт, металлические ножки. Размер 200x100 см.',
    budget: '90 000 - 130 000 ₸',
    location: 'Караганда',
    deadline: '21 день',
    responses: 15,
    isUrgent: false,
    isPremium: false,
    isNew: true,
    postedAt: '3 часа назад'
  }
];

// Mock subcategories
const subcategoriesData = [
  { name: 'Прямые кухни', count: 45, icon: <FiLayers /> },
  { name: 'Угловые кухни', count: 38, icon: <FiBox /> },
  { name: 'П-образные кухни', count: 24, icon: <FiGrid /> },
  { name: 'Островные кухни', count: 18, icon: <FiTool /> },
  { name: 'Мини-кухни', count: 32, icon: <FiShield /> },
  { name: 'Кухни-студии', count: 27, icon: <FiAward /> }
];

// Mock popular services
const popularServices = [
  {
    name: 'Замер и дизайн-проект',
    description: 'Выезд замерщика на дом и создание 3D-визуализации',
    priceFrom: 'от 5 000 ₸',
    masters: 89
  },
  {
    name: 'Изготовление фасадов',
    description: 'Производство фасадов из МДФ, массива, пластика',
    priceFrom: 'от 8 000 ₸/м²',
    masters: 67
  },
  {
    name: 'Установка и монтаж',
    description: 'Профессиональная сборка и установка мебели',
    priceFrom: 'от 15 000 ₸',
    masters: 124
  },
  {
    name: 'Подключение техники',
    description: 'Установка встраиваемой техники, подключение коммуникаций',
    priceFrom: 'от 10 000 ₸',
    masters: 45
  }
];

export const CategoryDetailPage = () => {
  const { slug } = useParams();
  const [activeTab, setActiveTab] = useState<'masters' | 'orders'>('masters');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('rating');
  const [priceFilter, setPriceFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Get category data or use default
  const category = categoriesData[slug || 'kitchens'] || {
    name: 'Категория',
    description: 'Описание категории',
    icon: '📦',
    mastersCount: 100,
    ordersCount: 50,
    avgRating: 4.7
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FiStar
        key={i}
        style={{
          fill: i < Math.floor(rating) ? '#f39c12' : 'none',
          color: '#f39c12'
        }}
      />
    ));
  };

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          {/* Breadcrumb */}
          <nav className={styles.breadcrumb}>
            <Link to="/" className={styles.breadcrumbLink}>
              <FiHome /> Главная
            </Link>
            <FiChevronRight className={styles.breadcrumbSeparator} />
            <Link to="/categories" className={styles.breadcrumbLink}>
              Категории
            </Link>
            <FiChevronRight className={styles.breadcrumbSeparator} />
            <span className={styles.breadcrumbCurrent}>{category.name}</span>
          </nav>

          <div className={styles.heroContent}>
            <div className={styles.categoryIcon}>
              {category.icon}
            </div>
            <div className={styles.heroText}>
              <h1 className={styles.heroTitle}>{category.name}</h1>
              <p className={styles.heroDescription}>{category.description}</p>
              <div className={styles.heroStats}>
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNumber}>{category.mastersCount}</span>
                  <span className={styles.heroStatLabel}>мастеров</span>
                </div>
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNumber}>{category.ordersCount}</span>
                  <span className={styles.heroStatLabel}>заказов</span>
                </div>
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNumber}>{category.avgRating}</span>
                  <span className={styles.heroStatLabel}>рейтинг</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Subcategories */}
        <section className={styles.subcategories}>
          <h2 className={styles.sectionTitle}>
            <FiGrid /> Подкатегории
          </h2>
          <div className={styles.subcategoriesGrid}>
            {subcategoriesData.map((sub, index) => (
              <Link to="#" key={index} className={styles.subcategoryCard}>
                <div className={styles.subcategoryIcon}>{sub.icon}</div>
                <div className={styles.subcategoryInfo}>
                  <div className={styles.subcategoryName}>{sub.name}</div>
                  <div className={styles.subcategoryCount}>{sub.count} мастеров</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Tabs */}
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === 'masters' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('masters')}
          >
            <FiUsers /> Мастера
            <span className={styles.tabCount}>{category.mastersCount}</span>
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'orders' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <FiFileText /> Заказы
            <span className={styles.tabCount}>{category.ordersCount}</span>
          </button>
        </div>

        {/* Filters Bar */}
        <div className={styles.filtersBar}>
          <div className={styles.filtersLeft}>
            <select
              className={styles.filterSelect}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="rating">По рейтингу</option>
              <option value="reviews">По отзывам</option>
              <option value="price-asc">Цена: по возрастанию</option>
              <option value="price-desc">Цена: по убыванию</option>
              <option value="experience">По опыту</option>
            </select>
            <select
              className={styles.filterSelect}
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
            >
              <option value="all">Любая цена</option>
              <option value="low">До 50 000 ₸</option>
              <option value="medium">50 000 - 150 000 ₸</option>
              <option value="high">От 150 000 ₸</option>
            </select>
            <div className={styles.searchWrapper}>
              <FiSearch className={styles.searchIcon} />
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Поиск мастера..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className={styles.viewToggle}>
            <button
              className={`${styles.viewButton} ${viewMode === 'grid' ? styles.viewButtonActive : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <FiGrid />
            </button>
            <button
              className={`${styles.viewButton} ${viewMode === 'list' ? styles.viewButtonActive : ''}`}
              onClick={() => setViewMode('list')}
            >
              <FiList />
            </button>
          </div>
        </div>

        {/* Masters Tab Content */}
        {activeTab === 'masters' && (
          <div className={styles.mastersGrid}>
            {mastersData.map((master) => (
              <div key={master.id} className={styles.masterCard}>
                <div className={styles.masterHeader}>
                  <img
                    src={master.avatar}
                    alt={master.name}
                    className={styles.masterAvatar}
                  />
                  <div className={styles.masterInfo}>
                    <h3 className={styles.masterName}>
                      {master.name}
                      {master.verified && (
                        <FiCheckCircle className={styles.verifiedBadge} />
                      )}
                    </h3>
                    <p className={styles.masterSpecialty}>{master.specialty}</p>
                    <div className={styles.masterRating}>
                      <div className={styles.stars}>{renderStars(master.rating)}</div>
                      <span className={styles.ratingValue}>{master.rating}</span>
                      <span className={styles.reviewsCount}>({master.reviews} отзывов)</span>
                    </div>
                  </div>
                </div>
                <div className={styles.masterStats}>
                  <div className={styles.masterStat}>
                    <span className={styles.masterStatValue}>{master.projects}</span>
                    <span className={styles.masterStatLabel}>проектов</span>
                  </div>
                  <div className={styles.masterStat}>
                    <span className={styles.masterStatValue}>{master.experience}</span>
                    <span className={styles.masterStatLabel}>лет опыта</span>
                  </div>
                </div>
                <div className={styles.masterTags}>
                  {master.tags.map((tag, idx) => (
                    <span key={idx} className={styles.masterTag}>{tag}</span>
                  ))}
                </div>
                <div className={styles.masterFooter}>
                  <div className={styles.masterPrice}>
                    от <span className={styles.masterPriceValue}>{master.priceFrom.toLocaleString()} ₸</span>
                  </div>
                  <Link to={`/masters/${master.id}`} className={styles.masterButton}>
                    Подробнее
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Orders Tab Content */}
        {activeTab === 'orders' && (
          <div className={styles.ordersGrid}>
            {ordersData.map((order) => (
              <div key={order.id} className={styles.orderCard}>
                <div className={styles.orderBadges}>
                  {order.isUrgent && (
                    <span className={`${styles.orderBadge} ${styles.badgeUrgent}`}>
                      Срочно
                    </span>
                  )}
                  {order.isPremium && (
                    <span className={`${styles.orderBadge} ${styles.badgePremium}`}>
                      Premium
                    </span>
                  )}
                  {order.isNew && (
                    <span className={`${styles.orderBadge} ${styles.badgeNew}`}>
                      Новый
                    </span>
                  )}
                </div>
                <h3 className={styles.orderTitle}>{order.title}</h3>
                <p className={styles.orderDescription}>{order.description}</p>
                <div className={styles.orderMeta}>
                  <div className={styles.orderMetaItem}>
                    <FiMapPin /> {order.location}
                  </div>
                  <div className={styles.orderMetaItem}>
                    <FiClock /> {order.deadline}
                  </div>
                </div>
                <div className={styles.orderFooter}>
                  <div>
                    <span className={styles.orderBudget}>Бюджет</span>
                    <span className={styles.orderBudgetValue}>{order.budget}</span>
                    <span className={styles.orderResponses}>{order.responses} откликов</span>
                  </div>
                  <Link to={`/orders/${order.id}`} className={styles.orderButton}>
                    Откликнуться
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className={styles.pagination}>
          <button
            className={styles.pageButton}
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            <FiChevronLeft />
          </button>
          {[1, 2, 3, 4, 5].map((page) => (
            <button
              key={page}
              className={`${styles.pageButton} ${currentPage === page ? styles.pageButtonActive : ''}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
          <button
            className={styles.pageButton}
            disabled={currentPage === 5}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            <FiChevronRight />
          </button>
        </div>

        {/* Popular Services */}
        <section className={styles.popularServices}>
          <h2 className={styles.sectionTitle}>
            <FiTool /> Популярные услуги
          </h2>
          <div className={styles.servicesGrid}>
            {popularServices.map((service, index) => (
              <div key={index} className={styles.serviceCard}>
                <div className={styles.serviceHeader}>
                  <div className={styles.serviceIcon}>
                    <FiTool />
                  </div>
                  <h3 className={styles.serviceName}>{service.name}</h3>
                </div>
                <p className={styles.serviceDescription}>{service.description}</p>
                <div className={styles.serviceFooter}>
                  <div className={styles.servicePrice}>
                    <span className={styles.servicePriceValue}>{service.priceFrom}</span>
                  </div>
                  <span className={styles.serviceMasters}>{service.masters} мастеров</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.cta}>
          <h2 className={styles.ctaTitle}>Нужна помощь с выбором?</h2>
          <p className={styles.ctaText}>
            Оставьте заявку и мы подберём лучших мастеров для вашего проекта
          </p>
          <div className={styles.ctaButtons}>
            <Link to="/orders/create" className={`${styles.ctaButton} ${styles.ctaButtonPrimary}`}>
              Разместить заказ <FiArrowRight />
            </Link>
            <Link to="/contact" className={`${styles.ctaButton} ${styles.ctaButtonSecondary}`}>
              Получить консультацию
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};
