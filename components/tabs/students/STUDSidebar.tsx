import BookOpen from '@/components/icons/BookOpen';
import Certificate from '@/components/icons/Certificate';
import DiplomaFill from '@/components/icons/DiplomaFill';
import HomeFill from '@/components/icons/HomeFill';
import NotebookCheckFill from '@/components/icons/NotebookCheckFill';
import UserMultiple from '@/components/icons/UserMultiple';
import React, { useState } from 'react'

const STUDSidebar = () => {
     const [activeItem, setActiveItem] = useState<{
              section: "main" | "management" | "system";
              index: number;
              subIndex: number | null; // allow null
            }>({
              section: "main",
              index: 0,
              subIndex: null,
            });
               const [expandedMenus, setExpandedMenus] = useState<{[key:string]:boolean}>({
                exams: false,
              })
               const toggleExpand = (menu: string ) => {
                setExpandedMenus((prev) => ({
                  ...prev,
                  [menu]: !prev[menu],
                }));
              };
              const main =  [
                          {
                              nam:'Student Settings',
                            icon:<UserMultiple />,
                            activeIcon:<UserMultiple isActive={true}  />,
                          },{
                              nam:'Dashboard Navigation',
                            icon:<HomeFill />,
                            activeIcon:<HomeFill isActive={true}  />,
                          },{
                              nam:'Dashboard Settings',
                            icon:<HomeFill />,
                            activeIcon:<HomeFill isActive={true}  />,
                          },{
                              nam:'Exam Settings',
                            icon:<NotebookCheckFill />,
                            activeIcon:<NotebookCheckFill isActive={true}  />,
                          },{
                              nam:'Exam Categories',
                            icon:<NotebookCheckFill />,
                            activeIcon:<NotebookCheckFill isActive={true}  />,
                          },{
                              nam:'Course Settings',
                            icon:<Certificate />,
                            activeIcon:<Certificate isActive={true}  />,
                          },{
                              nam:'Course Categories',
                            icon:<DiplomaFill />,
                            activeIcon:<DiplomaFill isActive={true}  />,
                          },{
                              nam:'Interface Language',
                            icon:<BookOpen />,
                            activeIcon:<BookOpen isActive={true}  />,
                          }
                          ]
  return (
       <div className="flex flex-col gap-4 p-4 md:border-r-1 md:border-[var(--color-Border-border-primary)] hidden lg:flex" >
            {main.map((item, index) => {
          return (
            <div key={index}  >
              <li
                onClick={() => {
                setActiveItem({ section: "main", index, subIndex: null });
                }}
                className={`small-medium flex  justify-center lg:justify-between items-center  cursor-pointer rounded-lg 
                  ${activeItem.section == 'main' && activeItem.index === index && activeItem.subIndex === null
                    ? 'lg:bg-[var(--color-Background-bg-primary-hover)] lg:border lg:border-[var(--color-Border-border-focused)] lg:text-[var(--color-Text-primary)]'
                    : 'hover:bg-[var(--color-Background-bg-secondary-hover)] text-[var(--color-Text-secondary)] border border-[var(--color-Border-border-primary)]'
                  }`}
              >
                <div className="flex items-center p-[10px] gap-2">
                  {activeItem.section == 'main' && activeItem.index == index  ? item.activeIcon :item.icon}
                  <h1 className={`small-medium hidden lg:block ${activeItem.section == 'main' && activeItem.index == index && activeItem.subIndex == null ? 'text-[var(--color-Text-primary)]' : 'text-[var(--color-Text-secondary)]'}`}> {item.nam}</h1>
                </div>
              
              </li>
        
              
            </div>
          );
        })}
          </div>
  )
}

export default STUDSidebar
