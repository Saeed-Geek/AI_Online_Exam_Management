'use client';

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

import {main} from './MAINDATA';
import { useSidebarMain } from '@/components/hooks/Sidebar/useSidebarMain';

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

const Main = () => {
  const {
    activeItem,
    expandedMenus,
    onItemClick,
    onChildClick,
  } = useSidebarMain();



  return (
    <div className="main mt-2 lg:mt-0 w-full">
      <h1 className="small-regular text-[var(--color-Text-secondary)] mb-2 hidden lg:block">
        MAIN
      </h1>

      <ul className="w-full md:flex md:flex-col md:gap-[6px]">
        {main.map((item, index) => {
          const isActive =
            activeItem.section === 'main' &&
            activeItem.index === index &&
            activeItem.subIndex === null;

          const menuKey = item.nam.toLowerCase();

          return (
            <div key={item.nam}>
              <li
                onClick={() => onItemClick(item, index)}
                className={`small-medium flex justify-center lg:justify-between items-center lg:px-[10px] py-[6px] cursor-pointer rounded-lg ${
                  isActive
                    ? 'lg:bg-[var(--color-Background-bg-primary-hover)] lg:border lg:border-[var(--color-Border-border-focused)] lg:text-[var(--color-Text-primary)]'
                    : 'hover:bg-[var(--color-Background-bg-secondary-hover)] text-[var(--color-Text-secondary)]'
                }`}
              >
                <div className="flex items-center gap-2">
                  {isActive ? (
                    <Smallbutton variant="secondary" icon={item.activeIcon} />
                  ) : (
                    item.icon
                  )}
                  <h1 className="small-medium hidden lg:block">{item.nam}</h1>
                </div>

                {item.hasChildren && (
                  <div className="hidden lg:block">
                    {expandedMenus[menuKey] ? <Arrowup /> : <Arrowdown />}
                  </div>
                )}
              </li>

              {item.hasChildren && expandedMenus[menuKey] && item.children && (
                <ul className="ml-3 mt-2 hidden lg:block">
                  {item.children.map((child, subIndex) => {
                    const isChildActive =
                      activeItem.section === 'main' &&
                      activeItem.index === index &&
                      activeItem.subIndex === subIndex;

                    return (
                      <li
                        key={child.route}
                        onClick={() =>
                          onChildClick(child, index, subIndex)
                        }
                      >
                        <div className="small-medium px-[10px] py-[6px] cursor-pointer rounded-lg flex items-center gap-[21px]">
                          <div className="w-1.5 h-9 relative">
                            <div className="w-px h-9 absolute left-[3px] top-0 border-l border-[var(--color-Border-border-primary)] border-dashed" />
                            <div
                              className={`w-1.5 h-1.5 absolute left-0 top-[15px] rounded-full ${
                                isChildActive ? 'bg-[#804EEC]' : 'bg-[#AFB2BB]'
                              }`}
                            />
                          </div>

                          <div
                            className={`w-full ${
                              isChildActive
                                ? 'bg-[var(--color-Background-bg-primary-hover)] border border-[var(--color-Border-border-focused)] text-[var(--color-Text-primary)] py-[6px] px-[4px] pl-[8px] rounded-lg'
                                : 'hover:bg-[var(--color-Background-bg-secondary-hover)] text-[var(--color-Text-secondary)]'
                            }`}
                          >
                            {child.nam}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </ul>
    </div>
  );
};

export default memo(Main);
