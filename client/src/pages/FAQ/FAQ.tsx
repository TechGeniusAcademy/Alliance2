import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiSearch,
  FiChevronDown,
  FiArrowRight,
  FiUsers,
  FiBriefcase,
  FiCreditCard,
  FiShield,
  FiSettings,
  FiHelpCircle,
  FiMail,
  FiMessageCircle,
  FiPhone
} from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import styles from './FAQ.module.css';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

interface FAQCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  count: number;
  questions: FAQItem[];
}

export const FAQPage = () => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('general');
  const [openQuestions, setOpenQuestions] = useState<number[]>([]);

  const toggleQuestion = (id: number) => {
    setOpenQuestions(prev => 
      prev.includes(id) 
        ? prev.filter(q => q !== id) 
        : [...prev, id]
    );
  };

  const faqCategories: FAQCategory[] = [
    {
      id: 'general',
      title: 'Общие вопросы',
      icon: <FiHelpCircle />,
      count: 6,
      questions: [
        {
          id: 1,
          question: 'Что такое платформа ALLIANCE?',
          answer: 'ALLIANCE — это профессиональная платформа, которая объединяет мастеров мебельного дела и заказчиков. Мы помогаем найти надежных исполнителей для любых мебельных проектов: от изготовления кухонных гарнитуров до реставрации антикварной мебели.'
        },
        {
          id: 2,
          question: 'Как работает платформа?',
          answer: 'Заказчики публикуют свои проекты или ищут мастеров в каталоге. Мастера откликаются на заказы или получают прямые обращения. После согласования деталей и условий, мастер выполняет работу, а заказчик оставляет отзыв.'
        },
        {
          id: 3,
          question: 'Платформа работает по всему Казахстану?',
          answer: 'Да, ALLIANCE работает во всех крупных городах Казахстана: Алматы, Астана, Шымкент, Караганда, Актобе и других. Мы постоянно расширяем географию и добавляем новых мастеров.'
        },
        {
          id: 4,
          question: 'Нужно ли платить за регистрацию?',
          answer: 'Регистрация на платформе бесплатна как для заказчиков, так и для мастеров. Мастера могут использовать базовый функционал бесплатно, а для расширенных возможностей доступны PRO-тарифы.'
        },
        {
          id: 5,
          question: 'На каких языках работает платформа?',
          answer: 'Платформа доступна на трёх языках: казахском, русском и английском. Вы можете переключить язык в любой момент через меню в шапке сайта.'
        },
        {
          id: 6,
          question: 'Как связаться с поддержкой?',
          answer: 'Вы можете связаться с нашей службой поддержки по телефону +7 (727) 355-55-55, по email info@alliance.kz или через онлайн-чат на сайте. Мы работаем с понедельника по пятницу с 9:00 до 18:00.'
        }
      ]
    },
    {
      id: 'customers',
      title: 'Для заказчиков',
      icon: <FiUsers />,
      count: 5,
      questions: [
        {
          id: 7,
          question: 'Как разместить заказ на платформе?',
          answer: 'Для размещения заказа:\n1. Зарегистрируйтесь или войдите в аккаунт\n2. Нажмите кнопку "Создать заказ"\n3. Опишите проект: тип мебели, размеры, материалы, сроки\n4. Укажите бюджет и город\n5. Опубликуйте заказ и ждите откликов от мастеров'
        },
        {
          id: 8,
          question: 'Как выбрать надежного мастера?',
          answer: 'При выборе мастера обращайте внимание на: рейтинг и отзывы от других заказчиков, портфолио выполненных работ, наличие верификации профиля, опыт работы и специализацию. Также рекомендуем пообщаться с мастером перед принятием решения.'
        },
        {
          id: 9,
          question: 'Как происходит оплата за работу?',
          answer: 'Оплата производится напрямую между заказчиком и мастером. Рекомендуем использовать поэтапную оплату: предоплата за материалы, промежуточный платеж и окончательный расчет после приемки работы. Все договоренности фиксируйте в переписке на платформе.'
        },
        {
          id: 10,
          question: 'Что делать, если возник спор с мастером?',
          answer: 'В случае спора: 1) Попробуйте решить вопрос напрямую с мастером. 2) Если не удалось — обратитесь в службу поддержки ALLIANCE. 3) Мы рассмотрим ситуацию и поможем найти решение. Важно: сохраняйте всю переписку и документы.'
        },
        {
          id: 11,
          question: 'Могу ли я отменить заказ?',
          answer: 'Да, вы можете отменить заказ до начала работ без каких-либо санкций. Если работа уже начата, условия отмены обсуждаются индивидуально с мастером. Рекомендуем заранее обговорить условия отмены при согласовании заказа.'
        }
      ]
    },
    {
      id: 'masters',
      title: 'Для мастеров',
      icon: <FiBriefcase />,
      count: 5,
      questions: [
        {
          id: 12,
          question: 'Как стать мастером на платформе?',
          answer: 'Чтобы стать мастером:\n1. Зарегистрируйтесь на платформе\n2. Заполните профиль: укажите специализацию, опыт, город\n3. Загрузите фотографии своих работ в портфолио\n4. Пройдите верификацию для повышения доверия\n5. Начните откликаться на заказы или ждите прямых обращений'
        },
        {
          id: 13,
          question: 'Что такое верификация мастера?',
          answer: 'Верификация — это подтверждение вашей личности и профессиональной квалификации. Проверенные мастера получают специальный значок в профиле, что повышает доверие заказчиков. Для верификации нужно предоставить документы и пройти проверку.'
        },
        {
          id: 14,
          question: 'Какая комиссия платформы?',
          answer: 'Базовое использование платформы бесплатно. Для доступа к расширенным функциям (приоритетное размещение, аналитика, расширенный профиль) доступны PRO-тарифы от 5 000 ₸/месяц. Комиссия с заказов не взимается.'
        },
        {
          id: 15,
          question: 'Как увеличить количество заказов?',
          answer: 'Советы для привлечения клиентов:\n• Заполните профиль на 100%\n• Регулярно обновляйте портфолио\n• Быстро отвечайте на сообщения\n• Собирайте положительные отзывы\n• Рассмотрите PRO-тариф для приоритетного размещения'
        },
        {
          id: 16,
          question: 'Как получить больше положительных отзывов?',
          answer: 'Качественная работа — основа хороших отзывов. Также важно: общаться вежливо и профессионально, соблюдать сроки, информировать о ходе работы, решать проблемы оперативно. После завершения проекта вежливо попросите заказчика оставить отзыв.'
        }
      ]
    },
    {
      id: 'payments',
      title: 'Оплата и тарифы',
      icon: <FiCreditCard />,
      count: 4,
      questions: [
        {
          id: 17,
          question: 'Какие тарифы доступны для мастеров?',
          answer: 'Доступны три тарифа:\n• Бесплатный: базовый профиль, до 5 работ в портфолио, 10 откликов/месяц\n• PRO (9 900 ₸/мес): расширенный профиль, безлимитное портфолио, приоритет в выдаче\n• Business (19 900 ₸/мес): всё из PRO + аналитика, персональный менеджер, продвижение'
        },
        {
          id: 18,
          question: 'Какие способы оплаты поддерживаются?',
          answer: 'Для оплаты тарифов принимаются: банковские карты Visa/Mastercard, Kaspi перевод, банковский перевод для юридических лиц. Оплата автоматически продлевается ежемесячно, отменить можно в любой момент.'
        },
        {
          id: 19,
          question: 'Можно ли получить возврат средств?',
          answer: 'Да, в течение 7 дней после оплаты вы можете запросить полный возврат средств, если не воспользовались платными функциями. Для этого обратитесь в службу поддержки.'
        },
        {
          id: 20,
          question: 'Есть ли скидки при оплате за год?',
          answer: 'Да, при оплате годового тарифа вы получаете скидку 20%. Это значит, что PRO-тариф обойдется в 95 000 ₸/год вместо 118 800 ₸, а Business — в 191 000 ₸/год вместо 238 800 ₸.'
        }
      ]
    },
    {
      id: 'security',
      title: 'Безопасность',
      icon: <FiShield />,
      count: 4,
      questions: [
        {
          id: 21,
          question: 'Как защищены мои личные данные?',
          answer: 'Мы серьезно относимся к защите данных. Все персональные данные хранятся на защищенных серверах, передача данных шифруется по протоколу SSL. Мы не передаем ваши данные третьим лицам без вашего согласия.'
        },
        {
          id: 22,
          question: 'Как проверяются мастера на платформе?',
          answer: 'Верифицированные мастера проходят проверку: подтверждение личности по документам, проверка контактных данных, оценка портфолио. Также мы отслеживаем отзывы и жалобы, блокируя недобросовестных исполнителей.'
        },
        {
          id: 23,
          question: 'Что делать при подозрительной активности?',
          answer: 'Если вы заметили подозрительную активность (мошенничество, спам, неадекватное поведение), немедленно сообщите нам через кнопку "Пожаловаться" в профиле пользователя или напишите в поддержку. Мы оперативно рассмотрим обращение.'
        },
        {
          id: 24,
          question: 'Могу ли я удалить свой аккаунт?',
          answer: 'Да, вы можете удалить аккаунт в настройках профиля. При удалении все ваши данные будут безвозвратно удалены в течение 30 дней. Активные заказы необходимо завершить или отменить перед удалением.'
        }
      ]
    },
    {
      id: 'technical',
      title: 'Технические вопросы',
      icon: <FiSettings />,
      count: 4,
      questions: [
        {
          id: 25,
          question: 'Почему не приходят уведомления?',
          answer: 'Проверьте настройки уведомлений в профиле и убедитесь, что email-уведомления включены. Также проверьте папку "Спам" в вашей почте. Если проблема сохраняется — обратитесь в поддержку.'
        },
        {
          id: 26,
          question: 'Как восстановить пароль?',
          answer: 'На странице входа нажмите "Забыли пароль?", введите email, указанный при регистрации. Вы получите письмо со ссылкой для сброса пароля. Ссылка действительна 24 часа.'
        },
        {
          id: 27,
          question: 'Какие браузеры поддерживаются?',
          answer: 'Платформа работает во всех современных браузерах: Google Chrome, Mozilla Firefox, Safari, Microsoft Edge. Рекомендуем использовать последние версии браузеров для лучшей производительности.'
        },
        {
          id: 28,
          question: 'Есть ли мобильное приложение?',
          answer: 'Мобильное приложение находится в разработке и будет доступно в 2025 году. Пока вы можете использовать мобильную версию сайта, которая адаптирована для смартфонов и планшетов.'
        }
      ]
    }
  ];

  const popularQuestions = [
    'Что такое платформа ALLIANCE?',
    'Как разместить заказ на платформе?',
    'Как стать мастером на платформе?',
    'Какие тарифы доступны для мастеров?',
    'Как выбрать надежного мастера?',
    'Как защищены мои личные данные?'
  ];

  const currentCategory = faqCategories.find(c => c.id === activeCategory);

  return (
    <div className={styles.faq}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.breadcrumbs}>
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>FAQ</span>
          </div>
          
          <h1>Часто задаваемые вопросы</h1>
          <p>
            Найдите ответы на популярные вопросы о работе платформы ALLIANCE
          </p>
          
          <div className={styles.heroSearch}>
            <FiSearch />
            <input
              type="text"
              placeholder="Поиск по вопросам..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Categories */}
        <div className={styles.categories}>
          {faqCategories.map((cat) => (
            <button
              key={cat.id}
              className={`${styles.categoryBtn} ${activeCategory === cat.id ? styles.active : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.icon}
              {cat.title}
            </button>
          ))}
        </div>

        <div className={styles.faqGrid}>
          {/* Sidebar */}
          <div className={styles.sidebar}>
            <div className={styles.sidebarCard}>
              <h3>Категории</h3>
              <nav className={styles.sidebarNav}>
                {faqCategories.map((cat) => (
                  <button
                    key={cat.id}
                    className={`${styles.sidebarLink} ${activeCategory === cat.id ? styles.active : ''}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {cat.icon}
                    {cat.title}
                    <span>{cat.count}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className={`${styles.sidebarCard} ${styles.supportCard}`}>
              <h3>Не нашли ответ?</h3>
              <p>Свяжитесь с нашей службой поддержки, и мы поможем решить ваш вопрос.</p>
              <Link to="/contact" className={styles.supportBtn}>
                <FiMail />
                Написать нам
              </Link>
            </div>
          </div>

          {/* FAQ Content */}
          <div className={styles.faqContent}>
            {currentCategory && (
              <div className={styles.categorySection}>
                <div className={styles.categoryHeader}>
                  <div className={styles.categoryIcon}>
                    {currentCategory.icon}
                  </div>
                  <div className={styles.categoryTitle}>
                    <h2>{currentCategory.title}</h2>
                    <span>{currentCategory.count} вопросов</span>
                  </div>
                </div>

                <div className={styles.accordion}>
                  {currentCategory.questions.map((item) => (
                    <div
                      key={item.id}
                      className={`${styles.accordionItem} ${openQuestions.includes(item.id) ? styles.open : ''}`}
                    >
                      <button
                        className={styles.accordionHeader}
                        onClick={() => toggleQuestion(item.id)}
                      >
                        {item.question}
                        <FiChevronDown />
                      </button>
                      {openQuestions.includes(item.id) && (
                        <div className={styles.accordionBody}>
                          {item.answer.split('\n').map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Popular Questions */}
      <section className={styles.popularSection}>
        <div className={styles.popularContainer}>
          <h2>Популярные вопросы</h2>
          <div className={styles.popularGrid}>
            {popularQuestions.map((question, index) => (
              <button key={index} className={styles.popularItem}>
                <span className={styles.popularNumber}>{index + 1}</span>
                <div className={styles.popularText}>
                  <span>{question}</span>
                </div>
                <FiArrowRight />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Still Need Help */}
      <section className={styles.helpSection}>
        <div className={styles.helpContainer}>
          <h2>Остались вопросы?</h2>
          <p>Выберите удобный способ связи с нашей командой поддержки</p>
          
          <div className={styles.helpOptions}>
            <Link to="/contact" className={styles.helpOption}>
              <div className={styles.helpIcon}>
                <FiMail />
              </div>
              <h3>Написать нам</h3>
              <p>Отправьте сообщение через форму обратной связи</p>
              <span className={styles.helpLink}>
                Перейти <FiArrowRight />
              </span>
            </Link>
            
            <a href="tel:+77273555555" className={styles.helpOption}>
              <div className={styles.helpIcon}>
                <FiPhone />
              </div>
              <h3>Позвонить</h3>
              <p>+7 (727) 355-55-55<br />Пн-Пт: 9:00 - 18:00</p>
              <span className={styles.helpLink}>
                Позвонить <FiArrowRight />
              </span>
            </a>
            
            <a href="#" className={styles.helpOption}>
              <div className={styles.helpIcon}>
                <FiMessageCircle />
              </div>
              <h3>Онлайн чат</h3>
              <p>Получите ответ в режиме реального времени</p>
              <span className={styles.helpLink}>
                Открыть чат <FiArrowRight />
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
