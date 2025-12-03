import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FiHome,
  FiChevronRight,
  FiMapPin,
  FiClock,
  FiCalendar,
  FiUser,
  FiFileText,
  FiCheck,
  FiStar,
  FiCheckCircle,
  FiMessageSquare,
  FiEye,
  FiSend,
  FiImage,
  FiDollarSign,
  FiTool,
  FiAlertCircle,
  FiLayers,
  FiPaperclip,
  FiBriefcase
} from 'react-icons/fi';
import styles from './OrderDetail.module.css';

// Mock order data
const orderData = {
  id: 1,
  title: 'Кухня П-образная 4.5 метра с островом',
  description: `Требуется изготовить кухню П-образной планировки с центральным островом.

Основные параметры:
- Общая длина по стене: 4.5 метра
- Остров: 1.2 x 0.8 метра
- Высота верхних шкафов: 90 см
- Высота нижних шкафов: 85 см

Стиль: современный минимализм, прямые фасады без ручек (push-to-open).

Материалы:
- Фасады: МДФ с покраской в матовый белый цвет
- Столешница: искусственный камень (кварц), толщина 30мм
- Корпус: ЛДСП Egger 18мм

Техника для встраивания:
- Варочная панель 60 см
- Духовой шкаф 60 см
- Посудомоечная машина 60 см
- Холодильник встраиваемый
- Вытяжка встраиваемая 60 см

Дополнительно:
- LED подсветка рабочей зоны
- Карго-система в нижний шкаф
- Мусорное ведро выдвижное`,
  category: 'Кухни на заказ',
  budget: '250 000 - 350 000 ₸',
  location: 'Алматы, Бостандыкский район',
  deadline: '45 дней',
  postedAt: '3 дня назад',
  responsesCount: 15,
  viewsCount: 234,
  isUrgent: false,
  isPremium: true,
  isNew: false,
  requirements: [
    'Опыт изготовления кухонь от 3 лет',
    'Наличие собственного производства',
    'Гарантия на изделия не менее 2 лет',
    'Выезд на замер в течение 2 дней',
    'Возможность 3D-визуализации проекта',
    'Доставка и монтаж входят в стоимость'
  ],
  details: [
    { icon: <FiCalendar />, label: 'Желаемый срок', value: 'до 15 февраля 2025' },
    { icon: <FiMapPin />, label: 'Адрес работ', value: 'Бостандыкский р-н, ул. Жамбыла' },
    { icon: <FiLayers />, label: 'Этаж', value: '5 этаж, есть лифт' },
    { icon: <FiTool />, label: 'Тип работ', value: 'Изготовление + монтаж' }
  ],
  attachments: [
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=300&h=300&fit=crop'
  ],
  customer: {
    name: 'Айгуль К.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    ordersCount: 5,
    memberSince: 'август 2023',
    rating: 4.8
  },
  responses: [
    {
      id: 1,
      master: {
        id: 1,
        name: 'Алексей Петров',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
        specialty: 'Мастер корпусной мебели',
        rating: 4.9,
        reviewsCount: 127,
        verified: true
      },
      price: '320 000 ₸',
      message: 'Добрый день! Готов выполнить ваш заказ в указанные сроки. Имею большой опыт изготовления П-образных кухонь с островами. Все материалы от проверенных поставщиков. Предлагаю бесплатный замер и 3D-визуализацию.',
      sentAt: '2 часа назад',
      deadline: '40 дней'
    },
    {
      id: 2,
      master: {
        id: 2,
        name: 'Сергей Иванов',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
        specialty: 'Столяр-краснодеревщик',
        rating: 4.8,
        reviewsCount: 98,
        verified: true
      },
      price: '295 000 ₸',
      message: 'Здравствуйте! Могу предложить отличное качество по более доступной цене. Работаю с ЛДСП Kronospan и столешницами Silestone. Гарантия 3 года на все изделия.',
      sentAt: '5 часов назад',
      deadline: '35 дней'
    },
    {
      id: 3,
      master: {
        id: 3,
        name: 'Дмитрий Козлов',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
        specialty: 'Дизайнер-конструктор',
        rating: 4.7,
        reviewsCount: 64,
        verified: true
      },
      price: '340 000 ₸',
      message: 'Приветствую! Специализируюсь на современных кухнях в стиле минимализм. Предлагаю премиальную фурнитуру Blum и столешницу Caesarstone. Включаю полный дизайн-проект с визуализацией.',
      sentAt: '1 день назад',
      deadline: '45 дней'
    }
  ],
  similarOrders: [
    { id: 2, title: 'Угловая кухня 3.5м', budget: '180 000 ₸', location: 'Алматы' },
    { id: 3, title: 'Кухня с барной стойкой', budget: '220 000 ₸', location: 'Алматы' },
    { id: 4, title: 'Островная кухня 5м', budget: '400 000 ₸', location: 'Астана' }
  ],
  tips: [
    'Внимательно изучите портфолио мастера',
    'Проверьте отзывы от других заказчиков',
    'Уточните сроки и условия гарантии',
    'Запросите детальную смету с разбивкой',
    'Заключайте договор перед началом работ'
  ]
};

