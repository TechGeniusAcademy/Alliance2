import { useState } from 'react';
import { 
  FiStar,
  FiMessageCircle,
  FiThumbsUp,
  FiFlag,
  FiCornerDownRight,
  FiClipboard
} from 'react-icons/fi';
import { useLanguage } from '../../../context/LanguageContext';
import styles from './Reviews.module.css';

interface Review {
  id: number;
  user: {
    name: string;
    avatar?: string;
  };
  rating: number;
  text: string;
  date: string;
  orderNumber: string;
  orderTitle: string;
  images?: string[];
  response?: string;
  helpful: number;
  isNew: boolean;
}

export const DashboardReviewsPage = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('all');
  const [showResponseForm, setShowResponseForm] = useState<number | null>(null);
  const [responseText, setResponseText] = useState('');

  const [reviews] = useState<Review[]>([
    {
      id: 1,
      user: { name: 'Елена Петрова' },
      rating: 5,
      text: 'Отличная работа! Кухня получилась именно такой, как мы хотели. Мастер очень профессионально подошел к делу, учел все наши пожелания. Материалы качественные, сборка аккуратная. Особенно понравилась работа с подсветкой - выглядит очень стильно. Рекомендую!',
      date: '2024-01-18',
      orderNumber: 'ORD-2024-001',
      orderTitle: 'Кухонный гарнитур',
      images: [
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200',
        'https://images.unsplash.com/photo-1556909190-c948f9f09f1e?w=200'
      ],
      response: 'Спасибо за добрые слова! Было приятно работать с вами. Обращайтесь, если понадобится что-то еще!',
      helpful: 12,
      isNew: false
    },
    {
      id: 2,
      user: { name: 'Сергей Козлов' },
      rating: 5,
      text: 'Заказывал шкаф-купе. Мастер приехал вовремя на замер, все подробно объяснил, предложил несколько вариантов наполнения. Шкаф сделали за 2 недели, как и обещали. Качество отличное, двери открываются плавно. Буду заказывать еще мебель.',
      date: '2024-01-15',
      orderNumber: 'ORD-2024-002',
      orderTitle: 'Шкаф-купе',
      helpful: 8,
      isNew: true
    },
    {
      id: 3,
      user: { name: 'Анна Сидорова' },
      rating: 4,
      text: 'В целом работой довольна. Детская мебель красивая и качественная, ребенку очень нравится. Единственный минус - немного затянули сроки, но мастер предупредил заранее. В итоге все получилось хорошо.',
      date: '2024-01-10',
      orderNumber: 'ORD-2024-003',
      orderTitle: 'Детская мебель',
      images: [
        'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=200'
      ],
      helpful: 5,
      isNew: true
    },
    {
      id: 4,
      user: { name: 'Максим Волков' },
      rating: 5,
      text: 'Профессиональный подход к делу. Офисная мебель сделана качественно, все учтено до мелочей. Рабочий стол с тумбами очень удобный. Шкафы для документов вместительные. Рекомендую мастера!',
      date: '2024-01-05',
      orderNumber: 'ORD-2024-004',
      orderTitle: 'Офисная мебель',
      response: 'Благодарю за отзыв! Рад, что мебель вам понравилась. Успехов в работе!',
      helpful: 3,
      isNew: false
    }
  ]);

  const tabs = [
    { id: 'all', label: 'Все отзывы' },
    { id: 'new', label: 'Новые' },
    { id: 'responded', label: 'С ответом' },
    { id: 'unanswered', label: 'Без ответа' }
  ];

  const filteredReviews = reviews.filter(review => {
    switch (activeTab) {
      case 'new': return review.isNew;
      case 'responded': return !!review.response;
      case 'unanswered': return !review.response;
      default: return true;
    }
  });

  const stats = {
    average: (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1),
    total: reviews.length,
    new: reviews.filter(r => r.isNew).length,
    distribution: [5, 4, 3, 2, 1].map(star => ({
      star,
      count: reviews.filter(r => r.rating === star).length
    }))
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FiStar key={i} className={i < rating ? '' : styles.empty} fill={i < rating ? '#fbbf24' : 'none'} />
    ));
  };

  const handleSubmitResponse = (reviewId: number) => {
    // Here would be the logic to submit the response
    console.log('Submitting response for review', reviewId, responseText);
    setShowResponseForm(null);
    setResponseText('');
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>{t('dashboard.reviews')}</h1>
        <p>Отзывы клиентов о вашей работе</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.highlight}`}>
          <h3>
            <FiStar fill="#fff" />
            {stats.average}
          </h3>
          <p>Средний рейтинг</p>
        </div>
        <div className={styles.statCard}>
          <h3>{stats.total}</h3>
          <p>Всего отзывов</p>
        </div>
        <div className={styles.statCard}>
          <h3>{stats.new}</h3>
          <p>Новых отзывов</p>
        </div>
        <div className={styles.statCard}>
          <h3>Рейтинг</h3>
          <div className={styles.ratingBreakdown}>
            {stats.distribution.map(item => (
              <div key={item.star} className={styles.ratingRow}>
                <span className={styles.ratingLabel}>{item.star}</span>
                <div className={styles.ratingBar}>
                  <div 
                    className={styles.ratingFill} 
                    style={{ width: `${(item.count / stats.total) * 100}%` }}
                  />
                </div>
                <span className={styles.ratingCount}>{item.count}</span>
              </div>
            ))}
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
          </button>
        ))}
      </div>

      {filteredReviews.length > 0 ? (
        <div className={styles.reviewsList}>
          {filteredReviews.map(review => (
            <div key={review.id} className={styles.reviewCard}>
              <div className={styles.reviewHeader}>
                <div className={styles.reviewUser}>
                  <div className={styles.userAvatar}>
                    {review.user.avatar ? (
                      <img src={review.user.avatar} alt={review.user.name} />
                    ) : (
                      review.user.name.charAt(0)
                    )}
                  </div>
                  <div className={styles.userInfo}>
                    <h4>{review.user.name}</h4>
                    <div className={styles.reviewMeta}>
                      <a href="#" className={styles.orderLink}>
                        <FiClipboard /> {review.orderTitle}
                      </a>
                      <span className={styles.reviewDate}>
                        {new Date(review.date).toLocaleDateString('ru-RU')}
                      </span>
                      {review.isNew && (
                        <span className={`${styles.statusBadge} ${styles.new}`}>Новый</span>
                      )}
                      {review.response && (
                        <span className={`${styles.statusBadge} ${styles.responded}`}>Отвечено</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className={styles.reviewRating}>
                  {renderStars(review.rating)}
                  <span>{review.rating}.0</span>
                </div>
              </div>

              <div className={styles.reviewContent}>
                <p className={styles.reviewText}>{review.text}</p>
                {review.images && review.images.length > 0 && (
                  <div className={styles.reviewImages}>
                    {review.images.map((img, idx) => (
                      <div key={idx} className={styles.reviewImage}>
                        <img src={img} alt={`Фото ${idx + 1}`} />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {review.response && (
                <div className={styles.reviewResponse}>
                  <div className={styles.responseHeader}>
                    <FiCornerDownRight />
                    <span>Ваш ответ</span>
                  </div>
                  <p className={styles.responseText}>{review.response}</p>
                </div>
              )}

              {showResponseForm === review.id && (
                <div className={styles.responseForm}>
                  <textarea
                    placeholder="Напишите ваш ответ..."
                    value={responseText}
                    onChange={(e) => setResponseText(e.target.value)}
                  />
                  <div className={styles.responseFormActions}>
                    <button 
                      className={styles.cancelBtn}
                      onClick={() => {
                        setShowResponseForm(null);
                        setResponseText('');
                      }}
                    >
                      Отмена
                    </button>
                    <button 
                      className={styles.submitBtn}
                      onClick={() => handleSubmitResponse(review.id)}
                    >
                      Отправить
                    </button>
                  </div>
                </div>
              )}

              <div className={styles.reviewActions}>
                <div className={styles.actionBtns}>
                  {!review.response && showResponseForm !== review.id && (
                    <button 
                      className={`${styles.actionBtn} ${styles.primary}`}
                      onClick={() => setShowResponseForm(review.id)}
                    >
                      <FiMessageCircle />
                      Ответить
                    </button>
                  )}
                  <button className={styles.actionBtn}>
                    <FiFlag />
                    Пожаловаться
                  </button>
                </div>
                <div className={styles.helpful}>
                  <FiThumbsUp />
                  <span>{review.helpful} человек считают полезным</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <FiStar />
          </div>
          <h3>Отзывы не найдены</h3>
          <p>В выбранной категории пока нет отзывов</p>
        </div>
      )}
    </div>
  );
};
