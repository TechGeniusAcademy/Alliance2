import { useState } from 'react';
import { 
  FiCamera, 
  FiTrash2, 
  FiUser, 
  FiMail, 
  FiPhone, 
  FiMapPin,
  FiBriefcase,
  FiLink,
  FiInstagram,
  FiGlobe,
  FiShield,
  FiCheck,
  FiPlus,
  FiX,
  FiSave,
  FiAlertCircle
} from 'react-icons/fi';
import { useLanguage } from '../../../context/LanguageContext';
import { useAuth } from '../../../context/AuthContext';
import styles from './Profile.module.css';

export const DashboardProfilePage = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  
  const [showSuccess, setShowSuccess] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  
  // Form state
  const [formData, setFormData] = useState({
    firstName: user?.firstName || 'Алексей',
    lastName: user?.lastName || 'Иванов',
    email: user?.email || 'aleksey.ivanov@email.com',
    phone: '+7 (777) 123-45-67',
    city: 'Алматы',
    district: 'Бостандыкский район',
    bio: 'Профессиональный мастер по изготовлению мебели с 10-летним опытом. Специализируюсь на корпусной мебели и кухнях на заказ. Использую только качественные материалы и фурнитуру европейских производителей.',
    specialization: 'Корпусная мебель',
    experience: '10',
    instagram: '@master_mebel_almaty',
    telegram: '@aleksey_mebel',
    whatsapp: '+77771234567',
    website: 'www.mebelmaster.kz'
  });

  const [skills, setSkills] = useState([
    'Корпусная мебель',
    'Кухни на заказ',
    'Шкафы-купе',
    'Гардеробные',
    'Офисная мебель',
    'Детская мебель'
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills(prev => [...prev, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(prev => prev.filter(skill => skill !== skillToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate save
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>{t('dashboard.profile')}</h1>
        <p className={styles.subtitle}>Управляйте вашей личной информацией и настройками профиля</p>
      </div>

      {showSuccess && (
        <div className={styles.successMessage}>
          <FiCheck />
          <span>Профиль успешно обновлен!</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Avatar Section */}
        <div className={styles.avatarSection}>
          <div className={styles.avatarContent}>
            <div className={styles.avatar}>
              {user?.avatar ? (
                <img src={user.avatar} alt="Avatar" className={styles.avatarImage} />
              ) : (
                <div className={styles.avatarPlaceholder}>
                  {formData.firstName.charAt(0)}
                </div>
              )}
              <label className={styles.avatarUpload}>
                <FiCamera />
                <input type="file" accept="image/*" />
              </label>
            </div>
            <div className={styles.avatarInfo}>
              <h3>{formData.firstName} {formData.lastName}</h3>
              <p>Рекомендуемый размер: 300x300 пикселей. Максимум 5 МБ. JPG, PNG или GIF.</p>
              <div className={styles.avatarActions}>
                <button type="button" className={styles.uploadBtn}>
                  <FiCamera />
                  Загрузить фото
                </button>
                <button type="button" className={styles.removeBtn}>
                  <FiTrash2 />
                  Удалить
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Info */}
        <div className={styles.formSection}>
          <h2><FiUser /> Личная информация</h2>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label>Имя <span className={styles.required}>*</span></label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>Фамилия <span className={styles.required}>*</span></label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>Email <span className={styles.required}>*</span></label>
              <div className={styles.inputWithIcon}>
                <FiMail />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className={styles.formGroup}>
              <label>Телефон <span className={styles.required}>*</span></label>
              <div className={styles.inputWithIcon}>
                <FiPhone />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className={styles.formGroup}>
              <label>Город</label>
              <div className={styles.inputWithIcon}>
                <FiMapPin />
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className={styles.formGroup}>
              <label>Район</label>
              <input
                type="text"
                name="district"
                value={formData.district}
                onChange={handleInputChange}
              />
            </div>
            <div className={styles.formGroup + ' ' + styles.fullWidth}>
              <label>О себе</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                placeholder="Расскажите о своем опыте, специализации и подходе к работе..."
              />
              <span className={styles.hint}>Максимум 500 символов</span>
            </div>
          </div>
        </div>

        {/* Professional Info */}
        <div className={styles.formSection}>
          <h2><FiBriefcase /> Профессиональная информация</h2>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label>Специализация</label>
              <select
                name="specialization"
                value={formData.specialization}
                onChange={handleInputChange}
              >
                <option value="Корпусная мебель">Корпусная мебель</option>
                <option value="Мягкая мебель">Мягкая мебель</option>
                <option value="Кухни">Кухни</option>
                <option value="Шкафы-купе">Шкафы-купе</option>
                <option value="Детская мебель">Детская мебель</option>
                <option value="Офисная мебель">Офисная мебель</option>
                <option value="Реставрация">Реставрация</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label>Опыт работы (лет)</label>
              <input
                type="number"
                name="experience"
                value={formData.experience}
                onChange={handleInputChange}
                min="0"
                max="50"
              />
            </div>
            <div className={styles.formGroup + ' ' + styles.fullWidth}>
              <label>Навыки и услуги</label>
              <div className={styles.skillsContainer}>
                <div className={styles.skillsList}>
                  {skills.map((skill, index) => (
                    <span key={index} className={styles.skillTag}>
                      {skill}
                      <button type="button" onClick={() => handleRemoveSkill(skill)}>
                        <FiX />
                      </button>
                    </span>
                  ))}
                </div>
                <div className={styles.addSkill}>
                  <input
                    type="text"
                    placeholder="Добавить навык..."
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                  />
                  <button type="button" className={styles.addSkillBtn} onClick={handleAddSkill}>
                    <FiPlus /> Добавить
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className={styles.formSection}>
          <h2><FiLink /> Социальные сети и контакты</h2>
          <div className={styles.socialLinks}>
            <div className={styles.socialLink}>
              <div className={`${styles.socialIcon} ${styles.instagram}`}>
                <FiInstagram />
              </div>
              <input
                type="text"
                name="instagram"
                placeholder="Instagram"
                value={formData.instagram}
                onChange={handleInputChange}
              />
            </div>
            <div className={styles.socialLink}>
              <div className={`${styles.socialIcon} ${styles.telegram}`}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </div>
              <input
                type="text"
                name="telegram"
                placeholder="Telegram"
                value={formData.telegram}
                onChange={handleInputChange}
              />
            </div>
            <div className={styles.socialLink}>
              <div className={`${styles.socialIcon} ${styles.whatsapp}`}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <input
                type="text"
                name="whatsapp"
                placeholder="WhatsApp"
                value={formData.whatsapp}
                onChange={handleInputChange}
              />
            </div>
            <div className={styles.socialLink}>
              <div className={`${styles.socialIcon} ${styles.website}`}>
                <FiGlobe />
              </div>
              <input
                type="text"
                name="website"
                placeholder="Веб-сайт"
                value={formData.website}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        {/* Verification */}
        <div className={styles.formSection}>
          <h2><FiShield /> Верификация</h2>
          <div className={styles.verificationStatus}>
            <div className={styles.verificationItem}>
              <div className={styles.verificationInfo}>
                <FiMail className={styles.verified} />
                <span>Email подтвержден</span>
              </div>
              <span className={styles.verifiedBadge}>
                <FiCheck /> Подтверждено
              </span>
            </div>
            <div className={styles.verificationItem}>
              <div className={styles.verificationInfo}>
                <FiPhone className={styles.verified} />
                <span>Телефон подтвержден</span>
              </div>
              <span className={styles.verifiedBadge}>
                <FiCheck /> Подтверждено
              </span>
            </div>
            <div className={styles.verificationItem}>
              <div className={styles.verificationInfo}>
                <FiAlertCircle className={styles.unverified} />
                <span>Документы не загружены</span>
              </div>
              <button type="button" className={styles.verifyBtn}>
                Загрузить документы
              </button>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className={styles.formActions}>
          <button type="button" className={styles.cancelBtn}>
            Отменить изменения
          </button>
          <button type="submit" className={styles.saveBtn}>
            <FiSave />
            Сохранить профиль
          </button>
        </div>
      </form>
    </div>
  );
};
