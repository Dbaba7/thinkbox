import type { Metadata } from 'next';
import data from '../../content/insights/insights.json';
import { InsightsApp } from './InsightsApp';
import type { InsightsData } from './types';
import './insights.css';

export const metadata: Metadata = {
  title: 'Insights',
  description: 'Decision support for education and sustainability: where learning is lost, who stays in school, and where ThinkBox and ImpactLab can help most.',
};

export default function InsightsPage() {
  return <InsightsApp data={data as unknown as InsightsData} />;
}
