
import Cert from '@/components/icons/Cert';
import Database from '@/components/icons/Database';
import Document from '@/components/icons/document';
import Stat from '@/components/icons/Stat';

export const management = [
  { nam: 'Results Database', route: '/results', icon: <Database />, activeIcon: <Database isActive /> },
  { nam: 'Statistics', route: '/statistics', icon: <Stat />, activeIcon: <Stat isActive /> },
  { nam: 'Certificates', route: '/certificates', icon: <Cert />, activeIcon: <Cert isActive /> },
  { nam: 'Surveys', route: '/surveys', icon: <Document />, activeIcon: <Document isActive /> },
];