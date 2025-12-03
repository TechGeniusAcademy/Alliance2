import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiCheck,
  FiChevronDown,
  FiArrowRight,
  FiPercent,
  FiShield,
  FiClock,
  FiDollarSign,
  FiUsers,
  FiStar,
  FiPhone,
  FiHelpCircle
} from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import styles from './Pricing.module.css';

export const PricingPage = () => {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const commissionTiers = [
    {
      range: 'до 100 000 ₸',
      commission: '10%',
      description: 'Для небольших заказов'
    },
    {
      range: '100 000 - 500 000 ₸',
      commission: '7%',
      description: 'Для средних проектов'
    },
    {
      range: 'от 500 000 ₸',
      commission: '5%',
      description: 'Для крупных заказов'
    }
  ];

  const benefits = [
    {
      icon: <FiShield />,
      title: 'Безопасные сделки',
      description: 'Деньги хранятся на защищённом счёте до завершения работы. Мастер получает оплату только после одобрения заказчиком.'
    },
    {
      icon: <FiPercent />,
      title: 'Прозрачная комиссия',
      description: 'Комиссия снижается с ростом стоимости заказа. Чем крупнее проект — тем меньше комиссия.'
    },
    {
      icon: <FiClock />,
      title: 'Быстрый вывод средств',
      description: 'Выводите заработанные деньги в течение 24 часов на любую банковскую карту или Kaspi.'
    },
    {
      icon: <FiDollarSign />,
      title: 'Без скрытых платежей',
      description: 'Никаких абонентских плат и обязательных подписок. Платите комиссию только при успешной сделке.'
    }
  ];

  const forMasters = [
    'Бесплатная регистрация и размещение профиля',
    'Неограниченное количество работ в портфолио',
    'Отклики на любые заказы без ограничений',
    'Прямое общение с заказчиками',
    'Защита от недобросовестных клиентов',
    'Помощь в разрешении споров'
  ];

  const forClients = [
    'Бесплатное размещение заказов',
    'Доступ к проверенным мастерам',
    'Гарантия качества выполненных работ',
    'Безопасное хранение средств до завершения',
    'Поддержка на всех этапах заказа',
    'Возврат средств при спорах'
  ];

  const stats = [
    { value: '5000+', label: 'Мастеров на платформе' },
    { value: '15 000+', label: 'Выполненных заказов' },
    { value: '98%', label: 'Довольных клиентов' },
    { value: '24/7', label: 'Поддержка' }
  ];

  const faqs = [
    {
      id: 1,
      question: 'Как формируется комиссия?',
      answer: 'Комиссия зависит от суммы заказа: до 100 000 ₸ — 10%, от 100 000 до 500 000 ₸ — 7%, свыше 500 000 ₸ — 5%. Комиссия удерживается только после успешного завершения заказа и одобрения работы заказчиком.'
    },
    {
      id: 2,
      question: 'Когда мастер получает деньги?',
      answer: 'После того как заказчик принял работу и подтвердил завершение заказа, деньги автоматически переводятся мастеру за вычетом комиссии. Вывод доступен в течение 24 часов.'
    },
    {
      id: 3,
      question: 'Как работает безопасная сделка?',
      answer: 'Заказчик вносит предоплату на защищённый счёт ALLIANCE. Мастер видит, что деньги зарезервированы, и приступает к работе. После приёмки работы заказчиком средства переводятся мастеру.'
    },
    {
      id: 4,
      question: 'Что делать при споре между заказчиком и мастером?',
      answer: 'В случае спора обратитесь в службу поддержки. Наши специалисты рассмотрят ситуацию и помогут найти справедливое решение. До разрешения спора деньги остаются на защищённом счёте.'
    },
    {
      id: 5,
      question: 'Есть ли платные функции для мастеров?',
      answer: 'Базовый функционал полностью бесплатен. В будущем планируется добавление опциональных PRO-функций для продвижения профиля, но основной сервис останется бесплатным.'
    },
    {
      id: 6,
      question: 'Как происходит оплата заказа?',
      answer: 'Заказчик может оплатить банковской картой Visa/Mastercard или через Kaspi. Для юридических лиц доступен безналичный расчёт по счёту.'
    }
  ];

  const testimonials = [
    {
      name: 'Алексей Ким',
      role: 'Мастер-мебельщик',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      text: 'За полгода на платформе выполнил более 30 заказов. Безопасная сделка — это главное преимущество, всегда уверен в оплате.'
    },
    {
      name: 'Мария Петрова',
      role: 'Заказчик',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      text: 'Заказывала кухню на заказ. Очень удобно, что деньги защищены до приёмки работы. Мастер сделал всё качественно и в срок.'
    },
    {
      name: 'Мебельная мастерская "Уют"',
      role: 'Компания',
      avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
      text: 'Комиссия окупается за счёт потока заказов. Для крупных проектов 5% — это очень выгодно по сравнению с рекламой.'
    }
  ];

  return (
    <div className={styles.pricing}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.breadcrumbs}>
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Условия и комиссии</span>
          </div>
          
          <h1>Прозрачные условия для всех</h1>
          <p>
            Без абонентской платы и скрытых комиссий. Платите только за успешные сделки.
          </p>

          <div className={styles.heroStats}>
            {stats.map((stat, index) => (
              <div key={index} className={styles.statItem}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commission Section */}
      <section className={styles.commissionSection}>
        <div className={styles.commissionContainer}>
          <div className={styles.sectionHeader}>
            <h2>Комиссия платформы</h2>
            <p>Чем больше сумма заказа — тем ниже комиссия</p>
          </div>

          <div className={styles.commissionGrid}>
            {commissionTiers.map((tier, index) => (
              <div key={index} className={styles.commissionCard}>
                <div className={styles.commissionRange}>{tier.range}</div>
                <div className={styles.commissionRate}>{tier.commission}</div>
                <div className={styles.commissionDesc}>{tier.description}</div>
              </div>
            ))}
          </div>

          <div className={styles.commissionNote}>
            <FiHelpCircle />
            <span>Комиссия удерживается только с мастера после успешного завершения заказа</span>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className={styles.benefitsSection}>
        <div className={styles.benefitsContainer}>
          <div className={styles.sectionHeader}>
            <h2>Почему ALLIANCE?</h2>
            <p>Мы создали платформу, которая защищает интересы обеих сторон</p>
          </div>

          <div className={styles.benefitsGrid}>
            {benefits.map((benefit, index) => (
              <div key={index} className={styles.benefitCard}>
                <div className={styles.benefitIcon}>{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Who Section */}
      <section className={styles.forWhoSection}>
        <div className={styles.forWhoContainer}>
          <div className={styles.forWhoGrid}>
            <div className={styles.forWhoCard}>
              <div className={styles.forWhoHeader}>
                <FiUsers />
                <h3>Для мастеров</h3>
              </div>
              <ul className={styles.forWhoList}>
                {forMasters.map((item, index) => (
                  <li key={index}>
                    <FiCheck />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/register?role=master" className={styles.forWhoBtn}>
                Стать мастером
                <FiArrowRight />
              </Link>
            </div>

            <div className={styles.forWhoCard}>
              <div className={styles.forWhoHeader}>
                <FiStar />
                <h3>Для заказчиков</h3>
              </div>
              <ul className={styles.forWhoList}>
                {forClients.map((item, index) => (
                  <li key={index}>
                    <FiCheck />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/register?role=client" className={styles.forWhoBtnOutline}>
                Разместить заказ
                <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How Payment Works */}
      <section className={styles.paymentSection}>
        <div className={styles.paymentContainer}>
          <div className={styles.sectionHeader}>
            <h2>Как работает безопасная сделка</h2>
            <p>Ваши деньги под защитой на каждом этапе</p>
          </div>

          <div className={styles.paymentSteps}>
            <div className={styles.paymentStep}>
              <div className={styles.stepNumber}>1</div>
              <h4>Заказчик вносит предоплату</h4>
              <p>Деньги поступают на защищённый счёт ALLIANCE и резервируются</p>
            </div>
            <div className={styles.paymentArrow}>→</div>
            <div className={styles.paymentStep}>
              <div className={styles.stepNumber}>2</div>
              <h4>Мастер выполняет работу</h4>
              <p>Мастер видит, что оплата гарантирована, и приступает к выполнению</p>
            </div>
            <div className={styles.paymentArrow}>→</div>
            <div className={styles.paymentStep}>
              <div className={styles.stepNumber}>3</div>
              <h4>Заказчик принимает работу</h4>
              <p>После одобрения деньги переводятся мастеру за вычетом комиссии</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonialsSection}>
        <div className={styles.testimonialsContainer}>
          <div className={styles.sectionHeader}>
            <h2>Отзывы пользователей</h2>
            <p>Что говорят о нас мастера и заказчики</p>
          </div>
          
          <div className={styles.testimonialsGrid}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className={styles.testimonialCard}>
                <div className={styles.testimonialHeader}>
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className={styles.testimonialAvatar}
                  />
                  <div className={styles.testimonialInfo}>
                    <h4>{testimonial.name}</h4>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
                <p className={styles.testimonialText}>"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faqSection}>
        <div className={styles.faqContainer}>
          <div className={styles.sectionHeader}>
            <h2>Частые вопросы</h2>
            <p>Ответы на популярные вопросы о работе платформы</p>
          </div>
          
          <div className={styles.faqList}>
            {faqs.map((faq) => (
              <div 
                key={faq.id} 
                className={`${styles.faqItem} ${openFaq === faq.id ? styles.open : ''}`}
              >
                <button 
                  className={styles.faqHeader}
                  onClick={() => toggleFaq(faq.id)}
                >
                  {faq.question}
                  <FiChevronDown />
                </button>
                {openFaq === faq.id && (
                  <div className={styles.faqBody}>
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <h2>Готовы начать?</h2>
          <p>
            Присоединяйтесь к тысячам мастеров и заказчиков на платформе ALLIANCE
          </p>
          
          <div className={styles.ctaButtons}>
            <Link to="/register" className={styles.ctaBtnPrimary}>
              Зарегистрироваться
              <FiArrowRight />
            </Link>
            <Link to="/contact" className={styles.ctaBtnOutline}>
              <FiPhone />
              Связаться с нами
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
