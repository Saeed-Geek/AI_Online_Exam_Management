'use client';

import Arrowdown from '@/components/icons/arrowdown';
import Settings from '@/components/icons/Settings';
import Smallbutton from '@/components/ui/Smallbutton';
import { AppDispatch, RootState, sidebarAction, themeAction } from '@/components/store';
import { useRouter, usePathname } from 'next/navigation';
import React, { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MdOutlineDarkMode, MdOutlineLightMode } from 'react-icons/md';
import { useSidebarSys } from '@/components/hooks/Sidebar/useSidebarSys';

import {system} from '@/components/layout/Sidebar/SYSDATA'
const System: React.FC = () => {
 const {activeItem,handleItemClick,dispatch,theme} = useSidebarSys();

  return (
    <div className="settings flex flex-col justify-end lg:justify-between flex-grow w-full">
      <div className="s-top">
        <h1 className="small-regular text-[var(--color-Text-secondary)] mb-2 hidden lg:block">
          SYSTEM
        </h1>

        <ul className="md:flex md:flex-col md:gap-[6px]">
          {system.map((item, index) => {
            const isActive = activeItem.section === 'system' && activeItem.index === index;

            return (
              <li
                key={index}
                onClick={() => handleItemClick(item, index)}
                className={`small-medium text-[var(--color-Text-secondary)] lg:px-[10px] py-[6px] cursor-pointer transition-all duration-200 flex justify-center lg:justify-start lg:items-center lg:gap-2 ${
                  isActive
                    ? 'lg:bg-[var(--color-Background-bg-primary-hover)] lg:border lg:border-[var(--color-Border-border-focused)] rounded-lg text-[var(--color-Text-primary)]'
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

          {/* Theme toggle (unchanged UI) */}
          <li
            className="small-medium text-[var(--color-Text-secondary)] lg:px-[10px] py-[6px] cursor-pointer transition-all duration-200 flex justify-center lg:justify-start lg:items-center lg:gap-2"
            onClick={() => dispatch(themeAction.toggleTheme())}
          >
            {theme === 'light' ? <MdOutlineDarkMode size={17} /> : <MdOutlineLightMode size={17} />}
            <h1 className="small-medium hidden lg:block">{theme === 'light' ? 'Dark' : 'Light'}</h1>
          </li>
        </ul>
      </div>

      {/* USER CARD (unchanged UI) */}
      <div className="flex items-center justify-between relative lg:bg-[var(--color-Background-bg-secondary)] lg:border lg:border-[var(--color-Border-border-primary)] rounded-lg lg:px-3 py-3">
        <div className="l flex items-center gap-2">
          <div className="w-8 h-8">
            <img src="/images/avat_1.png" className="w-full h-full rounded-full" />
          </div>

          <div className="con hidden lg:block">
            <h1 className="medium-medium text-[var(--color-Text-primary)]">Tahsan</h1>
            <p className="x-small-regular text-[var(--color-Text-secondary)]">tahsan@gmail.com</p>
          </div>
        </div>

        <div className="r hidden lg:block">
          <Arrowdown />
        </div>
      </div>
    </div>
  );
};

export default memo(System);
