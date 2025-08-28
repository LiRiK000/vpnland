import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@shared/ui/Button';
import { api } from '@shared/services/apiClient';
import styles from './HomePage.module.scss';

export const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const [response, setResponse] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleTestApi = async () => {
    setLoading(true);
    try {
      const data = await api.get('/hello');
      setResponse(JSON.stringify(data, null, 2));
    } catch (error) {
      setResponse(`Error: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.homePage}>
      <section className={styles.hero}>
        <h2 className={styles.title}>{t('welcome')}</h2>
        <p className={styles.subtitle}>{t('subtitle')}</p>

        <Button onClick={handleTestApi} disabled={loading}>
          {loading ? t('testing') : t('testAPI')}
        </Button>

        {response && (
          <div className={styles.responseSection}>
            <h4 className={styles.responseTitle}>{t('apiResponse')}</h4>
            <pre className={styles.responseContent}>{response}</pre>
          </div>
        )}
      </section>

      <section className={styles.features}>
        <div className={styles.featureCard}>
          <h3 className={styles.featureTitle}>🔒 {t('secure')}</h3>
          <p className={styles.featureDescription}>{t('secureDesc')}</p>
        </div>

        <div className={styles.featureCard}>
          <h3 className={styles.featureTitle}>⚡ {t('fast')}</h3>
          <p className={styles.featureDescription}>{t('fastDesc')}</p>
        </div>

        <div className={styles.featureCard}>
          <h3 className={styles.featureTitle}>🌐 {t('global')}</h3>
          <p className={styles.featureDescription}>{t('globalDesc')}</p>
        </div>
      </section>
    </div>
  );
};
