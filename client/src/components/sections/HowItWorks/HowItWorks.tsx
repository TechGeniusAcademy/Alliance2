import { FiFileText, FiUsers, FiUserCheck, FiCheck, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../../context/LanguageContext';
import styles from './HowItWorks.module.css';

export const HowItWorks = () => {
  const { t } = useLanguage();

  const steps = [
    {
      icon: FiFileText,
      step: '01',
      title: t('howItWorks.step1.title'),
      description: t('howItWorks.step1.desc'),
    },
    {
      icon: FiUsers,
      step: '02',
      title: t('howItWorks.step2.title'),
      description: t('howItWorks.step2.desc'),
    },
    {
      icon: FiUserCheck,
      step: '03',
      title: t('howItWorks.step3.title'),
      description: t('howItWorks.step3.desc'),
    },
    {
      icon: FiCheck,
      step: '04',
      title: t('howItWorks.step4.title'),
      description: t('howItWorks.step4.desc'),
    },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>{t('howItWorks.title')}</h2>
          <p className={styles.subtitle}>{t('howItWorks.subtitle')}</p>
        </div>

        <div className={styles.steps}>
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className={styles.stepItem}>
                <div className={styles.stepHeader}>
                  <div className={styles.stepNumber}>{step.step}</div>
                  <div className={styles.iconWrapper}>
                    <Icon className={styles.icon} />
                  </div>
                </div>
                <div className={styles.stepContent}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDescription}>{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className={styles.connector}>
                    <FiArrowRight className={styles.arrow} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className={styles.actions}>
          <Link to="/create-order" className={styles.primaryBtn}>
            {t('howItWorks.createOrder')}
          </Link>
          <Link to="/how-it-works" className={styles.linkBtn}>
            {t('howItWorks.learnMore')}
            <FiArrowRight className={styles.linkIcon} />
          </Link>
        </div>
      </div>
    </section>
  );
};
