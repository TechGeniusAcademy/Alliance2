import { useState } from 'react';
import { 
  FiSettings,
  FiBell,
  FiLock,
  FiGlobe,
  FiShield,
  FiAlertTriangle,
  FiSmartphone,
  FiMonitor,
  FiCheck,
  FiSave
} from 'react-icons/fi';
import { useLanguage } from '../../../context/LanguageContext';
import styles from './Settings.module.css';

type SettingsTab = 'general' | 'notifications' | 'security' | 'sessions' | 'danger';

export const DashboardSettingsPage = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');

  // Settings state
  const [settings, setSettings] = useState({
    language: 'ru',
    timezone: 'Asia/Almaty',
    currency: 'KZT',
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    orderUpdates: true,
    messageAlerts: true,
    marketingEmails: false,
    weeklyDigest: true,
    twoFactorEnabled: false
  });

  const navItems = [
    { id: 'general' as SettingsTab, icon: FiSettings, label: 'Общие настройки' },
    { id: 'notifications' as SettingsTab, icon: FiBell, label: 'Уведомления' },
    { id: 'security' as SettingsTab, icon: FiLock, label: 'Безопасность' },
    { id: 'sessions' as SettingsTab, icon: FiShield, label: 'Сеансы' },
    { id: 'danger' as SettingsTab, icon: FiAlertTriangle, label: 'Опасная зона' }
  ];

  const sessions = [
    {
      id: 1,
      device: 'Windows PC - Chrome',
      location: 'Алматы, Казахстан',
      lastActive: 'Сейчас',
      isCurrent: true
    },
    {
      id: 2,
      device: 'iPhone 14 - Safari',
      location: 'Алматы, Казахстан',
      lastActive: '2 часа назад',
      isCurrent: false
    },
    {
      id: 3,
      device: 'MacBook Pro - Firefox',
      location: 'Астана, Казахстан',
      lastActive: '3 дня назад',
      isCurrent: false
    }
  ];

  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <>
            <div className={styles.settingsSection}>
              <div className={styles.sectionHeader}>
                <FiGlobe />
                <h2>Язык и регион</h2>
              </div>
              <div className={styles.formGroup}>
                <label>Язык интерфейса</label>
                <select 
                  value={settings.language}
                  onChange={(e) => setSettings(prev => ({ ...prev, language: e.target.value }))}
                >
                  <option value="ru">Русский</option>
                  <option value="kk">Қазақша</option>
                  <option value="en">English</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Часовой пояс</label>
                <select 
                  value={settings.timezone}
                  onChange={(e) => setSettings(prev => ({ ...prev, timezone: e.target.value }))}
                >
                  <option value="Asia/Almaty">Алматы (UTC+6)</option>
                  <option value="Asia/Astana">Астана (UTC+6)</option>
                  <option value="Asia/Aqtobe">Актобе (UTC+5)</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Валюта</label>
                <select 
                  value={settings.currency}
                  onChange={(e) => setSettings(prev => ({ ...prev, currency: e.target.value }))}
                >
                  <option value="KZT">Тенге (₸)</option>
                  <option value="USD">Доллар ($)</option>
                  <option value="RUB">Рубль (₽)</option>
                </select>
              </div>
            </div>

            <div className={styles.settingsSection}>
              <div className={styles.sectionHeader}>
                <FiLock />
                <h2>Изменить пароль</h2>
              </div>
              <div className={styles.passwordFields}>
                <div className={styles.formGroup}>
                  <label>Текущий пароль</label>
                  <input type="password" placeholder="Введите текущий пароль" />
                </div>
                <div className={styles.formGroup}>
                  <label>Новый пароль</label>
                  <input type="password" placeholder="Введите новый пароль" />
                  <span className={styles.formHint}>Минимум 8 символов, буквы и цифры</span>
                </div>
                <div className={styles.formGroup}>
                  <label>Подтверждение пароля</label>
                  <input type="password" placeholder="Повторите новый пароль" />
                </div>
              </div>
            </div>
          </>
        );

      case 'notifications':
        return (
          <div className={styles.settingsSection}>
            <div className={styles.sectionHeader}>
              <FiBell />
              <h2>Настройки уведомлений</h2>
            </div>
            
            <div className={styles.toggleGroup}>
              <div className={styles.toggleInfo}>
                <h4>Email-уведомления</h4>
                <p>Получать уведомления на email</p>
              </div>
              <label className={styles.toggle}>
                <input 
                  type="checkbox" 
                  checked={settings.emailNotifications}
                  onChange={() => handleToggle('emailNotifications')}
                />
                <span className={styles.toggleSlider} />
              </label>
            </div>

            <div className={styles.toggleGroup}>
              <div className={styles.toggleInfo}>
                <h4>Push-уведомления</h4>
                <p>Уведомления в браузере</p>
              </div>
              <label className={styles.toggle}>
                <input 
                  type="checkbox" 
                  checked={settings.pushNotifications}
                  onChange={() => handleToggle('pushNotifications')}
                />
                <span className={styles.toggleSlider} />
              </label>
            </div>

            <div className={styles.toggleGroup}>
              <div className={styles.toggleInfo}>
                <h4>SMS-уведомления</h4>
                <p>Важные уведомления по SMS</p>
              </div>
              <label className={styles.toggle}>
                <input 
                  type="checkbox" 
                  checked={settings.smsNotifications}
                  onChange={() => handleToggle('smsNotifications')}
                />
                <span className={styles.toggleSlider} />
              </label>
            </div>

            <div className={styles.toggleGroup}>
              <div className={styles.toggleInfo}>
                <h4>Обновления заказов</h4>
                <p>Уведомления о статусе заказов</p>
              </div>
              <label className={styles.toggle}>
                <input 
                  type="checkbox" 
                  checked={settings.orderUpdates}
                  onChange={() => handleToggle('orderUpdates')}
                />
                <span className={styles.toggleSlider} />
              </label>
            </div>

            <div className={styles.toggleGroup}>
              <div className={styles.toggleInfo}>
                <h4>Новые сообщения</h4>
                <p>Уведомления о входящих сообщениях</p>
              </div>
              <label className={styles.toggle}>
                <input 
                  type="checkbox" 
                  checked={settings.messageAlerts}
                  onChange={() => handleToggle('messageAlerts')}
                />
                <span className={styles.toggleSlider} />
              </label>
            </div>

            <div className={styles.toggleGroup}>
              <div className={styles.toggleInfo}>
                <h4>Маркетинговые рассылки</h4>
                <p>Новости, акции и специальные предложения</p>
              </div>
              <label className={styles.toggle}>
                <input 
                  type="checkbox" 
                  checked={settings.marketingEmails}
                  onChange={() => handleToggle('marketingEmails')}
                />
                <span className={styles.toggleSlider} />
              </label>
            </div>

            <div className={styles.toggleGroup}>
              <div className={styles.toggleInfo}>
                <h4>Еженедельный дайджест</h4>
                <p>Сводка активности за неделю</p>
              </div>
              <label className={styles.toggle}>
                <input 
                  type="checkbox" 
                  checked={settings.weeklyDigest}
                  onChange={() => handleToggle('weeklyDigest')}
                />
                <span className={styles.toggleSlider} />
              </label>
            </div>
          </div>
        );

      case 'security':
        return (
          <div className={styles.settingsSection}>
            <div className={styles.sectionHeader}>
              <FiShield />
              <h2>Безопасность аккаунта</h2>
            </div>
            
            <div className={styles.securityItem}>
              <div className={styles.securityInfo}>
                <div className={`${styles.securityIcon} ${settings.twoFactorEnabled ? styles.enabled : styles.disabled}`}>
                  <FiSmartphone />
                </div>
                <div className={styles.securityDetails}>
                  <h4>Двухфакторная аутентификация</h4>
                  <p>{settings.twoFactorEnabled ? 'Включена' : 'Отключена'} — дополнительная защита аккаунта</p>
                </div>
              </div>
              <button 
                className={`${styles.securityBtn} ${settings.twoFactorEnabled ? styles.enabled : ''}`}
                onClick={() => handleToggle('twoFactorEnabled')}
              >
                {settings.twoFactorEnabled ? 'Отключить' : 'Включить'}
              </button>
            </div>

            <div className={styles.securityItem}>
              <div className={styles.securityInfo}>
                <div className={`${styles.securityIcon} ${styles.enabled}`}>
                  <FiCheck />
                </div>
                <div className={styles.securityDetails}>
                  <h4>Email подтвержден</h4>
                  <p>aleksey.ivanov@email.com</p>
                </div>
              </div>
              <button className={styles.securityBtn}>
                Изменить
              </button>
            </div>

            <div className={styles.securityItem}>
              <div className={styles.securityInfo}>
                <div className={`${styles.securityIcon} ${styles.enabled}`}>
                  <FiCheck />
                </div>
                <div className={styles.securityDetails}>
                  <h4>Телефон подтвержден</h4>
                  <p>+7 (777) 123-45-67</p>
                </div>
              </div>
              <button className={styles.securityBtn}>
                Изменить
              </button>
            </div>
          </div>
        );

      case 'sessions':
        return (
          <div className={styles.settingsSection}>
            <div className={styles.sectionHeader}>
              <FiMonitor />
              <h2>Активные сеансы</h2>
            </div>
            
            <div className={styles.sessionsList}>
              {sessions.map(session => (
                <div 
                  key={session.id} 
                  className={`${styles.sessionItem} ${session.isCurrent ? styles.current : ''}`}
                >
                  <div className={styles.sessionInfo}>
                    <div className={styles.sessionIcon}>
                      {session.device.includes('iPhone') ? <FiSmartphone /> : <FiMonitor />}
                    </div>
                    <div className={styles.sessionDetails}>
                      <h4>
                        {session.device}
                        {session.isCurrent && <span className={styles.currentBadge}>Текущий</span>}
                      </h4>
                      <p>{session.location} • {session.lastActive}</p>
                    </div>
                  </div>
                  {!session.isCurrent && (
                    <button className={styles.revokeBtn}>
                      Завершить
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'danger':
        return (
          <div className={`${styles.settingsSection} ${styles.dangerZone}`}>
            <div className={styles.sectionHeader}>
              <FiAlertTriangle />
              <h2>Опасная зона</h2>
            </div>
            
            <div className={styles.dangerItem}>
              <div className={styles.dangerInfo}>
                <h4>Деактивировать аккаунт</h4>
                <p>Временно скрыть ваш профиль от других пользователей</p>
              </div>
              <button className={styles.dangerBtn}>
                Деактивировать
              </button>
            </div>

            <div className={styles.dangerItem}>
              <div className={styles.dangerInfo}>
                <h4>Удалить аккаунт</h4>
                <p>Безвозвратно удалить все данные и историю</p>
              </div>
              <button className={styles.dangerBtn}>
                Удалить аккаунт
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>{t('dashboard.settings')}</h1>
        <p>Настройте ваш аккаунт и уведомления</p>
      </div>

      <div className={styles.settingsContainer}>
        <nav className={styles.settingsNav}>
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`${styles.navItem} ${activeTab === item.id ? styles.active : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className={styles.settingsContent}>
          {renderContent()}

          {activeTab !== 'danger' && activeTab !== 'sessions' && (
            <div className={styles.saveSection}>
              <button className={styles.cancelBtn}>
                Отменить
              </button>
              <button className={styles.saveBtn}>
                <FiSave />
                Сохранить изменения
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
