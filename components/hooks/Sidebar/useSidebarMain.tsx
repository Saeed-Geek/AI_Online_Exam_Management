import { useEffect, startTransition } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { usePathname, useRouter } from 'next/navigation';
import { AppDispatch, RootState, sidebarAction } from '@/components/store';
import {main} from '@/components/layout/Sidebar/MAINDATA'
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
export const useSidebarMain = () => {
   const router = useRouter();
    const pathname = usePathname();
    const dispatch = useDispatch<AppDispatch>();
  
    const activeItem = useSelector((state: RootState) => state.sidebar.activeItem);
    const expandedMenus = useSelector(
      (state: RootState) => state.sidebar.expandedMenus as Record<string, boolean>
    );
  
    /* Prefetch routes */
    useEffect(() => {
      main.forEach(item => {
        router.prefetch(item.route);
        item.children?.forEach(child => router.prefetch(child.route));
      });
    }, [router]);
  
    /* Sync URL → sidebar */
    useEffect(() => {
      main.forEach((item, index) => {
        if (pathname.startsWith(item.route)) {
          dispatch(
            sidebarAction.setActiveItem({
              section: 'main',
              index,
              subIndex: null,
            })
          );
  
          if (item.hasChildren) {
            dispatch(sidebarAction.expandMenu(item.nam.toLowerCase()));
          }
        }
  
        item.children?.forEach((child, subIndex) => {
          if (pathname.startsWith(child.route)) {
            dispatch(
              sidebarAction.setActiveItem({
                section: 'main',
                index,
                subIndex,
              })
            );
  
            dispatch(sidebarAction.expandMenu(item.nam.toLowerCase()));
          }
        });
      });
    }, [pathname, dispatch]);
  
    
  
    const onItemClick = (item: SidebarItem, index: number) => {
      dispatch(
        sidebarAction.setActiveItem({
          section: 'main',
          index,
          subIndex: null,
        })
      );
  
      if (item.hasChildren) {
        dispatch(sidebarAction.toggleExpand(item.nam.toLowerCase()));
      }
  
      startTransition(() => {
        router.push(item.route);
      });
    };
  
    const onChildClick = (
      child: SidebarChild,
      index: number,
      subIndex: number
    ) => {
      dispatch(
        sidebarAction.setActiveItem({
          section: 'main',
          index,
          subIndex,
        })
      );
  
      router.push(child.route);
    };

  return {
    activeItem,
    expandedMenus,
    onItemClick,
    onChildClick,
  };
};
