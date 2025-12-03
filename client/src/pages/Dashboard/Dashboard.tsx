import { Outlet, NavLink, Navigate } from 'react-router-dom';
import { 
  FiHome, 
  FiUser, 
  FiImage, 
  FiClipboard, 
  FiMessageSquare, 
  FiStar,
  FiBarChart2,
  FiDollarSign,
  FiSettings,
  FiLogOut
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import styles from './Dashboard.module.css';

export const DashboardLayout = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { t } = useLanguage();

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const navItems = [
    { path: '/dashboard', icon: FiHome, label: t('dashboard.overview'), end: true },
    { path: '/dashboard/profile', icon: FiUser, label: t('dashboard.profile') },
    { path: '/dashboard/portfolio', icon: FiImage, label: t('dashboard.portfolio') },
    { path: '/dashboard/orders', icon: FiClipboard, label: t('dashboard.orders') },
    { path: '/dashboard/messages', icon: FiMessageSquare, label: t('dashboard.messages') },
    { path: '/dashboard/reviews', icon: FiStar, label: t('dashboard.reviews') },
    { path: '/dashboard/statistics', icon: FiBarChart2, label: t('dashboard.statistics') },
    { path: '/dashboard/finances', icon: FiDollarSign, label: t('dashboard.finances') },
    { path: '/dashboard/settings', icon: FiSettings, label: t('dashboard.settings') },
  ];

  return (
    <div className={styles.dashboard}>
      <aside className={styles.sidebar}>
        <div className={styles.userInfo}>
          <div className={styles.avatar}>
            {user?.avatar ? (
              <img src={user.avatar} alt={user.firstName} />
            ) : (
              <span>{user?.firstName?.charAt(0)}</span>
            )}
          </div>
          <div className={styles.userDetails}>
            <div className={styles.userName}>{user?.firstName} {user?.lastName}</div>
            <div className={styles.userRole}>
              {user?.role === 'master' ? t('dashboard.masterRole') : t('dashboard.customerRole')}
            </div>
          </div>
        </div>

        <nav className={styles.nav}>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.active : ''}`
                }
              >
                <Icon className={styles.navIcon} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <button className={styles.logoutButton} onClick={logout}>
          <FiLogOut className={styles.navIcon} />
          <span>{t('dashboard.logout')}</span>
        </button>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
};
