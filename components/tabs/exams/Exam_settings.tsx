'use client'
import Arrowdown from '@/components/icons/arrowdown'
import Arrowleft from '@/components/icons/Arrowleft'
import Arrowup from '@/components/icons/Arrowup'
import BoardTask from '@/components/icons/BoardTask'
import BoardTasks from '@/components/icons/BoardTasks'
import ChartThreeLine from '@/components/icons/ChartThreeLine'
import DashboardTwo from '@/components/icons/DashboardTwo'
import Document from '@/components/icons/document'
import Home from '@/components/icons/Home'
import Illustration from '@/components/icons/illustration'
import Notebook from '@/components/icons/Notebook'
import NotebookCheck from '@/components/icons/NotebookCheck'
import Question from '@/components/icons/Question'
import ShieldDone from '@/components/icons/ShieldDone'
import Squarepattern from '@/components/icons/Squarepattern'
import Tag from '@/components/icons/Tag'
import { courseAction } from '@/components/store'
import Button from '@/components/ui/Button'
import Checkbox from '@/components/ui/Checbox'
import Examtable from '@/components/ui/Examtable'
import InputField from '@/components/ui/InputField'
import Radio from '@/components/ui/Radio'
import Search_Input from '@/components/ui/Search'
import Search from '@/components/ui/Search'
import SelectField from '@/components/ui/SelectField'
import Smallbutton from '@/components/ui/Smallbutton'
import TabButton from '@/components/ui/TabButton'
import { Check, Plus } from 'lucide-react'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Exam_settings = () => {
  const dispatch= useDispatch();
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
          nam: 'General Settings',
          icon: <Notebook />,
          activeIcon:<Notebook isActive={true}/>,
          hasChildren: true,
          children: [
            { nam: "Exam Access" },
            { nam: "Entering Access"},
            {nam:"Sell Exam"}
          ]
        },
        {
          nam:'Advanced Settings',
          icon:<Document />,
          activeIcon:<Document isActive={true} />,
          hasChildren: true,
          children:[
            {nam:'Courses',tab:"courses"},
            {nam:'Courseware',tab:"courseware"},
          ]
        },
          {nam:'Report Settings',
          icon:<ChartThreeLine />,
          activeIcon:<ChartThreeLine isActive={true}  />,
          hasChildren: true,
          children: [
            { nam: "All Questions",tab:"all-questions" },
            { nam: "Batch Import",tab:"batch-import" },
            {nam:'Import Records',tab:"import-records"},
          ]
        },{
            nam:'Anti Settings',
          icon:<ShieldDone />,
          activeIcon:<ShieldDone isActive={true}  />,
        },{
            nam:'Marking Settings',
          icon:<BoardTask />,
          activeIcon:<BoardTask isActive={true}  />,
        },{
            nam:'UI Settings',
          icon:<DashboardTwo />,
          activeIcon:<DashboardTwo isActive={true}  />,
        }
        ]
        
  return <>
      <div className="p-6 ">
  {/* Title */}
  <h1 className="large-bold flex items-center gap-3 text-[var(--color-Text-primary)] mb-4 md:hidden">
    <Arrowleft /> Customized settings
  </h1>
        <ul className='flex flex-col md:flex-row gap-6'>
            <li className='hidden lg:block w-[273px] p-4 bg-[var(--color-Background-bg-secondary)] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[var(--color-Border-border-primary)]'>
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
            </li>
    <li className='flex-1'><div className="pa bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] rounded-2xl overflow-hidden p-4">
        <div className="top flex flex-col gap-6">
            <div className="flex flex-col gap-4">
                <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Avaiability</h1>
                <div className="flex  gap-3">
                    <h1>Currently</h1>
                    <div className="flex flex-col gap-4">
                        <ul className="time  flex flex-col gap-4">
                            <li><p className='small-regular flex gap-2'><Radio/>Set Time Limit </p></li>
                           <li> <InputField  value="2025-01-22 13:25" className='!mt-0'  /></li>
                            <li><p>To</p></li>
                            <li><InputField value="2025-01-22 13:25" className='!mt-0'/></li>
                        </ul>
                    <div className="flex flex-col gap-3">
                    <div className="flex flex-col gap-4">
                        <p className='small-regular flex gap-2'><Radio/>Permanent</p>
                        <p className='small-regular flex gap-2'><Radio />Unavailable</p>
                    </div>
                    <p className='small-regular text-[var(--color-Text-secondary)]'>Dates and times will apply to your timezone : Africa/Bangui</p>
                </div>
                    </div>
                </div>
                
