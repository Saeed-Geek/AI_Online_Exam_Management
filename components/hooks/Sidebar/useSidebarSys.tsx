import Arrowdown from '@/components/icons/arrowdown';
import Settings from '@/components/icons/Settings';
import Smallbutton from '@/components/ui/Smallbutton';
import { AppDispatch, RootState, sidebarAction, themeAction } from '@/components/store';
import { useRouter, usePathname } from 'next/navigation';
import React, { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {system} from '@/components/layout/Sidebar/SYSDATA'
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
export const useSidebarSys = ()=>{
      const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch<AppDispatch>();
  const activeItem = useSelector((state: RootState) => state.sidebar.activeItem);
  const theme = useSelector((state: RootState) => state.theme.mode);


  useEffect(() => {
    system.forEach((item, index) => {
      if (pathname.startsWith(item.route)) {
        dispatch(
          sidebarAction.setActiveItem({
            section: 'system',
            index,
            subIndex: null,
          })
        );
      }
    });
  }, [pathname, dispatch]);

  
  const handleItemClick = (item: SidebarItem, index: number) => {
    dispatch(
      sidebarAction.setActiveItem({
        section: 'system',
        index,
        subIndex: null,
      })
    );
    router.push(item.route);
  };

  return {handleItemClick,activeItem,dispatch,theme};
}