import React from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '../../features/language-switcher';
import styles from './Header.module.scss';

export const Header: React.FC = () => {
  const { t } = useTranslation();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1 className={styles.title}>🌍 {t('vpnLand')}</h1>
        <nav className={styles.nav}>
          <span className={styles.tagline}>{t('tagline')}</span>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
};
