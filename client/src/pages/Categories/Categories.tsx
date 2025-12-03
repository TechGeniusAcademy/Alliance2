import { Link } from 'react-router-dom';
import { 
  FiChevronRight, 
  FiSearch,
  FiArrowRight,
  FiGrid,
  FiHome,
  FiLayers,
  FiBox,
  FiTarget,
  FiPackage,
  FiCodesandbox,
  FiDroplet,
  FiPenTool,
  FiLayout,
  FiCpu,
  FiTool,
  FiSettings,
  FiScissors,
  FiTrash2
} from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';
import { ROUTES } from '../../constants';
import { Button } from '../../components/ui/Button';
import styles from './Categories.module.css';

export const CategoriesPage = () => {
  const { t } = useLanguage();

  const mainCategories = [
    {
      id: 'kitchen',
      icon: FiGrid,
      name: 'Кухонная мебель',
      description: 'Кухонные гарнитуры, столешницы и островки под заказ',
      count: 380
    },
    {
      id: 'bedroom',
      icon: FiHome,
      name: 'Спальная мебель',
      description: 'Кровати, шкафы, комоды и прикроватные тумбы',
      count: 290
    },
    {
      id: 'living',
      icon: FiLayers,
      name: 'Мебель для гостиной',
      description: 'Стенки, тумбы под ТВ, журнальные столики',
      count: 320
    },
    {
      id: 'office',
      icon: FiBox,
      name: 'Офисная мебель',
      description: 'Рабочие столы, кресла, шкафы и ресепшены',
      count: 180
    },
    {
      id: 'children',
      icon: FiTarget,
      name: 'Детская мебель',
      description: 'Детские кровати, парты, шкафы и игровые зоны',
      count: 150
    },
    {
      id: 'hallway',
      icon: FiPackage,
      name: 'Прихожая',
      description: 'Шкафы, вешалки, обувницы и банкетки',
      count: 130
    },
    {
      id: 'bathroom',
      icon: FiDroplet,
      name: 'Ванная комната',
      description: 'Тумбы под раковину, пеналы и зеркальные шкафы',
      count: 120
    },
    {
      id: 'wardrobe',
      icon: FiCodesandbox,
      name: 'Гардеробные',
      description: 'Системы хранения и гардеробные комнаты под заказ',
      count: 200
    }
  ];

  const designServices = [
    { id: '3d-modeling', icon: FiCpu, name: '3D-моделирование', count: 85 },
    { id: 'drawings', icon: FiLayout, name: 'Чертежи и проекты', count: 70 },
    { id: 'interior', icon: FiPenTool, name: 'Дизайн интерьеров', count: 95 },
    { id: 'materials', icon: FiLayers, name: 'Подбор материалов', count: 60 }
  ];

  const repairServices = [
    { id: 'assembly', icon: FiTool, name: 'Сборка мебели', count: 320 },
    { id: 'restoration', icon: FiSettings, name: 'Реставрация', count: 110 },
    { id: 'repair', icon: FiSettings, name: 'Ремонт мебели', count: 150 },
    { id: 'upholstery', icon: FiScissors, name: 'Перетяжка мебели', count: 90 },
    { id: 'removal', icon: FiTrash2, name: 'Демонтаж и вывоз', count: 80 }
  ];

  const popularTags = [
    'Шкаф-купе на заказ',
    'Кухня под заказ',
    'Ремонт дивана',
    'Сборка IKEA',
    'Детская кровать',
    'Офисный стол',
    'Гардеробная комната',
    'Угловой диван',
    'Тумба под ТВ',
    'Прихожая на заказ',
    'Барная стойка',
    'Кровать с подъёмным механизмом'
  ];

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <nav className={styles.breadcrumbs}>
            <Link to={ROUTES.HOME}>{t('nav.home')}</Link>
            <FiChevronRight className={styles.breadcrumbSeparator} />
            <span>{t('nav.categories')}</span>
          </nav>
          <h1 className={styles.heroTitle}>Категории услуг</h1>
          <p className={styles.heroSubtitle}>
            Полный спектр мебельных услуг от проверенных профессионалов
          </p>
          <div className={styles.search}>
            <FiSearch className={styles.searchIcon} />
            <input 
              type="text" 
              className={styles.searchInput}
              placeholder="Поиск по категориям..."
            />
          </div>
        </div>
      </section>

      {/* Main Categories */}
      <section className={styles.categorySection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Производство мебели</h2>
            <p className={styles.sectionSubtitle}>Изготовление мебели на заказ по вашим размерам и дизайну</p>
          </div>
          <div className={styles.categoryGrid}>
            {mainCategories.map((category) => {
              const Icon = category.icon;
              return (
                <Link 
                  key={category.id}
                  to={`${ROUTES.CATEGORIES}/${category.id}`}
                  className={styles.categoryCard}
                >
                  <div className={styles.categoryIcon}>
                    <Icon />
                  </div>
                  <h3 className={styles.categoryName}>{category.name}</h3>
                  <p className={styles.categoryDescription}>{category.description}</p>
                  <div className={styles.categoryMeta}>
                    <span className={styles.categoryCount}>{category.count}+ мастеров</span>
                    <div className={styles.categoryArrow}>
                      <FiArrowRight />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Design Services */}
      <section className={styles.categorySection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Дизайн и проектирование</h2>
            <p className={styles.sectionSubtitle}>Профессиональная разработка проектов и визуализация</p>
          </div>
          <div className={styles.serviceGrid}>
            {designServices.map((service) => {
              const Icon = service.icon;
              return (
                <Link 
                  key={service.id}
                  to={`${ROUTES.CATEGORIES}/${service.id}`}
                  className={styles.serviceCard}
                >
                  <div className={styles.serviceIcon}>
                    <Icon />
                  </div>
                  <div className={styles.serviceInfo}>
                    <div className={styles.serviceName}>{service.name}</div>
                    <div className={styles.serviceCount}>{service.count}+ мастеров</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Repair Services */}
      <section className={styles.categorySection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Сервис и ремонт</h2>
            <p className={styles.sectionSubtitle}>Сборка, ремонт, реставрация и обслуживание мебели</p>
          </div>
          <div className={styles.serviceGrid}>
            {repairServices.map((service) => {
              const Icon = service.icon;
              return (
                <Link 
                  key={service.id}
                  to={`${ROUTES.CATEGORIES}/${service.id}`}
                  className={styles.serviceCard}
                >
                  <div className={styles.serviceIcon}>
                    <Icon />
                  </div>
                  <div className={styles.serviceInfo}>
                    <div className={styles.serviceName}>{service.name}</div>
                    <div className={styles.serviceCount}>{service.count}+ мастеров</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Tags */}
      <section className={styles.tagsSection}>
        <div className={styles.container}>
          <div className={styles.tagsHeader}>
            <h2 className={styles.tagsTitle}>Популярные запросы</h2>
            <p className={styles.tagsSubtitle}>Часто ищут на платформе</p>
          </div>
          <div className={styles.tagsList}>
            {popularTags.map((tag, index) => (
              <Link 
                key={index}
                to={`${ROUTES.MASTERS}?search=${encodeURIComponent(tag)}`}
                className={styles.tag}
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <h2 className={styles.ctaTitle}>Не нашли нужную категорию?</h2>
          <p className={styles.ctaText}>
            Создайте заказ с описанием вашей задачи, и мастера сами найдут вас
          </p>
          <Button 
            variant="primary" 
            size="large" 
            as={Link} 
            to={ROUTES.ORDERS}
            rightIcon={<FiArrowRight />}
            style={{ backgroundColor: 'white', color: '#8B4513' }}
          >
            Создать заказ бесплатно
          </Button>
        </div>
      </section>
    </>
  );
};
