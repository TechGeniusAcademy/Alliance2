import { Link } from 'react-router-dom';
import { 
  FiChevronRight, 
  FiShield, 
  FiHeart, 
  FiUsers, 
  FiTrendingUp,
  FiArrowRight
} from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import { ROUTES } from '../../constants';
import { Button } from '../../components/ui/Button';
import styles from './About.module.css';

export const AboutPage = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: FiShield,
      title: 'Надёжность',
      text: 'Гарантируем безопасность сделок и качество работы каждого мастера на платформе'
    },
    {
      icon: FiHeart,
      title: 'Забота',
      text: 'Создаём комфортные условия для работы мастеров и заказчиков'
    },
    {
      icon: FiUsers,
      title: 'Сообщество',
      text: 'Объединяем профессионалов мебельной индустрии по всему Казахстану'
    },
    {
      icon: FiTrendingUp,
      title: 'Развитие',
      text: 'Помогаем мастерам расти и находить новые возможности для бизнеса'
    }
  ];

  const timeline = [
    {
      year: '2022',
      title: 'Основание платформы',
      text: 'Запуск ALLIANCE как MVP в Алматы с 50 первыми мастерами'
    },
    {
      year: '2023',
      title: 'Расширение географии',
      text: 'Выход на рынки Астаны, Шымкента и Караганды. 500+ мастеров'
    },
    {
      year: '2024',
      title: 'Национальный охват',
      text: 'Присутствие в 50+ городах Казахстана. 2000+ мастеров на платформе'
    },
    {
      year: '2025',
      title: 'Новые горизонты',
      text: 'Планы по выходу на рынки СНГ и запуск мобильного приложения'
    }
  ];

  const team = [
    {
      name: 'Арман Касымов',
      role: 'CEO & Основатель',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face'
    },
    {
      name: 'Айгуль Нурланова',
      role: 'Операционный директор',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face'
    },
    {
      name: 'Дмитрий Ким',
      role: 'Технический директор',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
    },
    {
      name: 'Мадина Ахметова',
      role: 'Директор по маркетингу',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <nav className={styles.breadcrumbs}>
            <Link to={ROUTES.HOME}>{t('nav.home')}</Link>
            <FiChevronRight className={styles.breadcrumbSeparator} />
            <span>{t('nav.about')}</span>
          </nav>
          <h1 className={styles.heroTitle}>О платформе ALLIANCE</h1>
          <p className={styles.heroSubtitle}>
            Мы создаём пространство, где мастерство встречается с возможностями. 
            Объединяем лучших мебельных специалистов Казахстана с заказчиками, 
            которые ценят качество и индивидуальный подход.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className={styles.mission}>
        <div className={styles.missionContainer}>
          <div className={styles.missionGrid}>
            <div className={styles.missionContent}>
              <span className={styles.missionLabel}>Наша миссия</span>
              <h2 className={styles.missionTitle}>
                Делаем качественную мебель доступной каждому
              </h2>
              <p className={styles.missionText}>
                ALLIANCE создан, чтобы объединить талантливых мебельных мастеров 
                Казахстана с заказчиками, которые ценят качество и индивидуальный подход.
              </p>
              <p className={styles.missionText}>
                Мы верим, что каждый дом заслуживает уникальной мебели, созданной 
                руками профессионалов. Наша платформа упрощает поиск мастера, 
                делает процесс заказа прозрачным и безопасным.
              </p>
            </div>
            <div className={styles.missionImage}>
              <img 
                src="https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=600&h=450&fit=crop" 
                alt="Мебельный мастер за работой"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className={styles.values}>
        <div className={styles.valuesContainer}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Наши ценности</h2>
            <p className={styles.sectionSubtitle}>
              Принципы, которые лежат в основе нашей работы и определяют 
              развитие платформы
            </p>
          </div>
          <div className={styles.valuesGrid}>
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className={styles.valueCard}>
                  <div className={styles.valueIcon}>
                    <Icon />
                  </div>
                  <h3 className={styles.valueTitle}>{value.title}</h3>
                  <p className={styles.valueText}>{value.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className={styles.timeline}>
        <div className={styles.timelineContainer}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>История платформы</h2>
            <p className={styles.sectionSubtitle}>
              Путь от идеи до национальной платформы мебельных мастеров
            </p>
          </div>
          <div className={styles.timelineList}>
            {timeline.map((item, index) => (
              <div key={index} className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <span className={styles.timelineYear}>{item.year}</span>
                  <h3 className={styles.timelineTitle}>{item.title}</h3>
                  <p className={styles.timelineText}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={styles.team}>
        <div className={styles.teamContainer}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Наша команда</h2>
            <p className={styles.sectionSubtitle}>
              Люди, которые делают ALLIANCE лучше каждый день
            </p>
          </div>
          <div className={styles.teamGrid}>
            {team.map((member, index) => (
              <div key={index} className={styles.teamCard}>
                <div className={styles.teamImage}>
                  <img src={member.image} alt={member.name} />
                </div>
                <div className={styles.teamInfo}>
                  <h3 className={styles.teamName}>{member.name}</h3>
                  <p className={styles.teamRole}>{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContainer}>
          <h2 className={styles.ctaTitle}>Присоединяйтесь к ALLIANCE</h2>
          <p className={styles.ctaText}>
            Станьте частью растущего сообщества мебельных профессионалов Казахстана
          </p>
          <div className={styles.ctaButtons}>
            <Button 
              variant="primary" 
              size="large" 
              as={Link} 
              to={ROUTES.MASTERS}
              rightIcon={<FiArrowRight />}
              style={{ backgroundColor: 'white', color: '#8B4513' }}
            >
              Найти мастера
            </Button>
            <Button 
              variant="outline" 
              size="large" 
              as={Link} 
              to={ROUTES.CONTACT}
              rightIcon={<FiArrowRight />}
              style={{ borderColor: 'white', color: 'white' }}
            >
              Связаться с нами
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};
