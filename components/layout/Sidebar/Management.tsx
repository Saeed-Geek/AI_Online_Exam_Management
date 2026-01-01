'use client';
import React, { memo, useEffect } from 'react';

import Smallbutton from '@/components/ui/Smallbutton';

import {management} from '@/components/layout/Sidebar/MANADATA'
import { useSidebarMana } from '@/components/hooks/Sidebar/useSidebarMana';


const Management: React.FC = () => {
 
  const  {
    handleItemClick,
    activeItem
  } = useSidebarMana();
  return (
    <div className="management w-full">
      <h1 className="small-regular text-[var(--color-Text-secondary)] mb-2 hidden lg:block">
        MANAGEMENT
      </h1>

      <ul className="w-full md:flex md:flex-col md:gap-[6px]">
        {management.map((item, index) => {
          const isActive =
            activeItem.section === 'management' &&
            activeItem.index === index;

          return (
            <li
              key={index}
              onClick={() => handleItemClick(item, index)}
              className={`small-medium text-[var(--color-Text-secondary)] lg:px-[10px] py-[6px] cursor-pointer transition-all duration-200 flex lg:items-center justify-center lg:justify-start lg:gap-2 ${
                isActive
                  ? 'lg:bg-[var(--color-Background-bg-primary-hover)] lg:border lg:border-[var(--color-Border-border-focused)] lg:rounded-lg text-[var(--color-Text-primary)]'
                  : 'hover:bg-[var(--color-Background-bg-secondary-hover)] rounded-lg'
              }`}
            >
              {isActive ? (
                <Smallbutton
                  variant="secondary"
                  icon={item.activeIcon}
                  className="hidden md:flex !outline-none"
                />
              ) : (
                item.icon
              )}
              <h1 className="small-medium hidden lg:block">{item.nam}</h1>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default memo(Management);
