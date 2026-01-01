'use client';
import React, { memo } from 'react';
import { useRouter } from 'next/navigation';
import Smallbutton from '@/components/ui/Smallbutton';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState, sidebarAction } from '@/components/store';
import Cert from '@/components/icons/Cert';
import Database from '@/components/icons/Database';
import Document from '@/components/icons/document';
import Stat from '@/components/icons/Stat';

const management = [
  { nam: 'Results Database', tab: 'results-database', route: '/results', icon: <Database />, activeIcon: <Database isActive /> },
  { nam: 'Statistics', tab: 'statistics', route: '/statistics', icon: <Stat />, activeIcon: <Stat isActive /> },
  { nam: 'Certificates', tab: 'certificates', route: '/certificates', icon: <Cert />, activeIcon: <Cert isActive /> },
  { nam: 'Surveys', tab: 'surveys', route: '/surveys', icon: <Document />, activeIcon: <Document isActive /> },
];

const Management: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const activeItem = useSelector((state: RootState) => state.sidebar.activeItem);

  const handleItemClick = (item: any, index: number) => {
    dispatch(sidebarAction.setActiveItem({ section: 'management', index, subIndex: null }));
    router.push(item.route); // navigate with Next.js router
  };

  return (
    <div className="management w-full">
      <h1 className="small-regular text-[var(--color-Text-secondary)] mb-2 ">MANAGEMENT</h1>
      <ul className="w-full flex flex-col gap-[6px]">
        {management.map((item, index) => {
          const isActive = activeItem.section === 'management' && activeItem.index === index;

          return (
            <li
              key={index}
              onClick={() => handleItemClick(item, index)}
              className={`small-medium text-[var(--color-Text-secondary)] px-[10px] py-[6px] cursor-pointer transition-all duration-200 flex items-center justify-start gap-2 ${
                isActive
                  ? 'bg-[var(--color-Background-bg-primary-hover)] border border-[var(--color-Border-border-focused)] rounded-lg text-[var(--color-Text-primary)]'
                  : 'hover:bg-[var(--color-Background-bg-secondary-hover)] rounded-lg'
              }`}
            >
              {isActive ? <Smallbutton variant="secondary" icon={item.activeIcon} className="flex !outline-none" /> : item.icon}
              <h1 className="small-medium ">{item.nam}</h1>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default memo(Management);