<div className="flex flex-col gap-2">
                    <ul className="flex items-center gap-3">
                    <li><p className='medium-regular text-[var(--color-Text-secondary)]'>Last Time:</p>
</li>
                    <li className='w-[50px]'><InputField  /></li>
                    <li><h1 className='small-regular text-[var(--color-Text-secondary)]'>minutes</h1></li>
                </ul>
                <p className='small-regular text-[var(--color-Text-tertiary)]'>(Candidates will not be allowed to take the exam, X mins after the exam begining.)</p>
</div>
            </div>
            <div className="mi flex flex-col gap-4">
                <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Exam Taken Times</h1>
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
                <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Answer Time Control</h1>
                <ul className="flex flex-col gap-4">
                    <li><h1 className='small-regular text-[var(--color-Text-secondary)] flex'><Radio/> Answer Time</h1></li>
                    <li><h1 className='small-regular text-[var(--color-Text-secondary)] flex'><Radio/>Fixed time Time to complete exam:</h1></li>
                    <li>
                        <p className='flex items-center gap-4'>
                            <div className="w-[92px]">
                                <InputField value="1"  className='text-center' />
                            </div>
                            <h1 className='small-regular'>minutes</h1>
                        </p>
                    </li>
                    <li><h1 className='small-regular text-[var(--color-Text-secondary)] flex'><Radio/>Dynamic time</h1></li>
                    <li><h1 className='small-regular text-[var(--color-Text-secondary)] flex'><Radio/>Shortest test duration:</h1></li>
                    <li>
                        <p className='flex items-center gap-4'>
                            <div className="w-[92px]">
                                <InputField   className='text-center' />
                            </div>
                            <h1 className='small-regular'>minutes</h1>
                        </p>
                    </li>
                    <li><h1 className='small-regular text-[var(--color-Text-secondary)] flex'><Radio/>Time limit per question:</h1></li>
                    <li>
                        <p className='flex items-center gap-4'>
                            <div className="w-[92px]">
                                <InputField   className='text-center' />
                            </div>
                            <h1 className='small-regular'>Seconds</h1>
                        </p>
                    </li>

                </ul>
            </div>
        </div>
    </div></li>
    <li className='md:max-w-[273px] min-h-screen'>
    <div className="bg-[var(--color-Background-bg-secondary)] h-full border border-[var(--color-Border-border-primary)] rounded-2xl flex flex-col gap-6 p-4">
        <Search_Input showShortcut={false} />
        <div className="flex flex-col gap-2">
            <p className='medium-regular text-[var(--color-Text-secondary)]'>Exam’s name</p>
            <h1  className='large-medium text-[var(--color-Text-primary)]'>Years Change Exam</h1>
        </div>
        <div className="buttons flex flex-col gap-4">
            <Button label='Save and Next' variant='primary' className='!mt-0' />
            <Button label='Preview' variant='secondary' className='!mt-0' />
            <p className='flex items-center gap-2 small-regular text-[var(--color-Text-secondary)]'><Checkbox />Save as my default settings</p>
        </div>
        <div className="flex flex-col gap-4">
        <h1 className='small-medium text-[var(--color-Text-tertiary)]'>Real time saving</h1>
        <ul className='flex flex-col gap-2 text-[var(--color-Text-tertiary)]'>
            <li>1.The System automatically saves the candidates’s answrs in real time to prevent the candidates’s answers from being lost due to quipment problems.</li>
            <li>2.The system records the candidates’s answer process in real time to ensure the validity of the candidates’s date. For example, when answering a question at a certain time, select an item and enter aword.</li>
            <li>3.Detect the candidates’s examination environment in real time. In case of network interrupotion, the system will give relevant prompts to the candidates’s and automatically reconnect.</li>
        </ul>
    </div>
    </div>
    </li>
  </ul>  
</div>
<ul className="bg-[var(--color-Background-bg-secondary)] p-6  flex flex-col gap-3 md:flex-row md:justify-end">
        <li className='md:w-[99px] h-[36px]'><Button variant='secondary' label='Cancel' className='!mt-0' onClick={()=>dispatch(courseAction.toggle({val:false}))}/></li>
        <li className='md:w-[132px] h-[36px]'><Button variant='primary' label='Save' className='!mt-0' onClick={()=>dispatch(courseAction.increment())} /></li>
    </ul>
  </>
}

export default Exam_settings