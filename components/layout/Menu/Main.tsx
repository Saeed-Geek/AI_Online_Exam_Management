import Arrowdown from '@/components/icons/arrowdown';
import Arrowup from '@/components/icons/Arrowup';
import Smallbutton from '@/components/ui/Smallbutton';
import Link from 'next/link';
import React, { memo, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import {AppDispatch,RootState,sidebarAction} from '../../store'
import { useRouter } from 'next/navigation';
import Student from '@/components/icons/Student';
import Question from '@/components/icons/Question';
import Notebook from '@/components/icons/Notebook';
import Tag from '@/components/icons/Tag';
import Home from '@/components/icons/Home';
import { startTransition } from 'react';

const main =  [
      {nam:'Dashboard',icon:<Home  />,activeIcon: <Home isActive={true}/>, route: "/dashboard" },
      {
      nam: 'Exams',

      icon: <Tag />,
      activeIcon:<Tag isActive={true}/>,
      hasChildren: true,
      route: "/exams/all-exams",
      children: [
        { nam: "All Exams",tab:'all-exams',route: "/exams/all-exams"  },
        { nam: "Price Quizzes",tab: "price-quizzes",route: "/exams/price-quizzes"  },
      ]
    },
    {
      nam:'LMS',
      icon:<Notebook />,
      activeIcon:<Notebook isActive={true} />,
      hasChildren: true,
      route: "/lms/courses",
      children:[
        {nam:'Courses',tab:"courses",route: "/lms/courses" },
        {nam:'Courseware',tab:"courseware",route: "/lms/courseware"},
      ]
    },
      {nam:'Questions',
      icon:<Question />,
      activeIcon:<Question isActive={true}  />,
      hasChildren: true,
      route:"/questions/all",
      children: [
        { nam: "All Questions",tab:"all-questions" ,route:"/questions/all" },
        { nam: "Batch Import",tab:"batch-import" ,route: "/questions/batch-import" },
        {nam:'Import Records',tab:"import-records",route: "/questions/import-records"},
      ]
    },
      {nam:'Students',icon:<Student />, activeIcon:<Student isActive={true}  />, route:'/students/all-students',hasChildren: true,children:[{nam:'All Students',tab:"all-students",route:"/students/all-students"},{nam:'Signup Forms',tab:"signup-forms",route:"/students/signup-forms"},{nam:'Student Settings',tab:"student-settings",route:"/students/student-settings"}]},
    ]
const Main = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const activeItem = useSelector((state: RootState) => state.sidebar.activeItem);
  const expandedMenus = useSelector((state: RootState) => state.sidebar.expandedMenus);
  useEffect(() => {
  main.forEach(item => {
    router.prefetch(item.route);

    if (item.children) {
      item.children.forEach(child => {
        router.prefetch(child.route);
      });
    }
  });
}, [router]);
  const handleItemClick = (item: any, index: number) => {
    dispatch(sidebarAction.setActiveItem({ section: 'main', index, subIndex: null }));

    if (item.hasChildren) {
      dispatch(sidebarAction.toggleExpand(item.nam.toLowerCase()));
    } else {
      router.push(item.route); // navigate with Next.js router
    }
      startTransition(() => {
    router.push(item.route);
  });
  };

  const handleChildClick = (child: any, index: number, subIndex: number) => {
    dispatch(sidebarAction.setActiveItem({ section: 'main', index, subIndex }));
    router.push(child.route); // navigate to child route
  };

  return (
     <div className="main mt-2 mt-0 w-full min-w-[150px]">
      <h1 className="small-regular text-[var(--color-Text-secondary)] mb-2">MAIN</h1>
      <ul className="w-full flex flex-col md:gap-[6px]">
        {main.map((item, index) => {
          const hasChildren = item.hasChildren;
          const isActive = activeItem.section === 'main' && activeItem.index === index && activeItem.subIndex === null;

          return (
            <div key={index}>
              <li
                onClick={() => handleItemClick(item, index)}
                className={`small-medium flex  justify-between items-center px-[10px] py-[6px] cursor-pointer rounded-lg ${
                  isActive
                    ? 'lg:bg-[var(--color-Background-bg-primary-hover)] border border-[var(--color-Border-border-focused)] text-[var(--color-Text-primary)]'
                    : 'hover:bg-[var(--color-Background-bg-secondary-hover)] text-[var(--color-Text-secondary)]'
                }`}
              >
                <div className="flex items-center gap-2">
                  {isActive ? <Smallbutton variant="secondary" icon={item.activeIcon} /> : item.icon}
                  <h1 className={`small-medium block ${isActive ? 'text-[var(--color-Text-primary)]' : 'text-[var(--color-Text-secondary)]'}`}>
                    {item.nam}
                  </h1>
                </div>
                <div className="block">
                  {hasChildren && (expandedMenus[item.nam.toLowerCase()] ? <Arrowup /> : <Arrowdown />)}
                </div>
              </li>

              {/* Children */}
              {hasChildren && expandedMenus[item.nam.toLowerCase()] && (
                <ul className="ml-3 mt-2 ">
                  {item.children.map((child, subIndex) => {
                    const isChildActive = activeItem.section === 'main' && activeItem.index === index && activeItem.subIndex === subIndex;
                    return (
                      <li key={subIndex} onClick={() => handleChildClick(child, index, subIndex)}>
                        <div className="small-medium px-[10px] py-[6px] cursor-pointer rounded-lg flex items-center gap-[21px]">
                          <div className="w-1.5 h-9 relative">
                            <div className="w-px h-9 absolute left-[3px] top-0 border-l border-[var(--color-Border-border-primary)] border-dashed"></div>
                            <div className={`w-1.5 h-1.5 absolute left-0 top-[15px] rounded-full ${isChildActive ? 'bg-[#804EEC]' : 'bg-[#AFB2BB]'}`}></div>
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

  )
}

export default memo(Main)
