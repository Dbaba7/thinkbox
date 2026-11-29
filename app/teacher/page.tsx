import type { Metadata } from 'next';
import { TeacherDashboard } from './TeacherDashboard';
import './teacher.css';

export const metadata: Metadata = {
  title: 'Teacher dashboard',
  description: 'Learner progress, participation and ImpactLab sustainability projects for a ThinkBox class device.',
};

export default function TeacherPage() {
  return <TeacherDashboard />;
}
