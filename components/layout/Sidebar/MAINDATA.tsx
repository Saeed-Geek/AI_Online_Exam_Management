import Arrowdown from '@/components/icons/arrowdown';
import Arrowup from '@/components/icons/Arrowup';
import Smallbutton from '@/components/ui/Smallbutton';
import React, { memo, useEffect, startTransition } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState, sidebarAction } from '../../store';
import { useRouter, usePathname } from 'next/navigation';
import Student from '@/components/icons/Student';
import Question from '@/components/icons/Question';
import Notebook from '@/components/icons/Notebook';
import Tag from '@/components/icons/Tag';
import Home from '@/components/icons/Home';
type SidebarChild = {
  nam: string;
  tab: string;
  route: string;
};
type SidebarItem = {
  nam: string;
  route: string;
  icon: React.ReactNode;
  activeIcon: React.ReactNode;
  hasChildren?: boolean;
  children?: SidebarChild[];
};

export const main: SidebarItem[] = [
  {
    nam: 'Dashboard',
    icon: <Home />,
    activeIcon: <Home isActive />,
    route: '/dashboard',
  },
  {
    nam: 'Exams',
    icon: <Tag />,
    activeIcon: <Tag isActive />,
    hasChildren: true,
    route: '/exams/all-exams',
    children: [
      { nam: 'All Exams', tab: 'all-exams', route: '/exams/all-exams' },
      { nam: 'Price Quizzes', tab: 'price-quizzes', route: '/exams/price-quizzes' },
    ],
  },
  {
    nam: 'LMS',
    icon: <Notebook />,
    activeIcon: <Notebook isActive />,
    hasChildren: true,
    route: '/lms/courses',
    children: [
      { nam: 'Courses', tab: 'courses', route: '/lms/courses' },
      { nam: 'Courseware', tab: 'courseware', route: '/lms/courseware' },
    ],
  },
  {
    nam: 'Questions',
    icon: <Question />,
    activeIcon: <Question isActive />,
    hasChildren: true,
    route: '/questions/all',
    children: [
      { nam: 'All Questions', tab: 'all-questions', route: '/questions/all' },
      { nam: 'Batch Import', tab: 'batch-import', route: '/questions/batch-import' },
      { nam: 'Import Records', tab: 'import-records', route: '/questions/import-records' },
    ],
  },
  {
    nam: 'Students',
    icon: <Student />,
    activeIcon: <Student isActive />,
    route: '/students/all-students',
    hasChildren: true,
    children: [
      { nam: 'All Students', tab: 'all-students', route: '/students/all-students' },
      { nam: 'Signup Forms', tab: 'signup-forms', route: '/students/signup-forms' },
      { nam: 'Student Settings', tab: 'student-settings', route: '/students/student-settings' },
    ],
  },
];