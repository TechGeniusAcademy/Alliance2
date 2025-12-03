import { useState } from 'react';
import { 
  FiSearch,
  FiClipboard,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiAlertTriangle,
  FiMapPin,
  FiCalendar,
  FiDollarSign,
  FiMessageSquare,
  FiEye,
  FiStar
} from 'react-icons/fi';
import { useLanguage } from '../../../context/LanguageContext';
import { useAuth } from '../../../context/AuthContext';
import styles from './Orders.module.css';

interface Order {
  id: number;
  number: string;
  title: string;
  description: string;
  status: 'new' | 'inProgress' | 'completed' | 'cancelled' | 'disputed';
  price: number;
  deadline: string;
  location: string;
  client: {
    name: string;
    avatar?: string;
    rating: number;
  };
  isUrgent: boolean;
  isPremium: boolean;
  isNew: boolean;
  progress?: number;
  createdAt: string;
}

export const DashboardOrdersPage = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const isMaster = user?.role === 'master';

  const [orders] = useState<Order[]>([
    {
      id: 1,
      number: 'ORD-2024-001',
      title: 'Кухонный гарнитур на заказ',
      description: 'Нужен кухонный гарнитур для квартиры. Размер 3.5 метра, с островом. Фасады МДФ, столешница из искусственного камня.',
      status: 'inProgress',
      price: 850000,
      deadline: '2024-02-15',
      location: 'Алматы, Бостандыкский район',
      client: {
        name: 'Елена Петрова',
        rating: 4.8
      },
      isUrgent: false,
      isPremium: true,
      isNew: false,
      progress: 65,
      createdAt: '2024-01-10'
    },
    {
      id: 2,
      number: 'ORD-2024-002',
      title: 'Шкаф-купе в спальню',
      description: 'Встроенный шкаф-купе на всю стену. Размер 4 метра, глубина 60 см. Зеркальные двери, внутренняя подсветка.',
      status: 'new',
      price: 420000,
      deadline: '2024-02-20',
      location: 'Алматы, Медеуский район',
      client: {
        name: 'Сергей Козлов',
        rating: 4.5
      },
      isUrgent: true,
      isPremium: false,
      isNew: true,
      createdAt: '2024-01-18'
    },
    {
      id: 3,
      number: 'ORD-2024-003',
      title: 'Детская мебель',
      description: 'Комплект мебели для детской комнаты: кровать-чердак, письменный стол, шкаф для одежды и полки.',
      status: 'completed',
      price: 380000,
      deadline: '2024-01-25',
      location: 'Алматы, Алмалинский район',
      client: {
        name: 'Анна Сидорова',
        rating: 5.0
      },
      isUrgent: false,
      isPremium: false,
      isNew: false,
      progress: 100,
      createdAt: '2024-01-05'
    },
    {
      id: 4,
      number: 'ORD-2024-004',
      title: 'Офисная мебель для кабинета',
      description: 'Рабочий стол руководителя, приставной стол для совещаний, шкафы для документов.',
      status: 'inProgress',
      price: 520000,
      deadline: '2024-02-10',
      location: 'Алматы, Ауэзовский район',
      client: {
        name: 'Максим Волков',
        rating: 4.7
      },
      isUrgent: false,
      isPremium: true,
      isNew: false,
      progress: 40,
      createdAt: '2024-01-12'
    },
    {
      id: 5,
      number: 'ORD-2024-005',
      title: 'Прихожая с зеркалом',
      description: 'Компактная прихожая с большим зеркалом, вешалкой и обувницей. Размер ограничен - 1.5 метра.',
      status: 'cancelled',
      price: 180000,
      deadline: '2024-01-30',
      location: 'Алматы, Наурызбайский район',
      client: {
        name: 'Диана Каримова',
        rating: 4.2
      },
      isUrgent: false,
      isPremium: false,
      isNew: false,
      createdAt: '2024-01-08'
    }
  ]);

  const tabs = [
    { id: 'all', label: 'Все заказы', count: orders.length },
    { id: 'new', label: 'Новые', count: orders.filter(o => o.status === 'new').length },
    { id: 'inProgress', label: 'В работе', count: orders.filter(o => o.status === 'inProgress').length },
    { id: 'completed', label: 'Завершенные', count: orders.filter(o => o.status === 'completed').length },
    { id: 'cancelled', label: 'Отмененные', count: orders.filter(o => o.status === 'cancelled').length }
  ];

  const filteredOrders = orders.filter(order => {
    const matchesTab = activeTab === 'all' || order.status === activeTab;
    const matchesSearch = order.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.number.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const stats = {
    total: orders.length,
    active: orders.filter(o => o.status === 'inProgress').length,
    completed: orders.filter(o => o.status === 'completed').length,
    totalEarnings: orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)
  };

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { label: string; icon: JSX.Element; class: string }> = {
      new: { label: 'Новый', icon: <FiClipboard />, class: styles.new },
      inProgress: { label: 'В работе', icon: <FiClock />, class: styles.inProgress },
      completed: { label: 'Завершен', icon: <FiCheckCircle />, class: styles.completed },
      cancelled: { label: 'Отменен', icon: <FiXCircle />, class: styles.cancelled },
      disputed: { label: 'Спор', icon: <FiAlertTriangle />, class: styles.disputed }
    };
    return statusMap[status] || statusMap.new;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₸';
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <h1>{t('dashboard.orders')}</h1>
          <p>{isMaster ? 'Управляйте вашими заказами и откликами' : 'Управляйте вашими заказами'}</p>
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.blue}`}>
            <FiClipboard />
          </div>
          <div className={styles.statInfo}>
            <h3>{stats.total}</h3>
            <p>Всего заказов</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.orange}`}>
            <FiClock />
          </div>
          <div className={styles.statInfo}>
            <h3>{stats.active}</h3>
            <p>В работе</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.green}`}>
            <FiCheckCircle />
          </div>
          <div className={styles.statInfo}>
            <h3>{stats.completed}</h3>
            <p>Завершено</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.purple}`}>
            <FiDollarSign />
          </div>
          <div className={styles.statInfo}>
            <h3>{formatPrice(stats.totalEarnings)}</h3>
            <p>Заработано</p>
          </div>
        </div>
      </div>

      <div className={styles.tabs}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
            <span className={styles.tabBadge}>{tab.count}</span>
          </button>
        ))}
      </div>

      <div className={styles.filters}>
        <div className={styles.searchBox}>
          <FiSearch />
          <input
            type="text"
            placeholder="Поиск по названию или номеру..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <select className={styles.filterSelect}>
          <option value="">Сортировка</option>
          <option value="date-desc">Сначала новые</option>
          <option value="date-asc">Сначала старые</option>
          <option value="price-desc">По цене (убыв.)</option>
          <option value="price-asc">По цене (возр.)</option>
        </select>
        <select className={styles.filterSelect}>
          <option value="">Все категории</option>
          <option value="kitchen">Кухни</option>
          <option value="wardrobe">Шкафы</option>
          <option value="office">Офисная мебель</option>
          <option value="children">Детская</option>
        </select>
      </div>

      {filteredOrders.length > 0 ? (
        <div className={styles.ordersList}>
          {filteredOrders.map(order => {
            const status = getStatusBadge(order.status);
            return (
              <div key={order.id} className={styles.orderCard}>
                <div className={styles.orderHeader}>
                  <div className={styles.orderTitle}>
                    <h3>
                      {order.title}
                      <span className={styles.orderNumber}>#{order.number}</span>
                    </h3>
                    <div className={styles.orderTags}>
                      {order.isUrgent && <span className={`${styles.tag} ${styles.urgent}`}>Срочно</span>}
                      {order.isPremium && <span className={`${styles.tag} ${styles.premium}`}>Премиум</span>}
                      {order.isNew && <span className={`${styles.tag} ${styles.new}`}>Новый</span>}
                    </div>
                  </div>
                  <div className={`${styles.statusBadge} ${status.class}`}>
                    {status.icon}
                    {status.label}
                  </div>
                </div>

                <div className={styles.orderBody}>
                  <div className={styles.orderInfo}>
                    <p className={styles.orderDescription}>{order.description}</p>
                    <div className={styles.orderMeta}>
                      <span className={styles.metaItem}>
                        <FiMapPin />
                        {order.location}
                      </span>
                      <span className={styles.metaItem}>
                        <FiCalendar />
                        До {new Date(order.deadline).toLocaleDateString('ru-RU')}
                      </span>
                      <span className={styles.metaItem}>
                        <FiClock />
                        Создан {new Date(order.createdAt).toLocaleDateString('ru-RU')}
                      </span>
                    </div>
                  </div>
                  <div className={styles.orderClient}>
                    <div className={styles.clientAvatar}>
                      {order.client.avatar ? (
                        <img src={order.client.avatar} alt={order.client.name} />
                      ) : (
                        order.client.name.charAt(0)
                      )}
                    </div>
                    <div className={styles.clientInfo}>
                      <h4>{order.client.name}</h4>
                      <p><FiStar /> {order.client.rating}</p>
                    </div>
                  </div>
                </div>

                {order.progress !== undefined && order.status === 'inProgress' && (
                  <div className={styles.progressSection}>
                    <div className={styles.progressHeader}>
                      <span className={styles.progressLabel}>Прогресс выполнения</span>
                      <span className={styles.progressPercent}>{order.progress}%</span>
                    </div>
                    <div className={styles.progressBar}>
                      <div className={styles.progressFill} style={{ width: `${order.progress}%` }} />
                    </div>
                  </div>
                )}

                <div className={styles.orderFooter}>
                  <div className={styles.orderPrice}>
                    <span className={styles.priceLabel}>Бюджет</span>
                    <span className={styles.priceValue}>{formatPrice(order.price)}</span>
                  </div>
                  <div className={styles.orderActions}>
                    <button className={`${styles.actionBtn} ${styles.secondaryBtn}`}>
                      <FiEye />
                      Подробнее
                    </button>
                    <button className={`${styles.actionBtn} ${styles.secondaryBtn}`}>
                      <FiMessageSquare />
                      Чат
                    </button>
                    {order.status === 'new' && isMaster && (
                      <button className={`${styles.actionBtn} ${styles.primaryBtn}`}>
                        Откликнуться
                      </button>
                    )}
                    {order.status === 'inProgress' && (
                      <button className={`${styles.actionBtn} ${styles.primaryBtn}`}>
                        Обновить статус
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <FiClipboard />
          </div>
          <h3>Заказы не найдены</h3>
          <p>В выбранной категории пока нет заказов</p>
        </div>
      )}
    </div>
  );
};
