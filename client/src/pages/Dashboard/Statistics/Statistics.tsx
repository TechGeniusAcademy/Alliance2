import { useState } from 'react';
import { 
  FiTrendingUp,
  FiTrendingDown,
  FiEye,
  FiClipboard,
  FiDollarSign,
  FiStar
} from 'react-icons/fi';
import { useLanguage } from '../../../context/LanguageContext';
import styles from './Statistics.module.css';

export const DashboardStatisticsPage = () => {
  const { t } = useLanguage();
  const [period, setPeriod] = useState('month');

  const periods = [
    { id: 'week', label: 'Неделя' },
    { id: 'month', label: 'Месяц' },
    { id: 'quarter', label: 'Квартал' },
    { id: 'year', label: 'Год' }
  ];

  const stats = [
    { 
      icon: FiEye, 
      iconColor: 'blue',
      value: '2,847', 
      label: 'Просмотров профиля',
      trend: '+12%',
      trendUp: true
    },
    { 
      icon: FiClipboard, 
      iconColor: 'green',
      value: '24', 
      label: 'Выполненных заказов',
      trend: '+8%',
      trendUp: true
    },
    { 
      icon: FiDollarSign, 
      iconColor: 'orange',
      value: '1.2M ₸', 
      label: 'Общий доход',
      trend: '+23%',
      trendUp: true
    },
    { 
      icon: FiStar, 
      iconColor: 'purple',
      value: '4.9', 
      label: 'Средний рейтинг',
      trend: '-0.1',
      trendUp: false
    }
  ];

  // Monthly earnings data for chart
  const chartData = [
    { month: 'Янв', earnings: 180000, orders: 3 },
    { month: 'Фев', earnings: 220000, orders: 4 },
    { month: 'Мар', earnings: 195000, orders: 3 },
    { month: 'Апр', earnings: 310000, orders: 5 },
    { month: 'Май', earnings: 280000, orders: 4 },
    { month: 'Июн', earnings: 350000, orders: 6 },
    { month: 'Июл', earnings: 290000, orders: 4 },
    { month: 'Авг', earnings: 420000, orders: 7 },
    { month: 'Сен', earnings: 380000, orders: 6 },
    { month: 'Окт', earnings: 450000, orders: 8 },
    { month: 'Ноя', earnings: 520000, orders: 9 },
    { month: 'Дек', earnings: 480000, orders: 7 }
  ];

  const maxEarnings = Math.max(...chartData.map(d => d.earnings));

  // Category distribution
  const categoryData = [
    { name: 'Кухни', value: 35, color: '#ff6b35' },
    { name: 'Шкафы-купе', value: 25, color: '#2563eb' },
    { name: 'Гардеробные', value: 20, color: '#059669' },
    { name: 'Офисная', value: 12, color: '#7c3aed' },
    { name: 'Прочее', value: 8, color: '#9ca3af' }
  ];

  // Top orders
  const topOrders = [
    { name: 'Кухонный гарнитур премиум', value: '850,000 ₸' },
    { name: 'Гардеробная комната', value: '620,000 ₸' },
    { name: 'Офисная мебель комплект', value: '520,000 ₸' },
    { name: 'Шкаф-купе с зеркалами', value: '420,000 ₸' },
    { name: 'Детская мебель набор', value: '380,000 ₸' }
  ];

  // Conversion metrics
  const conversionMetrics = [
    { label: 'Просмотры → Отклики', value: '24%', fill: 24, color: 'orange' },
    { label: 'Отклики → Заказы', value: '68%', fill: 68, color: 'blue' },
    { label: 'Заказы → Завершение', value: '95%', fill: 95, color: 'green' },
    { label: 'Повторные клиенты', value: '42%', fill: 42, color: 'purple' }
  ];

  // Calculate donut chart offset
  const calculateDonutOffset = (index: number) => {
    const total = categoryData.reduce((sum, item) => sum + item.value, 0);
    let offset = 0;
    for (let i = 0; i < index; i++) {
      offset += (categoryData[i].value / total) * 100;
    }
    return offset;
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <h1>{t('dashboard.statistics')}</h1>
          <p>Аналитика и показатели вашей работы</p>
        </div>
        <div className={styles.periodSelector}>
          {periods.map(p => (
            <button
              key={p.id}
              className={`${styles.periodBtn} ${period === p.id ? styles.active : ''}`}
              onClick={() => setPeriod(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.statsGrid}>
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={styles.statCard}>
              <div className={styles.statHeader}>
                <div className={`${styles.statIcon} ${styles[stat.iconColor]}`}>
                  <Icon />
                </div>
                <span className={`${styles.statTrend} ${stat.trendUp ? styles.up : styles.down}`}>
                  {stat.trendUp ? <FiTrendingUp /> : <FiTrendingDown />}
                  {stat.trend}
                </span>
              </div>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className={styles.chartsSection}>
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3 className={styles.chartTitle}>Доходы по месяцам</h3>
            <div className={styles.chartLegend}>
              <span className={styles.legendItem}>
                <span className={`${styles.legendDot} ${styles.primary}`} />
                Доход
              </span>
              <span className={styles.legendItem}>
                <span className={`${styles.legendDot} ${styles.secondary}`} />
                Заказы
              </span>
            </div>
          </div>
          <div className={styles.chartContainer}>
            {chartData.map((data, index) => (
              <div key={index} className={styles.chartBar}>
                <div className={styles.barGroup}>
                  <div 
                    className={`${styles.bar} ${styles.primary}`}
                    style={{ height: `${(data.earnings / maxEarnings) * 100}%` }}
                    title={`${data.earnings.toLocaleString()} ₸`}
                  />
                  <div 
                    className={`${styles.bar} ${styles.secondary}`}
                    style={{ height: `${(data.orders / 10) * 100}%` }}
                    title={`${data.orders} заказов`}
                  />
                </div>
                <span className={styles.barLabel}>{data.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3 className={styles.chartTitle}>По категориям</h3>
          </div>
          <div className={styles.donutChart}>
            <div className={styles.donutContainer}>
              <svg className={styles.donutSvg} viewBox="0 0 100 100" width="180" height="180">
                {categoryData.map((item, index) => {
                  const offset = calculateDonutOffset(index);
                  const dashArray = `${item.value} ${100 - item.value}`;
                  return (
                    <circle
                      key={index}
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke={item.color}
                      strokeWidth="12"
                      strokeDasharray={dashArray}
                      strokeDashoffset={-offset}
                    />
                  );
                })}
              </svg>
              <div className={styles.donutCenter}>
                <div className={styles.donutValue}>100%</div>
                <div className={styles.donutLabel}>Заказов</div>
              </div>
            </div>
            <div className={styles.donutLegend}>
              {categoryData.map((item, index) => (
                <div key={index} className={styles.donutLegendItem}>
                  <div className={styles.donutLegendInfo}>
                    <span 
                      className={styles.donutLegendDot}
                      style={{ background: item.color }}
                    />
                    <span className={styles.donutLegendLabel}>{item.name}</span>
                  </div>
                  <span className={styles.donutLegendValue}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.tablesSection}>
        <div className={styles.tableCard}>
          <div className={styles.tableHeader}>
            <h3 className={styles.tableTitle}>Топ заказы по сумме</h3>
            <button className={styles.viewAllBtn}>Смотреть все</button>
          </div>
          <div className={styles.table}>
            {topOrders.map((order, index) => (
              <div key={index} className={styles.tableRow}>
                <div className={styles.tableInfo}>
                  <span className={`${styles.tableRank} ${index === 0 ? styles.gold : index === 1 ? styles.silver : index === 2 ? styles.bronze : ''}`}>
                    {index + 1}
                  </span>
                  <span className={styles.tableName}>{order.name}</span>
                </div>
                <span className={styles.tableValue}>{order.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.tableCard}>
          <div className={styles.tableHeader}>
            <h3 className={styles.tableTitle}>Показатели конверсии</h3>
          </div>
          <div className={styles.progressList}>
            {conversionMetrics.map((metric, index) => (
              <div key={index} className={styles.progressItem}>
                <div className={styles.progressHeader}>
                  <span className={styles.progressLabel}>{metric.label}</span>
                  <span className={styles.progressValue}>{metric.value}</span>
                </div>
                <div className={styles.progressBar}>
                  <div 
                    className={`${styles.progressFill} ${styles[metric.color]}`}
                    style={{ width: `${metric.fill}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
