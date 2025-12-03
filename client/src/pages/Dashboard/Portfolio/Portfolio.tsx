import { useState } from 'react';
import { 
  FiPlus, 
  FiGrid, 
  FiList,
  FiEdit2,
  FiTrash2,
  FiEye,
  FiHeart,
  FiUpload,
  FiX,
  FiImage
} from 'react-icons/fi';
import { useLanguage } from '../../../context/LanguageContext';
import styles from './Portfolio.module.css';

interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
  images: string[];
  status: 'published' | 'draft' | 'hidden';
  views: number;
  likes: number;
  createdAt: string;
}

export const DashboardPortfolioPage = () => {
  const { t } = useLanguage();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeFilter, setActiveFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  
  const [projects] = useState<Project[]>([
    {
      id: 1,
      title: 'Кухня в современном стиле',
      description: 'Кухонный гарнитур с островом и встроенной техникой. Фасады из МДФ с покрытием эмаль.',
      category: 'Кухни',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
      images: [],
      status: 'published',
      views: 245,
      likes: 32,
      createdAt: '2024-01-15'
    },
    {
      id: 2,
      title: 'Шкаф-купе с зеркальными дверями',
      description: 'Встроенный шкаф-купе во всю стену с зеркальными фасадами и внутренней подсветкой.',
      category: 'Шкафы-купе',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      images: [],
      status: 'published',
      views: 189,
      likes: 24,
      createdAt: '2024-01-10'
    },
    {
      id: 3,
      title: 'Детская мебель на заказ',
      description: 'Комплект мебели для детской: кровать-чердак, рабочий стол и система хранения.',
      category: 'Детская',
      image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800',
      images: [],
      status: 'draft',
      views: 0,
      likes: 0,
      createdAt: '2024-01-08'
    },
    {
      id: 4,
      title: 'Гардеробная комната',
      description: 'Гардеробная система с множеством полок, ящиков и штанг для одежды.',
      category: 'Гардеробные',
      image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800',
      images: [],
      status: 'published',
      views: 156,
      likes: 18,
      createdAt: '2024-01-05'
    },
    {
      id: 5,
      title: 'Офисная мебель для кабинета',
      description: 'Комплект офисной мебели: рабочий стол, тумбы, шкафы для документов.',
      category: 'Офисная',
      image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800',
      images: [],
      status: 'hidden',
      views: 78,
      likes: 8,
      createdAt: '2023-12-20'
    },
    {
      id: 6,
      title: 'Прихожая с банкеткой',
      description: 'Компактная прихожая с зеркалом, вешалкой и банкеткой с ящиками для хранения.',
      category: 'Прихожие',
      image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?w=800',
      images: [],
      status: 'published',
      views: 134,
      likes: 15,
      createdAt: '2023-12-15'
    }
  ]);

  const filters = [
    { id: 'all', label: 'Все проекты' },
    { id: 'published', label: 'Опубликованные' },
    { id: 'draft', label: 'Черновики' },
    { id: 'hidden', label: 'Скрытые' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.status === activeFilter);

  const stats = {
    total: projects.length,
    published: projects.filter(p => p.status === 'published').length,
    totalViews: projects.reduce((sum, p) => sum + p.views, 0),
    totalLikes: projects.reduce((sum, p) => sum + p.likes, 0)
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published': return 'Опубликован';
      case 'draft': return 'Черновик';
      case 'hidden': return 'Скрыт';
      default: return status;
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <h1>{t('dashboard.portfolio')}</h1>
          <p>Управляйте вашими работами и проектами</p>
        </div>
        <button className={styles.addProjectBtn} onClick={() => setShowModal(true)}>
          <FiPlus />
          Добавить проект
        </button>
      </div>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <h3>{stats.total}</h3>
          <p>Всего проектов</p>
        </div>
        <div className={styles.statCard}>
          <h3>{stats.published}</h3>
          <p>Опубликовано</p>
        </div>
        <div className={styles.statCard}>
          <h3>{stats.totalViews}</h3>
          <p>Просмотров</p>
        </div>
        <div className={styles.statCard}>
          <h3>{stats.totalLikes}</h3>
          <p>Лайков</p>
        </div>
      </div>

      <div className={styles.filters}>
        <div className={styles.filterTabs}>
          {filters.map(filter => (
            <button
              key={filter.id}
              className={`${styles.filterTab} ${activeFilter === filter.id ? styles.active : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <div className={styles.viewToggle}>
          <button
            className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.active : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <FiGrid />
          </button>
          <button
            className={`${styles.viewBtn} ${viewMode === 'list' ? styles.active : ''}`}
            onClick={() => setViewMode('list')}
          >
            <FiList />
          </button>
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <div className={`${styles.projectsGrid} ${viewMode === 'list' ? styles.listView : ''}`}>
          {filteredProjects.map(project => (
            <div key={project.id} className={styles.projectCard}>
              <div className={styles.projectImage}>
                <img src={project.image} alt={project.title} />
                <span className={`${styles.projectBadge} ${styles[project.status]}`}>
                  {getStatusBadge(project.status)}
                </span>
                <div className={styles.projectActions}>
                  <button className={`${styles.actionBtn} ${styles.editBtn}`}>
                    <FiEdit2 />
                  </button>
                  <button className={`${styles.actionBtn} ${styles.deleteBtn}`}>
                    <FiTrash2 />
                  </button>
                </div>
              </div>
              <div className={styles.projectContent}>
                <span className={styles.projectCategory}>{project.category}</span>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                <div className={styles.projectMeta}>
                  <div className={styles.projectStats}>
                    <span className={styles.projectStat}>
                      <FiEye /> {project.views}
                    </span>
                    <span className={styles.projectStat}>
                      <FiHeart /> {project.likes}
                    </span>
                  </div>
                  <span className={styles.projectDate}>
                    {new Date(project.createdAt).toLocaleDateString('ru-RU')}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <FiImage />
          </div>
          <h3>Проекты не найдены</h3>
          <p>В выбранной категории пока нет проектов</p>
          <button className={styles.addProjectBtn} onClick={() => setShowModal(true)}>
            <FiPlus />
            Добавить первый проект
          </button>
        </div>
      )}

      {/* Add Project Modal */}
      {showModal && (
        <div className={styles.modal} onClick={() => setShowModal(false)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2>Добавить проект</h2>
              <button className={styles.closeBtn} onClick={() => setShowModal(false)}>
                <FiX />
              </button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.formGroup}>
                <label>Название проекта</label>
                <input type="text" placeholder="Введите название проекта" />
              </div>
              <div className={styles.formGroup}>
                <label>Категория</label>
                <select>
                  <option value="">Выберите категорию</option>
                  <option value="kitchen">Кухни</option>
                  <option value="wardrobe">Шкафы-купе</option>
                  <option value="closet">Гардеробные</option>
                  <option value="children">Детская</option>
                  <option value="office">Офисная</option>
                  <option value="hallway">Прихожие</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Описание</label>
                <textarea placeholder="Опишите проект, использованные материалы и особенности" />
              </div>
              <div className={styles.formGroup}>
                <label>Фотографии</label>
                <label className={styles.imageUpload}>
                  <input type="file" accept="image/*" multiple />
                  <div className={styles.uploadIcon}>
                    <FiUpload />
                  </div>
                  <p>Перетащите фото сюда или <span>выберите файлы</span></p>
                  <small>PNG, JPG до 10 МБ. Рекомендуем минимум 5 фото</small>
                </label>
              </div>
              <div className={styles.formGroup}>
                <label>Статус</label>
                <select>
                  <option value="draft">Черновик</option>
                  <option value="published">Опубликовать сразу</option>
                </select>
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.cancelBtn} onClick={() => setShowModal(false)}>
                Отмена
              </button>
              <button className={styles.submitBtn}>
                Сохранить проект
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