export const OrderDetailPage = () => {
  const { id } = useParams();
  const [sortBy, setSortBy] = useState('date');

  const order = orderData;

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
            <Link to="/orders" className={styles.breadcrumbLink}>
              Заказы
            </Link>
            <FiChevronRight className={styles.breadcrumbSeparator} />
            <span className={styles.breadcrumbCurrent}>Заказ #{id}</span>
          </nav>

          <div className={styles.heroContent}>
            <div className={styles.heroMain}>
              <div className={styles.badges}>
                {order.isPremium && (
                  <span className={`${styles.badge} ${styles.badgePremium}`}>Premium</span>
                )}
                {order.isUrgent && (
                  <span className={`${styles.badge} ${styles.badgeUrgent}`}>Срочно</span>
                )}
                {order.isNew && (
                  <span className={`${styles.badge} ${styles.badgeNew}`}>Новый</span>
                )}
                <span className={`${styles.badge} ${styles.badgeCategory}`}>{order.category}</span>
              </div>
              
              <h1 className={styles.heroTitle}>{order.title}</h1>
              
              <div className={styles.heroMeta}>
                <div className={styles.metaItem}>
                  <FiMapPin /> {order.location}
                </div>
                <div className={styles.metaItem}>
                  <FiClock /> Срок: {order.deadline}
                </div>
                <div className={styles.metaItem}>
                  <FiCalendar /> Опубликовано {order.postedAt}
                </div>
                <div className={styles.metaItem}>
                  <FiEye /> {order.viewsCount} просмотров
                </div>
              </div>
            </div>

            <div className={styles.heroBudget}>
              <div className={styles.budgetLabel}>Бюджет заказчика</div>
              <div className={styles.budgetValue}>{order.budget}</div>
              <div className={styles.budgetNote}>Возможен торг</div>
              <button className={styles.respondButton}>
                <FiSend /> Откликнуться
              </button>
              <div className={styles.respondCount}>
                {order.responsesCount} откликов от мастеров
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className={styles.main}>
        <div className={styles.content}>
          {/* Left Column */}
          <div className={styles.leftColumn}>
            {/* Description */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <FiFileText /> Описание заказа
              </h2>
              <p className={styles.descriptionText}>{order.description}</p>
            </section>

            {/* Requirements */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <FiCheck /> Требования к мастеру
              </h2>
              <div className={styles.requirementsList}>
                {order.requirements.map((req, index) => (
                  <div key={index} className={styles.requirementItem}>
                    <FiCheck /> {req}
                  </div>
                ))}
              </div>
            </section>

            {/* Details */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <FiTool /> Детали заказа
              </h2>
              <div className={styles.detailsGrid}>
                {order.details.map((detail, index) => (
                  <div key={index} className={styles.detailItem}>
                    <div className={styles.detailIcon}>{detail.icon}</div>
                    <div className={styles.detailText}>
                      <span className={styles.detailLabel}>{detail.label}</span>
                      <span className={styles.detailValue}>{detail.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Attachments */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <FiPaperclip /> Приложенные фото ({order.attachments.length})
              </h2>
              <div className={styles.attachmentsGrid}>
                {order.attachments.map((img, index) => (
                  <div key={index} className={styles.attachmentItem}>
                    <img src={img} alt={`Фото ${index + 1}`} className={styles.attachmentImage} />
                    <div className={styles.attachmentOverlay}>
                      <FiImage />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Responses */}
            <section className={styles.section}>
              <div className={styles.responsesHeader}>
                <h2 className={styles.sectionTitle} style={{ marginBottom: 0 }}>
                  <FiUser /> Отклики мастеров ({order.responses.length})
                </h2>
                <div className={styles.responsesSort}>
                  <select 
                    className={styles.sortSelect}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="date">По дате</option>
                    <option value="price-asc">Цена: по возрастанию</option>
                    <option value="price-desc">Цена: по убыванию</option>
                    <option value="rating">По рейтингу</option>
                  </select>
                </div>
              </div>

              <div className={styles.responsesList}>
                {order.responses.map((response) => (
                  <div key={response.id} className={styles.responseCard}>
                    <div className={styles.responseHeader}>
                      <div className={styles.responseMaster}>
                        <img 
                          src={response.master.avatar} 
                          alt={response.master.name} 
                          className={styles.masterAvatar} 
                        />
                        <div className={styles.masterInfo}>
                          <h3 className={styles.masterName}>
                            {response.master.name}
                            {response.master.verified && (
                              <FiCheckCircle className={styles.verifiedBadge} />
                            )}
                          </h3>
                          <p className={styles.masterSpecialty}>{response.master.specialty}</p>
                          <div className={styles.masterRating}>
                            <div className={styles.stars}>{renderStars(response.master.rating)}</div>
                            <span className={styles.ratingValue}>{response.master.rating}</span>
                            <span className={styles.reviewsCount}>({response.master.reviewsCount})</span>
                          </div>
                        </div>
                      </div>
                      <div className={styles.responsePrice}>
                        <div className={styles.priceLabel}>Предложение</div>
                        <div className={styles.priceValue}>{response.price}</div>
                      </div>
                    </div>

                    <div className={styles.responseMessage}>
                      {response.message}
                    </div>

                    <div className={styles.responseFooter}>
                      <div className={styles.responseMeta}>
                        <span className={styles.responseMetaItem}>
                          <FiClock /> {response.sentAt}
                        </span>
                        <span className={styles.responseMetaItem}>
                          <FiCalendar /> Срок: {response.deadline}
                        </span>
                      </div>
                      <div className={styles.responseActions}>
                        <Link 
                          to={`/masters/${response.master.id}`} 
                          className={styles.viewProfileButton}
                        >
                          Профиль
                        </Link>
                        <button className={styles.acceptButton}>
                          Выбрать мастера
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className={styles.rightColumn}>
            {/* Customer Card */}
            <div className={styles.customerCard}>
              <h3 className={styles.customerTitle}>Заказчик</h3>
              <div className={styles.customerInfo}>
                <img 
                  src={order.customer.avatar} 
                  alt={order.customer.name} 
                  className={styles.customerAvatar} 
                />
                <div className={styles.customerDetails}>
                  <div className={styles.customerName}>{order.customer.name}</div>
                  <div className={styles.customerSince}>На платформе с {order.customer.memberSince}</div>
                </div>
              </div>
              <div className={styles.customerStats}>
                <div className={styles.customerStat}>
                  <span className={styles.customerStatValue}>{order.customer.ordersCount}</span>
                  <span className={styles.customerStatLabel}>заказов</span>
                </div>
                <div className={styles.customerStat}>
                  <span className={styles.customerStatValue}>{order.customer.rating}</span>
                  <span className={styles.customerStatLabel}>рейтинг</span>
                </div>
              </div>
              <button className={styles.messageCustomerButton}>
                <FiMessageSquare /> Написать заказчику
              </button>
            </div>

            {/* Similar Orders */}
            <div className={styles.similarOrdersCard}>
              <h3 className={styles.similarTitle}>Похожие заказы</h3>
              <div className={styles.similarList}>
                {order.similarOrders.map((similar) => (
                  <Link key={similar.id} to={`/orders/${similar.id}`} className={styles.similarItem}>
                    <div className={styles.similarItemTitle}>{similar.title}</div>
                    <div className={styles.similarItemMeta}>
                      <span className={styles.similarItemBudget}>{similar.budget}</span>
                      <span className={styles.similarItemLocation}>
                        <FiMapPin /> {similar.location}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Tips Card */}
            <div className={styles.tipsCard}>
              <h3 className={styles.tipsTitle}>
                <FiAlertCircle /> Советы мастерам
              </h3>
              <div className={styles.tipsList}>
                {order.tips.map((tip, index) => (
                  <div key={index} className={styles.tipItem}>
                    <FiCheck /> {tip}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
