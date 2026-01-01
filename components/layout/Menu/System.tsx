'use client';

import Arrowdown from '@/components/icons/arrowdown';
import Settings from '@/components/icons/Settings';
import Smallbutton from '@/components/ui/Smallbutton';
import { AppDispatch, RootState,sidebarAction, themeAction } from '@/components/store';
import { useRouter } from 'next/navigation';
import React, { memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MdOutlineDarkMode, MdOutlineLightMode } from 'react-icons/md';

import Logo from '@/components/icons/Logo';
import Squarearrow from '@/components/ui/squarearrow';
import SquarSmall from '@/components/ui/SquarSmall';

const system = [
  {
    nam: 'Settings',
    tab: 'settings',
    route: '/settings',
    icon: <Settings />,
    activeIcon: <Settings isActive />,
  },
];

const System: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const activeItem = useSelector((state: RootState) => state.sidebar.activeItem);
  
const theme = useSelector((state: RootState) => state.theme.mode);

  const handleItemClick = (item: any, index: number) => {
    dispatch(
      sidebarAction.setActiveItem({
        section: 'system',
        index,
        subIndex: null,
      })
    );

    router.push(item.route);
  };

  return (
    <div className="settings flex flex-col justify-between flex-grow w-full">
      <div className="s-top">
        <h1 className="small-regular text-[var(--color-Text-secondary)] mb-2">
          SYSTEM <Squarearrow />
        </h1>

        <ul className="flex flex-col gap-[6px]">
          {system.map((item, index) => {
            const isActive =
              activeItem.section === 'system' &&
              activeItem.index === index;

            return (
              <li
                key={index}
                onClick={() => handleItemClick(item, index)}
                className={`small-medium text-[var(--color-Text-secondary)] px-[10px] py-[6px] cursor-pointer transition-all duration-200 flex justify-start items-center gap-2 ${
                  isActive
                    ? 'bg-[var(--color-Background-bg-primary-hover)] border border-[var(--color-Border-border-focused)] rounded-lg text-[var(--color-Text-primary)]'
                    : 'hover:bg-[var(--color-Background-bg-secondary-hover)] rounded-lg'
                }`}
              >
                {isActive ? (
                  <Smallbutton
                    variant="secondary"
                    icon={item.activeIcon}
                    className="flex !outline-none"
                  />
                ) : (
                  item.icon
                )}

                <h1 className="small-medium block">
                  {item.nam}
                </h1>
              </li>
            );
          })}
          <li
            className="small-medium text-[var(--color-Text-secondary)] px-[10px] py-[6px] cursor-pointer transition-all duration-200 flex justify-start items-center gap-2"
            onClick={()=>dispatch(themeAction.toggleTheme())}
          >
            {theme === 'light' ? (
              <MdOutlineDarkMode size={17} />
            ) : (
              <MdOutlineLightMode size={17} />
            )}
            <h1 className="small-medium block">
              {theme === 'light' ? 'Dark' : 'Light'}
            </h1>
          </li>
            <li
            className="small-medium text-[var(--color-Text-secondary)] px-[10px] py-[6px] cursor-pointer transition-all duration-200 flex justify-start items-center gap-2"
            onClick={()=>console.log('logout')}
          >
           <div className="top flex items-center justify-start gap-[10px] w-full">
          
            <SquarSmall  />
            <h1 className="small-medium block">
              Logout
            </h1>
          </div>
          </li>
        </ul>
      </div>

   
    </div>
  );
};

export default memo(System);
