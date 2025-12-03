import { useState } from 'react';
import { 
  FiDollarSign,
  FiTrendingUp,
  FiClock,
  FiArrowDownCircle,
  FiArrowUpCircle,
  FiCreditCard,
  FiFilter,
  FiDownload,
  FiPlus,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi';
import { useLanguage } from '../../../context/LanguageContext';
import styles from './Finances.module.css';

interface Transaction {
  id: number;
  type: 'income' | 'expense' | 'pending' | 'withdrawal';
  title: string;
  description: string;
  amount: number;
  date: string;
}

export const DashboardFinancesPage = () => {
  const { t } = useLanguage();
  const [currentPage, setCurrentPage] = useState(1);

  const balance = {
    available: 485000,
    pending: 120000,
    totalEarned: 1850000
  };

  const [transactions] = useState<Transaction[]>([
    {
      id: 1,
      type: 'income',
      title: 'Оплата за заказ #ORD-2024-001',
      description: 'Кухонный гарнитур',
      amount: 850000,
      date: '2024-01-18'
    },
    {
      id: 2,
      type: 'pending',
      title: 'Ожидает подтверждения #ORD-2024-002',
      description: 'Шкаф-купе',
      amount: 420000,
      date: '2024-01-17'
    },
    {
      id: 3,
      type: 'withdrawal',
      title: 'Вывод на карту',
      description: '**** 4532',
      amount: -300000,
      date: '2024-01-15'
    },
    {
      id: 4,
      type: 'income',
      title: 'Оплата за заказ #ORD-2024-003',
      description: 'Детская мебель',
      amount: 380000,
      date: '2024-01-12'
    },
    {
      id: 5,
      type: 'expense',
      title: 'Комиссия платформы',
      description: 'За январь 2024',
      amount: -45000,
      date: '2024-01-10'
    },
    {
      id: 6,
      type: 'income',
      title: 'Оплата за заказ #ORD-2024-004',
      description: 'Офисная мебель',
      amount: 520000,
      date: '2024-01-08'
    },
    {
      id: 7,
      type: 'withdrawal',
      title: 'Вывод на карту',
      description: '**** 4532',
      amount: -500000,
      date: '2024-01-05'
    }
  ]);

  const paymentMethods = [
    {
      id: 1,
      type: 'card',
      name: 'Visa',
      number: '**** **** **** 4532',
      isDefault: true
    },
    {
      id: 2,
      type: 'kaspi',
      name: 'Kaspi Gold',
      number: '+7 777 *** ** 67',
      isDefault: false
    }
  ];

  const formatAmount = (amount: number) => {
    const formatted = new Intl.NumberFormat('ru-RU').format(Math.abs(amount));
    return amount >= 0 ? `+${formatted} ₸` : `-${formatted} ₸`;
  };

  const formatBalance = (amount: number) => {
    return new Intl.NumberFormat('ru-RU').format(amount) + ' ₸';
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'income': return <FiArrowDownCircle />;
      case 'expense': return <FiArrowUpCircle />;
      case 'pending': return <FiClock />;
      case 'withdrawal': return <FiCreditCard />;
      default: return <FiDollarSign />;
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerInfo}>
          <h1>{t('dashboard.finances')}</h1>
          <p>Управляйте вашими финансами и выплатами</p>
        </div>
        <button className={styles.withdrawBtn}>
          <FiArrowUpCircle />
          Вывести средства
        </button>
      </div>

      <div className={styles.balanceCards}>
        <div className={`${styles.balanceCard} ${styles.main}`}>
          <div className={styles.balanceHeader}>
            <div className={`${styles.balanceIcon} ${styles.primary}`}>
              <FiDollarSign />
            </div>
            <span className={`${styles.balanceTrend} ${styles.up}`}>
              <FiTrendingUp />
              +23%
            </span>
          </div>
          <h2 className={styles.balanceAmount}>{formatBalance(balance.available)}</h2>
          <p className={styles.balanceLabel}>Доступный баланс</p>
        </div>

        <div className={styles.balanceCard}>
          <div className={styles.balanceHeader}>
            <div className={`${styles.balanceIcon} ${styles.yellow}`}>
              <FiClock />
            </div>
          </div>
          <h2 className={styles.balanceAmount}>{formatBalance(balance.pending)}</h2>
          <p className={styles.balanceLabel}>В ожидании</p>
        </div>

        <div className={styles.balanceCard}>
          <div className={styles.balanceHeader}>
            <div className={`${styles.balanceIcon} ${styles.green}`}>
              <FiTrendingUp />
            </div>
          </div>
          <h2 className={styles.balanceAmount}>{formatBalance(balance.totalEarned)}</h2>
          <p className={styles.balanceLabel}>Заработано всего</p>
        </div>
      </div>

      <div className={styles.transactionsSection}>
        <div className={styles.transactionsCard}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>История транзакций</h3>
            <div className={styles.cardActions}>
              <button className={styles.filterBtn}>
                <FiFilter />
                Фильтр
              </button>
              <button className={styles.filterBtn}>
                <FiDownload />
                Экспорт
              </button>
            </div>
          </div>

          <div className={styles.transactionsList}>
            {transactions.map(transaction => (
              <div key={transaction.id} className={styles.transactionItem}>
                <div className={styles.transactionInfo}>
                  <div className={`${styles.transactionIcon} ${styles[transaction.type]}`}>
                    {getTransactionIcon(transaction.type)}
                  </div>
                  <div className={styles.transactionDetails}>
                    <h4>{transaction.title}</h4>
                    <p>{transaction.description}</p>
                  </div>
                </div>
                <div className={styles.transactionAmount}>
                  <p className={`${styles.amount} ${transaction.amount >= 0 ? styles.positive : transaction.type === 'pending' ? styles.pending : styles.negative}`}>
                    {formatAmount(transaction.amount)}
                  </p>
                  <p className={styles.transactionDate}>
                    {new Date(transaction.date).toLocaleDateString('ru-RU')}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.pagination}>
            <button 
              className={styles.pageBtn}
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
            >
              <FiChevronLeft />
            </button>
            {[1, 2, 3].map(page => (
              <button
                key={page}
                className={`${styles.pageBtn} ${currentPage === page ? styles.active : ''}`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
            <button 
              className={styles.pageBtn}
              onClick={() => setCurrentPage(p => p + 1)}
            >
              <FiChevronRight />
            </button>
          </div>
        </div>

        <div className={styles.paymentMethodsCard}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Способы вывода</h3>
          </div>

          <div className={styles.paymentMethods}>
            {paymentMethods.map(method => (
              <div 
                key={method.id} 
                className={`${styles.paymentMethod} ${method.isDefault ? styles.active : ''}`}
              >
                <div className={styles.methodInfo}>
                  <div className={`${styles.methodIcon} ${styles[method.type]}`}>
                    <FiCreditCard />
                  </div>
                  <div className={styles.methodDetails}>
                    <h4>{method.name}</h4>
                    <p>{method.number}</p>
                  </div>
                </div>
                {method.isDefault && (
                  <span className={styles.methodBadge}>Основной</span>
                )}
              </div>
            ))}
          </div>

          <button className={styles.addMethodBtn}>
            <FiPlus />
            Добавить способ
          </button>

          <div className={styles.quickStats}>
            <h4 className={styles.quickStatsTitle}>Быстрая статистика</h4>
            <div className={styles.quickStatsList}>
              <div className={styles.quickStatItem}>
                <span className={styles.quickStatLabel}>Заказов за месяц</span>
                <span className={styles.quickStatValue}>8</span>
              </div>
              <div className={styles.quickStatItem}>
                <span className={styles.quickStatLabel}>Средний чек</span>
                <span className={styles.quickStatValue}>231,250 ₸</span>
              </div>
              <div className={styles.quickStatItem}>
                <span className={styles.quickStatLabel}>Комиссия платформы</span>
                <span className={styles.quickStatValue}>5%</span>
              </div>
              <div className={styles.quickStatItem}>
                <span className={styles.quickStatLabel}>Выводов за месяц</span>
                <span className={styles.quickStatValue}>2</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
