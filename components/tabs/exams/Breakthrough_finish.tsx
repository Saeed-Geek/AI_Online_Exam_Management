'use client'
import Arrowleft from '@/components/icons/Arrowleft'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checbox'
import InputField from '@/components/ui/InputField'
import Search_Input from '@/components/ui/Search'
import Radio from '@/components/ui/Radio'
import React, { useState } from 'react'
import DashboardTwo from '@/components/icons/DashboardTwo'
import Notebook from '@/components/icons/Notebook'
import Document from '@/components/icons/document'
import ChartThreeLine from '@/components/icons/ChartThreeLine'
import ShieldDone from '@/components/icons/ShieldDone'
import BoardTask from '@/components/icons/BoardTask'
import Arrowup from '@/components/icons/Arrowup'
import Arrowdown from '@/components/icons/arrowdown'
import { courseAction } from '@/components/store'
import { useDispatch } from 'react-redux'

const Breakthrough_finish = () => {
  const dispatch = useDispatch();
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
              nam: 'Permissions',
              icon: <Notebook />,
              activeIcon:<Notebook isActive={true}/>,
              hasChildren: true,
              children: [
                { nam: "Openning Hours" },
                { nam: "Prize Quiz Taken (times)."},
                {nam:"Exam Login Option" }
              ]
            },
            {
                nam:'Information Collecting',
              icon:<DashboardTwo />,
              activeIcon:<DashboardTwo isActive={true}  />,
            },
            {
              nam:'Rule Description',
              icon:<Document />,
              activeIcon:<Document isActive={true} />,
              hasChildren: true,
              children:[
                {nam:'Courses',tab:"courses"},
                {nam:'Courseware',tab:"courseware"},
              ]
            },
              {
                nam:'Share enresults page',
              icon:<DashboardTwo />,
              activeIcon:<DashboardTwo isActive={true}  />,
            },
              {nam:'Custom',
              icon:<ChartThreeLine />,
              activeIcon:<ChartThreeLine isActive={true}  />,
              hasChildren: true,
              children: [
                { nam: "All Questions",tab:"all-questions" },
                { nam: "Batch Import",tab:"batch-import" },
                {nam:'Import Records',tab:"import-records"},
              ]
            }
            ]
  return (
    <>
    <div className="p-6 flex flex-col md:flex-row gap-6 min-h-screen">
      {/* Title */}
      <h1 className="large-bold flex items-center gap-3 text-[var(--color-Text-primary)] mb-4 md:hidden">
        <Arrowleft /> Finish Breakthrough
      </h1>
        <div className="min-h-screen ">
             <div className='w-[273px] h-full p-4 bg-[var(--color-Background-bg-secondary)] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[var(--color-Border-border-primary)]'>
                             <div className="flex flex-col gap-4">
                                {main.map((item, index) => {
                              
                              const hasChildren = item.hasChildren;
                            
                              return (
                                <div key={index}  >
                                  <li
                                    onClick={() => {
                                    setActiveItem({ section: "main", index, subIndex: null });
                            
                                        if (hasChildren) {
                                            toggleExpand(item.nam.toLowerCase());
                                        } 
                                    }}
                                    className={`small-medium flex  justify-center lg:justify-between items-center lg:px-[10px] py-[6px] cursor-pointer rounded-lg 
                                      ${activeItem.section == 'main' && activeItem.index === index && activeItem.subIndex === null
                                        ? 'lg:bg-[var(--color-Background-bg-primary-hover)] lg:border lg:border-[var(--color-Border-border-focused)] lg:text-[var(--color-Text-primary)]'
                                        : 'hover:bg-[var(--color-Background-bg-secondary-hover)] text-[var(--color-Text-secondary)] border border-[var(--color-Border-border-primary)]'
                                      }`}
                                  >
                                    <div className="flex items-center p-[10px] gap-2">
                                      {activeItem.section == 'main' && activeItem.index == index  ? item.activeIcon :item.icon}
                                     <h1 className={`small-medium hidden lg:block ${activeItem.section == 'main' && activeItem.index == index && activeItem.subIndex == null ? 'text-[var(--color-Text-primary)]' : 'text-[var(--color-Text-secondary)]'}`}> {item.nam}</h1>
                                    </div>
                                   <div className="hidden lg:block">
                                     {hasChildren && (expandedMenus[item.nam.toLowerCase()] ? <Arrowup /> : <Arrowdown />)}
                                   </div>
                                  </li>
                            
                                  {/* Children */}
                                  {hasChildren && expandedMenus[item.nam.toLowerCase()] && (
                                    <ul className=" mt-2 hidden lg:block">
                                      {item?.children.map((child, subIndex) => (
                                        <li
                                          key={subIndex}
                                          onClick={() => {setActiveItem({ section: "main", index, subIndex }); }}
                                          className={`small-medium px-[10px] py-[6px] cursor-pointer rounded-lg flex items-center gap-[21px]
                                            `}
                                        >
                                          {/* <div className="w-1.5 h-9 relative">
                                              <div className="w-px h-9 absolute left-[3px] top-0 border-l border-[var(--color-Border-border-primary)] border-dashed"></div>
                                              <div
                                                className={`w-1.5 h-1.5 absolute left-0 top-[15px] rounded-full ${
                                                  activeItem.section === "main" &&
                                                  activeItem.index === index &&
                                                  activeItem.subIndex === subIndex
                                                    ? "bg-[#804EEC]"
                                                    : "bg-[#AFB2BB]"
                                                }`}
                                              ></div>
                                            </div> */}
                                         <div className={` w-full  ${activeItem.section === "main" && activeItem.index === index && activeItem.subIndex === subIndex
                                              ? 'bg-[var(--color-Background-bg-primary)] border border-[var(--color-Border-border-focused)] text-[var(--color-Text-primary)] p-[10px] rounded-lg'
                                              : 'hover:bg-[var(--color-Background-bg-secondary-hover)] text-[var(--color-Text-secondary)]'
                                            }`}> {child.nam}</div>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              );
                            })}
                             </div>
                        </div>
        </div>
        <div className="pa bg-[var(--color-Background-bg-secondary)] flex-1 border border-[var(--color-Border-border-primary)] rounded-2xl overflow-hidden p-4">
            <div className="top flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                    <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Openning hours</h1>
                    <div className="flex  gap-3">
                        <h1>Currently</h1>
                        <div className="flex flex-col gap-4">
                            <ul className="time limit flex flex-col md:flex-row md:items-center gap-4">
                                <li><p className='small-regular flex gap-2'><Radio/>Limit Available </p></li>
                                <li><InputField  value="2025-01-22 13:25" className='!mt-0'  /></li>
                                <li><p>To</p></li>
                                <li><InputField value="2025-01-22 13:25" className='!mt-0'/></li>
                            </ul>
                        <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-4">
                            <p className='small-regular flex gap-2'><Radio/>Permanent</p>
                            <p className='small-regular flex gap-2'><Radio />Unavailable</p>
                        </div>
                    </div>
                        </div>
                    </div>
                </div>
                <div className="mi flex flex-col gap-4">
                    <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Prize Quiz Taken(times)</h1>
                    <ul className="flex flex-col gap-4">
                        <li className='flex items-center gap-2 small-regular'><Radio/>Unlimited</li>
                        <li className='flex items-center gap-2 small-regular'><Radio/>One</li>
                        <li>
                            <p className='flex items-center gap-4'>
                                <h1 className='flex gap-2 small-regular'><Radio/>Multiple:</h1>
                                <div className="w-[92px]">
                                    <InputField value="2"  className='text-center' />
                                </div>
                                <h1 className='small-regular'>times</h1>
                            </p>
                        </li>
                        <li>
                            <p className='flex items-center gap-4'>
                                <h1 className='flex items-center gap-2 small-regular'><Radio/>Per Person per day:</h1>
                                <div className="w-[58px]">
                                    <InputField value="1"  className='text-center' />
                                </div>
                                <h1 className='small-regular'>times</h1>
                            </p>
                        </li>
                    </ul>
                </div>
                <div className="flex flex-col gap-4">
                    <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Exam Login Option</h1>
                    <ul className="flex flex-col gap-4">
                        <li><h1 className='small-regular text-[var(--color-Text-secondary)] flex'><Radio/> Everyone can advance</h1></li>
                        <li><h1 className='small-regular text-[var(--color-Text-secondary)] flex'><Radio/>Only candidates in the designated group can get advance</h1></li>
                    </ul>
                </div>
            </div>
        </div>
        <div className="bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-2xl flex flex-col gap-6 p-4 ">
            <Search_Input showShortcut={false} />
            <div className="flex flex-col gap-2">
                <p className='medium-regular text-[var(--color-Text-secondary)]'>Exam’s name</p>
                <h1  className='large-medium text-[var(--color-Text-primary)]'>(Half Yearly Exams)</h1>
            </div>
            <div className="buttons flex flex-col gap-4">
                <Button label='Save' variant='primary' className='!mt-0' />
                <Button label='Preview' variant='secondary' className='!mt-0' />
                <p className='flex items-center gap-2 small-regular text-[var(--color-Text-secondary)]'><Checkbox />Save as my default settings</p>
            </div>
          
        </div>
        
    </div>
    <ul className="bg-[var(--color-Background-bg-secondary)] p-6  flex flex-col gap-3 md:flex-row md:justify-end">
           <li className='md:w-[99px] h-[36px]'> <Button variant='secondary' label='Cancel' className='!mt-0'  onClick={()=>dispatch(courseAction.toggle({val:false}))}/></li>
            <li className='md:w-[132px] h-[36px]'><Button variant='primary' label='Save' className='!mt-0'   onClick={()=>dispatch(courseAction.increment())}/></li>
        </ul>

    </>
  )
}

export default Breakthrough_finish
