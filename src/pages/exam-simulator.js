import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ExamHub from '@site/src/components/ExamSimulator/ExamHub';

export default function ExamSimulatorPage() {
  const { i18n } = useDocusaurusContext();
  const isEs = i18n?.currentLocale === 'es';

  return (
    <Layout
      title={isEs ? 'Simulador de Examen GCP PDE' : 'GCP PDE Exam Simulator'}
      description={
        isEs
          ? 'Simulacros completos cronometrados de nivel oficial para la certificación Google Cloud Professional Data Engineer.'
          : 'Full-length timed exam simulations and custom domain drills for the Google Cloud Professional Data Engineer certification.'
      }
    >
      <main>
        <ExamHub />
      </main>
    </Layout>
  );
}
