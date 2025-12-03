import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiSearch,
  FiMapPin,
  FiClock,
  FiCalendar,
  FiUsers,
  FiMessageSquare,
  FiArrowRight,
  FiPlus,
  FiChevronLeft,
  FiChevronRight,
  FiCheck,
  FiStar,
  FiZap,
  FiBriefcase,
  FiShield,
  FiAward,
  FiTrendingUp
} from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import styles from './Orders.module.css';

export const OrdersPage = () => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [city, setCity] = useState('all');
  const [budget, setBudget] = useState('all');
  const [activeQuickFilter, setActiveQuickFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const orders = [
    {
      id: 1,
      title: 'Изготовление кухонного гарнитура по индивидуальному проекту',
      description: 'Требуется изготовить кухонный гарнитур длиной 4 метра с островом. Материал - МДФ с покрытием пленкой ПВХ. Фурнитура Blum. Срок выполнения - 3 недели.',
      category: 'Кухонная мебель',
      budget: '450 000 ₸',
      budgetType: 'Договорная',
      city: 'Алматы',
      deadline: '3 недели',
      postedDate: '2 часа назад',
      isUrgent: true,
      isVerified: true,
      client: {
        name: 'Айгуль М.',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        rating: 4.9,
        ordersCount: 12
      },
      responses: 8,
      views: 124,
      tags: ['МДФ', 'Blum', 'Остров', 'Угловая']
    },
    {
      id: 2,
      title: 'Шкаф-купе встроенный в нишу 3.2м',
      description: 'Нужен шкаф-купе с зеркальными дверями. Внутреннее наполнение: штанги для одежды, полки, ящики. Размеры: ширина 3.2м, высота 2.7м, глубина 60см.',
      category: 'Корпусная мебель',
      budget: '280 000 ₸',
      budgetType: 'Фиксированная',
      city: 'Астана',
      deadline: '2 недели',
      postedDate: '5 часов назад',
      isUrgent: false,
      isVerified: true,
      client: {
        name: 'Сергей К.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        rating: 5.0,
        ordersCount: 5
      },
      responses: 12,
      views: 89,
      tags: ['Зеркала', 'Встроенный', 'ЛДСП']
    },
    {
      id: 3,
      title: 'Детская мебель для двоих детей',
      description: 'Комплект мебели в детскую комнату: двухъярусная кровать, 2 рабочих стола, стеллаж для книг, шкаф для одежды. Предпочтительно экологичные материалы.',
      category: 'Детская мебель',
      budget: '520 000 ₸',
      budgetType: 'Договорная',
      city: 'Алматы',
      deadline: '4 недели',
      postedDate: '1 день назад',
      isUrgent: false,
      isVerified: false,
      client: {
        name: 'Марина Д.',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        rating: 4.7,
        ordersCount: 3
      },
      responses: 6,
      views: 67,
      tags: ['Экологичные материалы', 'Двухъярусная', 'Комплект']
    },
    {
      id: 4,
      title: 'Реставрация антикварного комода',
      description: 'Требуется реставрация старинного комода конца 19 века. Необходимо восстановить лаковое покрытие, заменить фурнитуру на аналогичную эпохе, укрепить конструкцию.',
      category: 'Реставрация',
      budget: '150 000 ₸',
      budgetType: 'Фиксированная',
      city: 'Караганда',
      deadline: '1 месяц',
      postedDate: '2 дня назад',
      isUrgent: false,
      isVerified: true,
      client: {
        name: 'Елена В.',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
        rating: 4.8,
        ordersCount: 8
      },
      responses: 4,
      views: 45,
      tags: ['Антиквариат', 'Реставрация', 'Лакировка']
    },
    {
      id: 5,
      title: 'Офисная мебель для open space на 20 рабочих мест',
      description: 'Требуется изготовить комплект офисной мебели: рабочие столы с перегородками, тумбы, шкафы для документов. Стиль - минимализм, цвет - белый/серый.',
      category: 'Офисная мебель',
      budget: '2 500 000 ₸',
      budgetType: 'Фиксированная',
      city: 'Астана',
      deadline: '6 недель',
      postedDate: '3 дня назад',
      isUrgent: true,
      isVerified: true,
      client: {
        name: 'ТОО "TechPro"',
        avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
        rating: 4.9,
        ordersCount: 15
      },
      responses: 18,
      views: 234,
      tags: ['Open space', 'Перегородки', 'Минимализм', 'B2B']
    },
    {
      id: 6,
      title: '3D дизайн-проект гостиной',
      description: 'Нужен 3D дизайн-проект мебели для гостиной: ТВ-зона с полками, диван на заказ, журнальный столик. Площадь помещения 35 м². Стиль - современный.',
      category: 'Дизайн мебели',
      budget: '80 000 ₸',
      budgetType: 'Фиксированная',
      city: 'Шымкент',
      deadline: '1 неделя',
      postedDate: '4 часа назад',
      isUrgent: false,
      isVerified: false,
      client: {
        name: 'Тимур А.',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
        rating: 4.6,
        ordersCount: 2
      },
      responses: 9,
      views: 78,
      tags: ['3D визуализация', 'Гостиная', 'Современный стиль']
    }
  ];

  const quickFilters = [
    { id: 'all', label: 'Все заказы' },
    { id: 'urgent', label: 'Срочные' },
    { id: 'verified', label: 'Проверенные' },
    { id: 'high-budget', label: 'Высокий бюджет' },
    { id: 'new', label: 'Новые' }
  ];

  return (
    <div className={styles.orders}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.breadcrumbs}>
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Заказы</span>
          </div>
          
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1>Заказы и вакансии</h1>
              <p>
                Найдите подходящие проекты и начните зарабатывать. 
                Сотни заказчиков ищут профессиональных мастеров.
              </p>
            </div>
            
            <div className={styles.heroStats}>
              <div className={styles.statItem}>
                <span>1,247</span>
                <span>Активных заказов</span>
              </div>
              <div className={styles.statItem}>
                <span>89</span>
                <span>Новых сегодня</span>
              </div>
              <div className={styles.statItem}>
                <span>₸850M</span>
                <span>Общий бюджет</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className={styles.searchSection}>
        <div className={styles.searchContainer}>
          <div className={styles.searchRow}>
            <div className={styles.searchInput}>
              <FiSearch />
              <input
                type="text"
                placeholder="Поиск заказов по ключевым словам..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className={styles.filterDropdowns}>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="all">Все категории</option>
                <option value="kitchen">Кухонная мебель</option>
                <option value="cabinet">Корпусная мебель</option>
                <option value="soft">Мягкая мебель</option>
                <option value="office">Офисная мебель</option>
                <option value="children">Детская мебель</option>
                <option value="restoration">Реставрация</option>
                <option value="design">Дизайн мебели</option>
              </select>
              
              <select value={city} onChange={(e) => setCity(e.target.value)}>
                <option value="all">Все города</option>
                <option value="almaty">Алматы</option>
                <option value="astana">Астана</option>
                <option value="shymkent">Шымкент</option>
                <option value="karaganda">Караганда</option>
                <option value="aktobe">Актобе</option>
              </select>
              
              <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                <option value="all">Любой бюджет</option>
                <option value="0-100000">до 100 000 ₸</option>
                <option value="100000-300000">100 000 - 300 000 ₸</option>
                <option value="300000-500000">300 000 - 500 000 ₸</option>
                <option value="500000-1000000">500 000 - 1 000 000 ₸</option>
                <option value="1000000+">от 1 000 000 ₸</option>
              </select>
            </div>
            
            <button className={styles.createOrderBtn}>
              <FiPlus />
              Создать заказ
            </button>
          </div>
          
          <div className={styles.quickFilters}>
            {quickFilters.map((filter) => (
              <button
                key={filter.id}
                className={`${styles.quickFilter} ${activeQuickFilter === filter.id ? styles.active : ''}`}
                onClick={() => setActiveQuickFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className={styles.mainContent}>
        <div className={styles.contentHeader}>
          <div className={styles.resultsInfo}>
            Найдено <strong>{orders.length}</strong> заказов
          </div>
          
          <div className={styles.sortOptions}>
            <span>Сортировка:</span>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="newest">Сначала новые</option>
              <option value="budget-high">По бюджету (убыв.)</option>
              <option value="budget-low">По бюджету (возр.)</option>
              <option value="deadline">По сроку</option>
              <option value="responses">По откликам</option>
            </select>
          </div>
        </div>

        {/* Orders Grid */}
        <div className={styles.ordersGrid}>
          {orders.map((order) => (
            <div key={order.id} className={styles.orderCard}>
              <div className={styles.cardHeader}>
                <div className={styles.cardMeta}>
                  <span className={styles.categoryBadge}>
                    <FiBriefcase />
                    {order.category}
                  </span>
                  {order.isUrgent && (
                    <span className={styles.urgentBadge}>
                      <FiZap />
                      Срочно
                    </span>
                  )}
                  {order.isVerified && (
                    <span className={styles.verifiedBadge}>
                      <FiShield />
                      Проверен
                    </span>
                  )}
                </div>
                <div className={styles.budget}>
                  <span>{order.budget}</span>
                  <span>{order.budgetType}</span>
                </div>
              </div>
              
              <div className={styles.cardBody}>
                <h3>
                  <Link to={`/orders/${order.id}`}>{order.title}</Link>
                </h3>
                <p className={styles.description}>{order.description}</p>
                
                <div className={styles.orderDetails}>
                  <div className={styles.detailItem}>
                    <FiMapPin />
                    {order.city}
                  </div>
                  <div className={styles.detailItem}>
                    <FiClock />
                    Срок: {order.deadline}
                  </div>
                  <div className={styles.detailItem}>
                    <FiCalendar />
                    {order.postedDate}
                  </div>
                </div>
                
                <div className={styles.tags}>
                  {order.tags.map((tag, index) => (
                    <span key={index} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
              
              <div className={styles.cardFooter}>
                <div className={styles.clientInfo}>
                  <img 
                    src={order.client.avatar} 
                    alt={order.client.name} 
                    className={styles.clientAvatar}
                  />
                  <div className={styles.clientDetails}>
                    <span className={styles.clientName}>{order.client.name}</span>
                    <span className={styles.clientMeta}>
                      <FiStar /> {order.client.rating}
                      <span>•</span>
                      {order.client.ordersCount} заказов
                    </span>
                  </div>
                </div>
                
                <div className={styles.responseStats}>
                  <span className={styles.statBadge}>
                    <FiUsers />
                    {order.responses} откликов
                  </span>
                  <span className={styles.statBadge}>
                    <FiTrendingUp />
                    {order.views} просмотров
                  </span>
                </div>
                
                <button className={styles.respondBtn}>
                  <FiMessageSquare />
                  Откликнуться
                </button>
              </div>
            </div>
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
          <button className={styles.pageBtn}>12</button>
          <button className={styles.pageBtn}>
            <FiChevronRight />
          </button>
        </div>
      </div>

      {/* Promo Section */}
      <section className={styles.promoSection}>
        <div className={styles.promoContainer}>
          <div className={styles.promoText}>
            <h2>Хотите получать больше заказов?</h2>
            <p>
              Зарегистрируйтесь как мастер и получите доступ к эксклюзивным 
              заказам, премиум-функциям и повышенной видимости в каталоге.
            </p>
            <ul className={styles.promoFeatures}>
              <li>
                <FiCheck />
                Приоритетный доступ к новым заказам
              </li>
              <li>
                <FiCheck />
                Верификация профиля и значок доверия
              </li>
              <li>
                <FiCheck />
                Расширенная аналитика и статистика
              </li>
              <li>
                <FiCheck />
                Персональный менеджер поддержки
              </li>
            </ul>
          </div>
          
          <div className={styles.promoActions}>
            <button className={styles.promoBtn}>
              <FiAward />
              Стать PRO мастером
            </button>
            <button className={styles.promoBtnOutline}>
              Узнать больше о тарифах
              <FiArrowRight />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
