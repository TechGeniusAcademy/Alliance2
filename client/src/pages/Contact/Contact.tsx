import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiSend,
  FiUpload,
  FiMessageCircle,
  FiHelpCircle,
  FiFileText,
  FiArrowRight,
  FiMap,
  FiInstagram,
  FiFacebook,
  FiYoutube
} from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import styles from './Contact.module.css';

export const ContactPage = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  const offices = [
    {
      city: 'Алматы',
      address: 'ул. Абая 150, БЦ "Алматы Тауэрс", офис 1205',
      phone: '+7 (727) 355-55-55',
      email: 'almaty@alliance.kz'
    },
    {
      city: 'Астана',
      address: 'пр. Мангилик Ел 55/20, БЦ "Астана Плаза", офис 801',
      phone: '+7 (717) 255-55-55',
      email: 'astana@alliance.kz'
    },
    {
      city: 'Шымкент',
      address: 'ул. Тауке хана 45, ТЦ "Мега Плаза", офис 305',
      phone: '+7 (725) 255-55-55',
      email: 'shymkent@alliance.kz'
    }
  ];

  return (
    <div className={styles.contact}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.breadcrumbs}>
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Контакты</span>
          </div>
          
          <h1>Свяжитесь с нами</h1>
          <p>
            Мы всегда рады помочь вам. Выберите удобный способ связи 
            или заполните форму обратной связи.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className={styles.mainContent}>
        <div className={styles.contactGrid}>
          {/* Contact Info */}
          <div className={styles.contactInfo}>
            <div className={styles.infoCard}>
              <h3>Контактная информация</h3>
              
              <div className={styles.infoItems}>
                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <FiPhone />
                  </div>
                  <div className={styles.infoText}>
                    <h4>Телефон</h4>
                    <p>
                      <a href="tel:+77273555555">+7 (727) 355-55-55</a>
                    </p>
                  </div>
                </div>
                
                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <FiMail />
                  </div>
                  <div className={styles.infoText}>
                    <h4>Email</h4>
                    <p>
                      <a href="mailto:info@alliance.kz">info@alliance.kz</a>
                    </p>
                  </div>
                </div>
                
                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <FiMapPin />
                  </div>
                  <div className={styles.infoText}>
                    <h4>Главный офис</h4>
                    <p>г. Алматы, ул. Абая 150, офис 1205</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className={styles.socialLinks}>
                <a href="#" className={styles.socialLink} aria-label="Instagram">
                  <FiInstagram />
                </a>
                <a href="#" className={styles.socialLink} aria-label="Facebook">
                  <FiFacebook />
                </a>
                <a href="#" className={styles.socialLink} aria-label="YouTube">
                  <FiYoutube />
                </a>
                <a href="#" className={styles.socialLink} aria-label="WhatsApp">
                  <FiMessageCircle />
                </a>
              </div>

              {/* Work Hours */}
              <div className={styles.workHours}>
                <div className={styles.workHoursTitle}>
                  <FiClock />
                  Режим работы
                </div>
                <div className={styles.workHoursList}>
                  <div className={styles.workHourItem}>
                    <span>Понедельник - Пятница</span>
                    <span>09:00 - 18:00</span>
                  </div>
                  <div className={styles.workHourItem}>
                    <span>Суббота</span>
                    <span>10:00 - 15:00</span>
                  </div>
                  <div className={`${styles.workHourItem} ${styles.weekend}`}>
                    <span>Воскресенье</span>
                    <span>Выходной</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className={styles.infoCard}>
              <h3>Быстрые действия</h3>
              <div className={styles.quickActions}>
                <Link to="/faq" className={styles.quickAction}>
                  <FiHelpCircle />
                  <span>Частые вопросы</span>
                </Link>
                <Link to="/how-it-works" className={styles.quickAction}>
                  <FiFileText />
                  <span>Как это работает</span>
                </Link>
                <Link to="/pricing" className={styles.quickAction}>
                  <FiFileText />
                  <span>Тарифы</span>
                </Link>
                <a href="#" className={styles.quickAction}>
                  <FiMessageCircle />
                  <span>Онлайн чат</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={styles.contactForm}>
            <h2>Отправить сообщение</h2>
            <p className={styles.formSubtitle}>
              Заполните форму и мы свяжемся с вами в ближайшее время
            </p>
            
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Ваше имя <span>*</span></label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Введите ваше имя"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="email">Email <span>*</span></label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="example@mail.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="phone">Телефон</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+7 (___) ___-__-__"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label htmlFor="subject">Тема обращения <span>*</span></label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Выберите тему</option>
                    <option value="general">Общий вопрос</option>
                    <option value="partnership">Сотрудничество</option>
                    <option value="support">Техническая поддержка</option>
                    <option value="complaint">Жалоба или предложение</option>
                    <option value="press">Для прессы</option>
                  </select>
                </div>
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="message">Сообщение <span>*</span></label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Опишите ваш вопрос или предложение..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className={styles.attachments}>
                <span className={styles.attachLabel}>Прикрепить файлы</span>
                <div className={styles.attachArea}>
                  <FiUpload />
                  <p>Перетащите файлы сюда или нажмите для выбора</p>
                  <span>Максимум 5 файлов по 10 МБ (jpg, png, pdf, doc)</span>
                </div>
              </div>
              
              <button type="submit" className={styles.submitBtn}>
                <FiSend />
                Отправить сообщение
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <section className={styles.mapSection}>
        <div className={styles.mapContainer}>
          <h2>Наше местоположение</h2>
          <div className={styles.mapWrapper}>
            <div className={styles.mapPlaceholder}>
              <FiMap />
              <p>Интерактивная карта будет здесь</p>
            </div>
          </div>
        </div>
      </section>

      {/* Offices Section */}
      <section className={styles.officesSection}>
        <div className={styles.officesContainer}>
          <h2>Наши офисы</h2>
          
          <div className={styles.officesGrid}>
            {offices.map((office, index) => (
              <div key={index} className={styles.officeCard}>
                <h3>
                  <FiMapPin />
                  {office.city}
                </h3>
                <div className={styles.officeDetails}>
                  <div className={styles.officeDetail}>
                    <FiMapPin />
                    <span>{office.address}</span>
                  </div>
                  <div className={styles.officeDetail}>
                    <FiPhone />
                    <a href={`tel:${office.phone.replace(/[^+\d]/g, '')}`}>
                      {office.phone}
                    </a>
                  </div>
                  <div className={styles.officeDetail}>
                    <FiMail />
                    <a href={`mailto:${office.email}`}>{office.email}</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Promo */}
      <section className={styles.faqPromo}>
        <div className={styles.faqPromoContainer}>
          <div className={styles.faqPromoText}>
            <h2>Не нашли ответ на свой вопрос?</h2>
            <p>
              Загляните в раздел часто задаваемых вопросов — 
              возможно, ответ уже там.
            </p>
          </div>
          <Link to="/faq" className={styles.faqPromoBtn}>
            <FiHelpCircle />
            Перейти в FAQ
            <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
};
