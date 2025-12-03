import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FiHome,
  FiChevronRight,
  FiStar,
  FiCheckCircle,
  FiMapPin,
  FiMessageSquare,
  FiHeart,
  FiShare2,
  FiPhone,
  FiMail,
  FiClock,
  FiShield,
  FiCheck,
  FiUser,
  FiImage,
  FiBriefcase,
  FiCalendar,
  FiAward,
  FiTool,
  FiFolder
} from 'react-icons/fi';
import styles from './MasterProfile.module.css';

// Mock master data
const masterData = {
  id: 1,
  name: 'Алексей Петров',
  specialty: 'Мастер корпусной мебели',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  rating: 4.9,
  reviewsCount: 127,
  projectsCount: 89,
  experience: 12,
  verified: true,
  online: true,
  location: 'Алматы, Казахстан',
  responseTime: '~ 30 минут',
  tags: ['Кухни на заказ', 'Шкафы-купе', 'Гардеробные', 'Корпусная мебель', 'Встроенная мебель'],
  about: `Здравствуйте! Меня зовут Алексей, и я занимаюсь изготовлением корпусной мебели уже более 12 лет. 
  
Специализируюсь на кухнях, шкафах-купе и гардеробных системах. Работаю с качественными материалами от проверенных поставщиков: EGGER, Kronospan, Blum.

Мой подход — индивидуальный дизайн под ваши потребности, точные замеры и качественная установка. Предоставляю гарантию на все работы от 2 лет.

Буду рад помочь с вашим проектом!`,
  highlights: [
    { icon: <FiBriefcase />, value: '89 проектов', label: 'Выполнено' },
    { icon: <FiCalendar />, value: '12 лет', label: 'Опыт работы' },
    { icon: <FiAward />, value: 'ТОП-10', label: 'Рейтинг ALLIANCE' },
    { icon: <FiShield />, value: '2 года', label: 'Гарантия' }
  ],
  portfolio: [
    { id: 1, image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop', title: 'Кухня в стиле модерн' },
    { id: 2, image: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=400&h=400&fit=crop', title: 'Встроенный шкаф-купе' },
    { id: 3, image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=400&h=400&fit=crop', title: 'Гардеробная система' },
    { id: 4, image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=400&h=400&fit=crop', title: 'Кухня П-образная' },
    { id: 5, image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=400&fit=crop', title: 'Прихожая' },
    { id: 6, image: 'https://images.unsplash.com/photo-1616627988170-6e5a7f3b69d7?w=400&h=400&fit=crop', title: 'Детская комната' }
  ],
  reviews: [
    {
      id: 1,
      author: 'Марина К.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      rating: 5,
      date: '15 декабря 2024',
      text: 'Отличная работа! Алексей сделал для нас потрясающую кухню. Все точно по замерам, качественные материалы, быстрая установка. Особенно понравился подход к деталям — всё продумано до мелочей.',
      project: 'Кухня угловая 3.2м'
    },
    {
      id: 2,
      author: 'Сергей М.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      rating: 5,
      date: '28 ноября 2024',
      text: 'Заказывали встроенный шкаф-купе в спальню. Результат превзошёл ожидания! Мастер очень ответственный, работает аккуратно, соблюдает сроки. Рекомендую!',
      project: 'Шкаф-купе 2.4м'
    },
    {
      id: 3,
      author: 'Елена Т.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      rating: 4,
      date: '10 ноября 2024',
      text: 'Хорошая работа, качественные материалы. Единственное — немного затянули со сроками из-за поставки фурнитуры. Но результат того стоит.',
      project: 'Гардеробная комната'
    }
  ],
  prices: [
    { service: 'Кухня (погонный метр)', price: 'от 45 000 ₸' },
    { service: 'Шкаф-купе (м²)', price: 'от 35 000 ₸' },
    { service: 'Гардеробная система', price: 'от 150 000 ₸' },
    { service: 'Замер и дизайн-проект', price: 'Бесплатно' },
    { service: 'Доставка и монтаж', price: 'от 15 000 ₸' }
  ],
  guarantees: [
    'Гарантия на мебель — 2 года',
    'Бесплатный выезд на замер',
    'Фиксированная цена в договоре',
    'Оплата по факту выполнения',
    'Бесплатное гарантийное обслуживание'
  ],
  contacts: {
    phone: '+7 (777) 123-45-67',
    email: 'aleksey@alliance.kz',
    responseTime: 'Обычно отвечает в течение 30 минут'
  },
  similarMasters: [
    {
      id: 2,
      name: 'Сергей Иванов',
      specialty: 'Столяр-краснодеревщик',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      rating: 4.8
    },
    {
      id: 3,
      name: 'Дмитрий Козлов',
      specialty: 'Дизайнер-конструктор',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      rating: 4.7
    },
    {
      id: 4,
      name: 'Михаил Новиков',
      specialty: 'Мастер детской мебели',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
      rating: 4.9
    }
  ]
};

export const MasterProfilePage = () => {
  const { id } = useParams();
  const [reviewsFilter, setReviewsFilter] = useState('all');

  // In real app, fetch master data by id
  const master = masterData;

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
            <Link to="/masters" className={styles.breadcrumbLink}>
              Мастера
            </Link>
            <FiChevronRight className={styles.breadcrumbSeparator} />
            <span className={styles.breadcrumbCurrent}>{master.name}</span>
          </nav>

          {/* Profile Card */}
          <div className={styles.profileCard}>
            <div className={styles.profileHeader}>
              <div className={styles.avatarSection}>
                <img src={master.avatar} alt={master.name} className={styles.avatar} />
                {master.online && <div className={styles.onlineStatus} />}
              </div>
              
              <div className={styles.profileInfo}>
                <h1 className={styles.profileName}>
                  {master.name}
                  {master.verified && (
                    <span className={styles.verifiedBadge}>
                      <FiCheckCircle /> Проверен
                    </span>
                  )}
                </h1>
                <p className={styles.profileSpecialty}>{master.specialty}</p>
                
                <div className={styles.profileRating}>
                  <div className={styles.stars}>{renderStars(master.rating)}</div>
                  <span className={styles.ratingValue}>{master.rating}</span>
                  <span className={styles.reviewsCount}>({master.reviewsCount} отзывов)</span>
                </div>

                <p className={styles.profileLocation}>
                  <FiMapPin /> {master.location}
                </p>

                <div className={styles.profileTags}>
                  {master.tags.map((tag, index) => (
                    <span key={index} className={styles.profileTag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className={styles.profileActions}>
                <button className={styles.contactButton}>
                  <FiMessageSquare /> Написать сообщение
                </button>
                <button className={styles.secondaryButton}>
                  <FiHeart /> В избранное
                </button>
                <button className={styles.secondaryButton}>
                  <FiShare2 /> Поделиться
                </button>
              </div>
            </div>

            <div className={styles.statsRow}>
              <div className={styles.statItem}>
                <span className={styles.statValue}>{master.projectsCount}</span>
                <span className={styles.statLabel}>проектов</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statValue}>{master.experience}</span>
                <span className={styles.statLabel}>лет опыта</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statValue}>{master.reviewsCount}</span>
                <span className={styles.statLabel}>отзывов</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statValue}>~30 мин</span>
                <span className={styles.statLabel}>ответ</span>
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
            {/* About Section */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <FiUser /> О мастере
              </h2>
              <p className={styles.aboutText} style={{ whiteSpace: 'pre-line' }}>
                {master.about}
              </p>
              <div className={styles.highlights}>
                {master.highlights.map((item, index) => (
                  <div key={index} className={styles.highlightItem}>
                    <div className={styles.highlightIcon}>{item.icon}</div>
                    <div className={styles.highlightText}>
                      <span className={styles.highlightValue}>{item.value}</span>
                      <span className={styles.highlightLabel}>{item.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Portfolio Section */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <FiImage /> Портфолио
              </h2>
              <div className={styles.portfolioGrid}>
                {master.portfolio.map((item) => (
                  <div key={item.id} className={styles.portfolioItem}>
                    <img src={item.image} alt={item.title} className={styles.portfolioImage} />
                    <div className={styles.portfolioOverlay}>
                      <span className={styles.portfolioTitle}>{item.title}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Link to={`/projects?master=${id}`} className={styles.viewAllPortfolio}>
                Смотреть все проекты →
              </Link>
            </section>

            {/* Reviews Section */}
            <section className={styles.section}>
              <div className={styles.reviewsHeader}>
                <h2 className={styles.sectionTitle} style={{ marginBottom: 0 }}>
                  <FiStar /> Отзывы ({master.reviewsCount})
                </h2>
                <div className={styles.reviewsFilter}>
                  <button
                    className={`${styles.reviewsFilterButton} ${reviewsFilter === 'all' ? styles.reviewsFilterButtonActive : ''}`}
                    onClick={() => setReviewsFilter('all')}
                  >
                    Все
                  </button>
                  <button
                    className={`${styles.reviewsFilterButton} ${reviewsFilter === 'positive' ? styles.reviewsFilterButtonActive : ''}`}
                    onClick={() => setReviewsFilter('positive')}
                  >
                    Положительные
                  </button>
                  <button
                    className={`${styles.reviewsFilterButton} ${reviewsFilter === 'negative' ? styles.reviewsFilterButtonActive : ''}`}
                    onClick={() => setReviewsFilter('negative')}
                  >
                    Отрицательные
                  </button>
                </div>
              </div>
              
              <div className={styles.reviewsList}>
                {master.reviews.map((review) => (
                  <div key={review.id} className={styles.reviewCard}>
                    <div className={styles.reviewHeader}>
                      <div className={styles.reviewAuthor}>
                        <img src={review.avatar} alt={review.author} className={styles.reviewAvatar} />
                        <div>
                          <div className={styles.reviewName}>{review.author}</div>
                          <div className={styles.reviewDate}>{review.date}</div>
                        </div>
                      </div>
                      <div className={styles.reviewRating}>
                        {renderStars(review.rating)}
                      </div>
                    </div>
                    <p className={styles.reviewText}>{review.text}</p>
                    <div className={styles.reviewProject}>
                      <FiFolder /> Проект: {review.project}
                    </div>
                  </div>
                ))}
              </div>
              
              <button className={styles.loadMoreButton}>
                Показать ещё отзывы
              </button>
            </section>
          </div>

          {/* Right Column */}
          <div className={styles.rightColumn}>
            {/* Price Card */}
            <div className={styles.priceCard}>
              <h3 className={styles.priceTitle}>Стоимость услуг</h3>
              <div className={styles.priceList}>
                {master.prices.map((item, index) => (
                  <div key={index} className={styles.priceItem}>
                    <span className={styles.priceService}>{item.service}</span>
                    <span className={styles.priceValue}>{item.price}</span>
                  </div>
                ))}
              </div>
              <p className={styles.priceNote}>
                * Точную стоимость мастер рассчитает после замера
              </p>
            </div>

            {/* Contact Card */}
            <div className={styles.contactCard}>
              <h3 className={styles.contactTitle}>Контакты</h3>
              <div className={styles.contactList}>
                <div className={styles.contactItem}>
                  <FiPhone /> {master.contacts.phone}
                </div>
                <div className={styles.contactItem}>
                  <FiMail /> {master.contacts.email}
                </div>
              </div>
              <p className={styles.contactNote}>
                <FiClock /> {master.contacts.responseTime}
              </p>
            </div>

            {/* Guarantee Card */}
            <div className={styles.guaranteeCard}>
              <h3 className={styles.guaranteeTitle}>
                <FiShield /> Гарантии
              </h3>
              <div className={styles.guaranteeList}>
                {master.guarantees.map((item, index) => (
                  <div key={index} className={styles.guaranteeItem}>
                    <FiCheck /> {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Similar Masters */}
            <div className={styles.similarMasters}>
              <h3 className={styles.similarTitle}>Похожие мастера</h3>
              <div className={styles.similarList}>
                {master.similarMasters.map((similar) => (
                  <Link key={similar.id} to={`/masters/${similar.id}`} className={styles.similarItem}>
                    <img src={similar.avatar} alt={similar.name} className={styles.similarAvatar} />
                    <div className={styles.similarInfo}>
                      <div className={styles.similarName}>{similar.name}</div>
                      <div className={styles.similarSpecialty}>{similar.specialty}</div>
                    </div>
                    <div className={styles.similarRating}>
                      <FiStar style={{ fill: '#f39c12' }} /> {similar.rating}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
