import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiChevronRight, 
  FiChevronDown,
  FiEdit3,
  FiInbox,
  FiUserCheck,
  FiFileText,
  FiCheckCircle,
  FiUser,
  FiBriefcase,
  FiSend,
  FiTool,
  FiDollarSign,
  FiLock,
  FiShield,
  FiHeadphones,
  FiAlertCircle,
  FiArrowRight
} from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import { ROUTES } from '../../constants';
import { Button } from '../../components/ui/Button';
import styles from './HowItWorks.module.css';

type UserType = 'customer' | 'master';

export const HowItWorksPage = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<UserType>('customer');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const customerSteps = [
    {
      number: 1,
      icon: FiEdit3,
      title: 'Опишите свой проект',
      description: 'Заполните форму: опишите, какую мебель хотите, загрузите фото или эскизы, укажите размеры, материалы и бюджет.',
      tip: 'Чем подробнее описание — тем точнее будут предложения от мастеров',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&h=450&fit=crop'
    },
    {
      number: 2,
      icon: FiInbox,
      title: 'Получите предложения',
      description: 'В течение 24 часов вы получите предложения от заинтересованных мастеров с ценами, сроками и примерами работ.',
      tip: 'Обычно поступает 5-15 откликов на заявку',
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=450&fit=crop'
    },
    {
      number: 3,
      icon: FiUserCheck,
      title: 'Выберите мастера',
      description: 'Изучите профили мастеров, их портфолио, отзывы и рейтинги. Свяжитесь через чат, обсудите детали.',
      tip: 'Обращайте внимание на отзывы по похожим проектам',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=450&fit=crop'
    },
    {
      number: 4,
      icon: FiFileText,
      title: 'Оформите сделку',
      description: 'Согласуйте финальную стоимость, сроки и условия. Создайте безопасную сделку с предоплатой через платформу.',
      tip: 'Средства замораживаются до приёмки работы',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&h=450&fit=crop'
    },
    {
      number: 5,
      icon: FiCheckCircle,
      title: 'Примите работу',
      description: 'Следите за прогрессом, получайте фотоотчёты. После завершения примите работу и подтвердите оплату.',
      tip: 'У вас есть 3 дня на проверку и приёмку',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=450&fit=crop'
    }
  ];

  const masterSteps = [
    {
      number: 1,
      icon: FiUser,
      title: 'Создайте профиль',
      description: 'Заполните профессиональную информацию, загрузите портфолио работ и пройдите верификацию.',
      tip: 'Верифицированные мастера получают на 40% больше заказов',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=450&fit=crop'
    },
    {
      number: 2,
      icon: FiBriefcase,
      title: 'Найдите заказы',
      description: 'Просматривайте ленту заказов, настройте фильтры и уведомления, получайте подходящие заявки.',
      tip: 'Настройте уведомления по нужным категориям',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=450&fit=crop'
    },
    {
      number: 3,
      icon: FiSend,
      title: 'Откликнитесь на заказ',
      description: 'Отправьте персонализированное предложение, укажите цену и сроки, приложите релевантные работы из портфолио.',
      tip: 'Персонализированные отклики выбирают в 3 раза чаще',
      image: 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?w=600&h=450&fit=crop'
    },
    {
      number: 4,
      icon: FiTool,
      title: 'Выполните работу',
      description: 'Согласуйте детали с заказчиком, отправляйте фотоотчёты о прогрессе, соблюдайте сроки и договорённости.',
      tip: 'Регулярные отчёты повышают доверие заказчика',
      image: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=600&h=450&fit=crop'
    },
    {
      number: 5,
      icon: FiDollarSign,
      title: 'Получите оплату',
      description: 'После приёмки деньги переводятся на ваш счёт. Получите отзыв и повысьте рейтинг.',
      tip: 'Деньги поступают в течение 24 часов после приёмки',
      image: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=600&h=450&fit=crop'
    }
  ];

  const securityFeatures = [
    {
      icon: FiLock,
      title: 'Безопасная оплата',
      text: 'Деньги замораживаются на счёте платформы до приёмки работы заказчиком'
    },
    {
      icon: FiShield,
      title: 'Гарантия возврата',
      text: 'При спорах мы выступаем арбитром и защищаем интересы обеих сторон'
    },
    {
      icon: FiHeadphones,
      title: 'Поддержка 24/7',
      text: 'Команда поддержки поможет решить любую проблему в любое время'
    }
  ];

  const faqItems = [
    {
      question: 'Сколько стоит размещение заказа?',
      answer: 'Размещение заказа на платформе абсолютно бесплатно. Вы не платите никаких комиссий при создании заявки.'
    },
    {
      question: 'Какая комиссия платформы?',
      answer: 'Комиссия платформы составляет 10% от суммы сделки и взимается с мастера после успешного завершения заказа.'
    },
    {
      question: 'Как происходит оплата?',
      answer: 'Заказчик вносит предоплату на счёт платформы. Деньги замораживаются и переводятся мастеру только после приёмки работы.'
    },
    {
      question: 'Что делать при споре?',
      answer: 'При возникновении спора свяжитесь со службой поддержки. Мы рассмотрим ситуацию и примем справедливое решение в течение 48 часов.'
    }
  ];

  const steps = activeTab === 'customer' ? customerSteps : masterSteps;

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <nav className={styles.breadcrumbs}>
            <Link to={ROUTES.HOME}>{t('nav.home')}</Link>
            <FiChevronRight className={styles.breadcrumbSeparator} />
            <span>{t('nav.howItWorks')}</span>
          </nav>
          <h1 className={styles.heroTitle}>Как работает ALLIANCE</h1>
          <p className={styles.heroSubtitle}>
            Простой и прозрачный процесс от заявки до готового результата
          </p>
          <div className={styles.tabs}>
            <button 
              className={`${styles.tab} ${activeTab === 'customer' ? styles.active : ''}`}
              onClick={() => setActiveTab('customer')}
            >
              Я заказчик
            </button>
            <button 
              className={`${styles.tab} ${activeTab === 'master' ? styles.active : ''}`}
              onClick={() => setActiveTab('master')}
            >
              Я мастер
            </button>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className={styles.steps}>
        <div className={styles.stepsContainer}>
          <div className={styles.stepsList}>
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className={styles.step}>
                  <div className={styles.stepContent}>
                    <div className={styles.stepNumber}>{step.number}</div>
                    <h2 className={styles.stepTitle}>{step.title}</h2>
                    <p className={styles.stepDescription}>{step.description}</p>
                    <div className={styles.stepTip}>
                      <FiAlertCircle />
                      <span>{step.tip}</span>
                    </div>
                  </div>
                  <div className={styles.stepImage}>
                    <img src={step.image} alt={step.title} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className={styles.security}>
        <div className={styles.securityContainer}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Безопасность сделок</h2>
            <p className={styles.sectionSubtitle}>
              Мы защищаем интересы заказчиков и мастеров на каждом этапе
            </p>
          </div>
          <div className={styles.securityGrid}>
            {securityFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className={styles.securityCard}>
                  <div className={styles.securityIcon}>
                    <Icon />
                  </div>
                  <h3 className={styles.securityTitle}>{feature.title}</h3>
                  <p className={styles.securityText}>{feature.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faq}>
        <div className={styles.faqContainer}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Частые вопросы</h2>
            <p className={styles.sectionSubtitle}>
              Ответы на популярные вопросы о работе платформы
            </p>
          </div>
          <div className={styles.faqList}>
            {faqItems.map((item, index) => (
              <div 
                key={index} 
                className={`${styles.faqItem} ${openFaq === index ? styles.open : ''}`}
              >
                <button 
                  className={styles.faqQuestion}
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  {item.question}
                  <FiChevronDown />
                </button>
                {openFaq === index && (
                  <div className={styles.faqAnswer}>
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className={styles.faqMore}>
            <Button 
              variant="outline" 
              as={Link} 
              to={ROUTES.FAQ}
              rightIcon={<FiArrowRight />}
            >
              Все вопросы
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContainer}>
          <div className={styles.ctaGrid}>
            <div className={`${styles.ctaCard} ${styles.customer}`}>
              <h3 className={styles.ctaCardTitle}>Готовы попробовать?</h3>
              <p className={styles.ctaCardText}>
                Создайте свой первый заказ и получите предложения от лучших мастеров
              </p>
              <Button 
                variant="primary" 
                size="large" 
                as={Link} 
                to={ROUTES.ORDERS}
                rightIcon={<FiArrowRight />}
                style={{ backgroundColor: 'white', color: '#1A365D' }}
              >
                Создать заказ
              </Button>
            </div>
            <div className={`${styles.ctaCard} ${styles.master}`}>
              <h3 className={styles.ctaCardTitle}>Хотите получать заказы?</h3>
              <p className={styles.ctaCardText}>
                Зарегистрируйтесь как мастер и начните находить клиентов уже сегодня
              </p>
              <Button 
                variant="primary" 
                size="large" 
                as={Link} 
                to={ROUTES.MASTERS}
                rightIcon={<FiArrowRight />}
                style={{ backgroundColor: 'white', color: '#8B4513' }}
              >
                Стать мастером
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
