import React, { memo, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Smallbutton from '@/components/ui/Smallbutton';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState, sidebarAction } from '@/components/store';import { management } from "@/components/layout/Sidebar/MANADATA";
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
export const useSidebarMana = ()=>{
    const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch<AppDispatch>();
  const activeItem = useSelector((state: RootState) => state.sidebar.activeItem);

  useEffect(() => {
    const index = management.findIndex(item =>
      pathname.startsWith(item.route)
    );

    if (index !== -1) {
      dispatch(
        sidebarAction.setActiveItem({
          section: 'management',
          index,
          subIndex: null,
        })
      );
    }
  }, [pathname, dispatch]);

  const handleItemClick = (item: SidebarItem, index: number) => {
    dispatch(
      sidebarAction.setActiveItem({
        section: 'management',
        index,
        subIndex: null,
      })
    );
    router.push(item.route);
  };

  return {
    handleItemClick,
    activeItem
  }
}