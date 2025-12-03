import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiPhone,
  FiArrowRight,
  FiArrowLeft,
  FiAlertCircle,
  FiCheck,
  FiMapPin,
  FiBriefcase,
  FiTool,
  FiFileText
} from 'react-icons/fi';
import styles from './Register.module.css';

type UserRole = 'client' | 'master';
type Step = 'role' | 'basic' | 'master-details' | 'agreement';

interface FormData {
  role: UserRole | null;
  // Basic info
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  // Master specific
  city: string;
  specialization: string[];
  experience: string;
  companyName: string;
  about: string;
  // Agreements
  termsAccepted: boolean;
  privacyAccepted: boolean;
  masterAgreementAccepted: boolean;
}

const specializations = [
  'Кухни на заказ',
  'Шкафы-купе',
  'Мебель для спальни',
  'Мебель для гостиной',
  'Офисная мебель',
  'Детская мебель',
  'Мебель для ванной',
  'Реставрация мебели',
  'Столярные работы',
  'Мягкая мебель'
];

const cities = [
  'Алматы',
  'Астана',
  'Шымкент',
  'Караганда',
  'Актобе',
  'Тараз',
  'Павлодар',
  'Усть-Каменогорск',
  'Семей',
  'Атырау',
  'Костанай',
  'Кызылорда',
  'Уральск',
  'Петропавловск',
  'Актау',
  'Темиртау',
  'Туркестан'
];

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') as UserRole | null;

  const [step, setStep] = useState<Step>(initialRole ? 'basic' : 'role');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState<FormData>({
    role: initialRole,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    city: '',
    specialization: [],
    experience: '',
    companyName: '',
    about: '',
    termsAccepted: false,
    privacyAccepted: false,
    masterAgreementAccepted: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const handleSpecializationToggle = (spec: string) => {
    setFormData(prev => ({
      ...prev,
      specialization: prev.specialization.includes(spec)
        ? prev.specialization.filter(s => s !== spec)
        : [...prev.specialization, spec]
    }));
  };

  const selectRole = (role: UserRole) => {
    setFormData(prev => ({ ...prev, role }));
    setStep('basic');
  };

  const validateBasicInfo = () => {
    if (!formData.firstName.trim()) return 'Введите имя';
    if (!formData.lastName.trim()) return 'Введите фамилию';
    if (!formData.email.trim()) return 'Введите email';
    if (!formData.phone.trim()) return 'Введите номер телефона';
    if (!formData.password) return 'Введите пароль';
    if (formData.password.length < 8) return 'Пароль должен быть не менее 8 символов';
    if (formData.password !== formData.confirmPassword) return 'Пароли не совпадают';
    return null;
  };

  const validateMasterDetails = () => {
    if (!formData.city) return 'Выберите город';
    if (formData.specialization.length === 0) return 'Выберите хотя бы одну специализацию';
    if (!formData.experience) return 'Укажите опыт работы';
    return null;
  };

  const handleNextStep = () => {
    if (step === 'basic') {
      const validationError = validateBasicInfo();
      if (validationError) {
        setError(validationError);
        return;
      }
      
      if (formData.role === 'master') {
        setStep('master-details');
      } else {
        setStep('agreement');
      }
    } else if (step === 'master-details') {
      const validationError = validateMasterDetails();
      if (validationError) {
        setError(validationError);
        return;
      }
      setStep('agreement');
    }
  };

  const handlePrevStep = () => {
    setError('');
    if (step === 'basic') {
      setStep('role');
      setFormData(prev => ({ ...prev, role: null }));
    } else if (step === 'master-details') {
      setStep('basic');
    } else if (step === 'agreement') {
      if (formData.role === 'master') {
        setStep('master-details');
      } else {
        setStep('basic');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.termsAccepted || !formData.privacyAccepted) {
      setError('Необходимо принять условия использования и политику конфиденциальности');
      return;
    }

    if (formData.role === 'master' && !formData.masterAgreementAccepted) {
      setError('Необходимо принять соглашение мастера');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Здесь будет API вызов
      console.log('Register data:', formData);
      
      // Имитация запроса
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Успешная регистрация
      navigate('/dashboard');
    } catch (err) {
      setError('Ошибка при регистрации. Попробуйте позже.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderRoleSelection = () => (
    <div className={styles.roleSelection}>
      <div className={styles.formHeader}>
        <h1>Создать аккаунт</h1>
        <p>Выберите, как вы хотите использовать платформу</p>
      </div>

      <div className={styles.roleCards}>
        <button 
          className={styles.roleCard}
          onClick={() => selectRole('client')}
        >
          <div className={styles.roleIcon}>
            <FiUser />
          </div>
          <h3>Я заказчик</h3>
          <p>Хочу заказать мебель у профессиональных мастеров</p>
          <ul className={styles.roleFeatures}>
            <li><FiCheck /> Размещение заказов бесплатно</li>
            <li><FiCheck /> Безопасные сделки</li>
            <li><FiCheck /> Выбор из сотен мастеров</li>
          </ul>
          <span className={styles.roleBtn}>
            Продолжить как заказчик
            <FiArrowRight />
          </span>
        </button>

        <button 
          className={styles.roleCard}
          onClick={() => selectRole('master')}
        >
          <div className={styles.roleIcon}>
            <FiTool />
          </div>
          <h3>Я мастер</h3>
          <p>Хочу получать заказы и развивать своё дело</p>
          <ul className={styles.roleFeatures}>
            <li><FiCheck /> Доступ к базе заказчиков</li>
            <li><FiCheck /> Портфолио и профиль мастера</li>
            <li><FiCheck /> Гарантированная оплата</li>
          </ul>
          <span className={styles.roleBtn}>
            Продолжить как мастер
            <FiArrowRight />
          </span>
        </button>
      </div>

      <p className={styles.loginLink}>
        Уже есть аккаунт?{' '}
        <Link to="/login">Войти</Link>
      </p>
    </div>
  );

  const renderBasicInfo = () => (
    <div className={styles.stepContent}>
      <button className={styles.backBtn} onClick={handlePrevStep}>
        <FiArrowLeft />
        Назад
      </button>

      <div className={styles.formHeader}>
        <h1>Основная информация</h1>
        <p>
          {formData.role === 'master' 
            ? 'Заполните данные для создания профиля мастера'
            : 'Заполните данные для создания аккаунта'
          }
        </p>
      </div>

      <div className={styles.form}>
        <div className={styles.inputRow}>
          <div className={styles.inputGroup}>
            <label htmlFor="firstName">Имя *</label>
            <div className={styles.inputWrapper}>
              <FiUser className={styles.inputIcon} />
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Введите имя"
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="lastName">Фамилия *</label>
            <div className={styles.inputWrapper}>
              <FiUser className={styles.inputIcon} />
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Введите фамилию"
              />
            </div>
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="email">Email *</label>
          <div className={styles.inputWrapper}>
            <FiMail className={styles.inputIcon} />
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@mail.com"
            />
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="phone">Номер телефона *</label>
          <div className={styles.inputWrapper}>
            <FiPhone className={styles.inputIcon} />
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+7 (___) ___-__-__"
            />
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="password">Пароль *</label>
          <div className={styles.inputWrapper}>
            <FiLock className={styles.inputIcon} />
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Минимум 8 символов"
            />
            <button
              type="button"
              className={styles.passwordToggle}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="confirmPassword">Подтвердите пароль *</label>
          <div className={styles.inputWrapper}>
            <FiLock className={styles.inputIcon} />
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Повторите пароль"
            />
            <button
              type="button"
              className={styles.passwordToggle}
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMasterDetails = () => (
    <div className={styles.stepContent}>
      <button className={styles.backBtn} onClick={handlePrevStep}>
        <FiArrowLeft />
        Назад
      </button>

      <div className={styles.formHeader}>
        <h1>Информация о мастере</h1>
        <p>Расскажите о своей деятельности</p>
      </div>

      <div className={styles.form}>
        <div className={styles.inputRow}>
          <div className={styles.inputGroup}>
            <label htmlFor="city">Город *</label>
            <div className={styles.inputWrapper}>
              <FiMapPin className={styles.inputIcon} />
              <select
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className={styles.select}
              >
                <option value="">Выберите город</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="experience">Опыт работы *</label>
            <div className={styles.inputWrapper}>
              <FiBriefcase className={styles.inputIcon} />
              <select
                id="experience"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className={styles.select}
              >
                <option value="">Выберите опыт</option>
                <option value="less-1">Менее 1 года</option>
                <option value="1-3">1-3 года</option>
                <option value="3-5">3-5 лет</option>
                <option value="5-10">5-10 лет</option>
                <option value="more-10">Более 10 лет</option>
              </select>
            </div>
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="companyName">Название компании/мастерской (необязательно)</label>
          <div className={styles.inputWrapper}>
            <FiBriefcase className={styles.inputIcon} />
            <input
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Если работаете как компания"
            />
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label>Специализация * (выберите одну или несколько)</label>
          <div className={styles.specializationGrid}>
            {specializations.map(spec => (
              <button
                key={spec}
                type="button"
                className={`${styles.specBtn} ${formData.specialization.includes(spec) ? styles.active : ''}`}
                onClick={() => handleSpecializationToggle(spec)}
              >
                {formData.specialization.includes(spec) && <FiCheck />}
                {spec}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="about">О себе (необязательно)</label>
          <textarea
            id="about"
            name="about"
            value={formData.about}
            onChange={handleChange}
            placeholder="Расскажите о своём опыте, навыках и подходе к работе..."
            rows={4}
            className={styles.textarea}
          />
        </div>
      </div>
    </div>
  );

  const renderAgreement = () => (
    <div className={styles.stepContent}>
      <button className={styles.backBtn} onClick={handlePrevStep}>
        <FiArrowLeft />
        Назад
      </button>

      <div className={styles.formHeader}>
        <h1>Завершение регистрации</h1>
        <p>Ознакомьтесь с условиями и завершите регистрацию</p>
      </div>

      <div className={styles.agreementSection}>
        <div className={styles.agreementBox}>
          <label className={styles.agreementCheckbox}>
            <input
              type="checkbox"
              name="termsAccepted"
              checked={formData.termsAccepted}
              onChange={handleChange}
            />
            <span className={styles.checkmark}></span>
            <span>
              Я принимаю{' '}
              <Link to="/terms" target="_blank">условия использования</Link>
              {' '}платформы ALLIANCE *
            </span>
          </label>
        </div>

        <div className={styles.agreementBox}>
          <label className={styles.agreementCheckbox}>
            <input
              type="checkbox"
              name="privacyAccepted"
              checked={formData.privacyAccepted}
              onChange={handleChange}
            />
            <span className={styles.checkmark}></span>
            <span>
              Я согласен с{' '}
              <Link to="/privacy" target="_blank">политикой конфиденциальности</Link>
              {' '}и обработкой персональных данных *
            </span>
          </label>
        </div>

        {formData.role === 'master' && (
          <div className={styles.masterAgreement}>
            <div className={styles.masterAgreementHeader}>
              <FiFileText />
              <h3>Соглашение мастера</h3>
            </div>
            
            <div className={styles.masterAgreementContent}>
              <p>Принимая соглашение, вы подтверждаете, что:</p>
              <ul>
                <li>Вся предоставленная информация является достоверной</li>
                <li>Вы имеете право оказывать услуги по изготовлению мебели</li>
                <li>Вы обязуетесь выполнять заказы качественно и в срок</li>
                <li>Вы согласны с комиссией платформы (5-10% в зависимости от суммы заказа)</li>
                <li>Вы понимаете, что нарушение правил может привести к блокировке аккаунта</li>
                <li>Все споры будут решаться через службу поддержки ALLIANCE</li>
              </ul>
            </div>

            <div className={styles.agreementBox}>
              <label className={styles.agreementCheckbox}>
                <input
                  type="checkbox"
                  name="masterAgreementAccepted"
                  checked={formData.masterAgreementAccepted}
                  onChange={handleChange}
                />
                <span className={styles.checkmark}></span>
                <span>
                  Я принимаю соглашение мастера и обязуюсь соблюдать правила платформы *
                </span>
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderStepIndicator = () => {
    const steps = formData.role === 'master' 
      ? ['Роль', 'Данные', 'О мастере', 'Соглашение']
      : ['Роль', 'Данные', 'Соглашение'];
    
    const currentIndex = step === 'role' ? 0 
      : step === 'basic' ? 1 
      : step === 'master-details' ? 2 
      : formData.role === 'master' ? 3 : 2;

    return (
      <div className={styles.stepIndicator}>
        {steps.map((s, index) => (
          <div 
            key={s} 
            className={`${styles.stepDot} ${index <= currentIndex ? styles.active : ''} ${index < currentIndex ? styles.completed : ''}`}
          >
            {index < currentIndex ? <FiCheck /> : index + 1}
            <span>{s}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={styles.registerPage}>
      <div className={styles.container}>
        <div className={styles.formSection}>
          <div className={styles.formWrapper}>
            <div className={styles.logo}>
              <Link to="/">ALLIANCE</Link>
            </div>

            {step !== 'role' && renderStepIndicator()}

            {error && (
              <div className={styles.errorMessage}>
                <FiAlertCircle />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {step === 'role' && renderRoleSelection()}
              {step === 'basic' && renderBasicInfo()}
              {step === 'master-details' && renderMasterDetails()}
              {step === 'agreement' && renderAgreement()}

              {step !== 'role' && (
                <div className={styles.formActions}>
                  {step === 'agreement' ? (
                    <button 
                      type="submit" 
                      className={styles.submitBtn}
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <span className={styles.loader}></span>
                      ) : (
                        <>
                          Завершить регистрацию
                          <FiArrowRight />
                        </>
                      )}
                    </button>
                  ) : (
                    <button 
                      type="button" 
                      className={styles.nextBtn}
                      onClick={handleNextStep}
                    >
                      Продолжить
                      <FiArrowRight />
                    </button>
                  )}
                </div>
              )}
            </form>

            {step !== 'role' && (
              <p className={styles.loginLink}>
                Уже есть аккаунт?{' '}
                <Link to="/login">Войти</Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
