'use client'
import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import Button from '@/components/ui/Button';
import Arrowup from '@/components/icons/Arrowup';
import Profile from '@/components/tabs/settings/Profile';
import Gen_Info from '@/components/tabs/settings/Gen_Info';
import Pass_sign_in from '@/components/tabs/settings/pass_sign_in';
import Change_email from '@/components/tabs/settings/Change_email';
import Lang_region from '@/components/tabs/settings/Lang_region';
import Notifications from '@/components/tabs/settings/Notifications';
import SmallProfile from '@/components/icons/SmallProfile';
import Notebook from '@/components/icons/Notebook';
import Bell from '@/components/icons/Bell';
import Translate from '@/components/icons/Translate';
import Shield from '@/components/icons/Shield';
import Email from '@/components/icons/email';
import Smallbutton from '@/components/ui/Smallbutton';
import Desktop_Header from '@/components/layout/Desktop_Header';
import Sidebar from '@/components/layout/Sidebar';
import Arrowdown from '@/components/icons/arrowdown';
export default function Settings() {
  const [activeItem, setActiveItem] = useState(0);
const [open, setOpen] = useState(false);

  const menuItems = [
    {nam:"Profile",icon:<SmallProfile/>},
    {nam:"General Information",icon:<Notebook />},
    {nam:"Notifications",icon:<Bell />},
    {nam:"Language and Region",icon:<Translate />},
    {nam:"Password and sign in",icon:<Shield />},
    {nam:"Change email address",icon:<Email />},
  ];
 

  const renderActiveTab = () => {
    switch (activeItem) {
      case 0:
        return <Profile />;
      case 1:
        return <Gen_Info />;
      case 2:
        return <Notifications />;
      case 3:
        return <Lang_region />;
      case 4:
        return <Pass_sign_in />;
      case 5:
        return <Change_email />;
      default:
        return null;
    }
  };

  return (
    <>
    {/* <div className="grid grid-cols-1 md:grid-cols-[72px_1fr] lg:grid-cols-[248px_1fr]  ">
      <Sidebar />
    <div className="lg:rounded-3xl lg:border lg:border-[var(--color-Border-border-primary)] lg:m-2 bg-[var(--color-Background-bg-secondary)]">
      <Header />
      <Desktop_Header /> */}

      <div className="bottom p-6">
        <h1 className="large-bold text-[var(--color-Text-primary)] mb-4 md:hidden">Settings</h1>

        <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] md:gap-6 ">

          {/* Sidebar Tabs */}
          <div className="w-full ">

            <Button
              label="Filter"
              rightIcon={open ? <Arrowup /> : <Arrowdown/>}
              variant="secondary"
              className="w-full mb-2 md:hidden"
              onClick={() => setOpen(!open)} 
            />

            <ul className={`
    flex flex-col gap-2 bg-[var(--color-Background-bg-primary)] 
    border border-[var(--color-Border-border-primary)] rounded-lg p-4
    ${open ? "block" : "hidden"} 
    md:block
  `} >
              <h1 className="large-bold text-[var(--color-Text-primary)] mb-4 hidden md:block">Settings</h1>

              {menuItems.map((item, index) => (
                <li
                  key={index}
                  onClick={() => setActiveItem(index)}
                  className={`small-medium text-[var(--color-Text-secondary)] px-[10px] py-[6px] cursor-pointer transition-all duration-200 lg:flex lg:items-center lg:gap-2 ${
                    activeItem === index
                      ? 'bg-[var(--color-Background-bg-primary-hover)] border border-[var(--color-Border-border-focused)] rounded-lg text-[var(--color-Text-primary)]'
                      : 'hover:bg-[var(--color-Background-bg-secondary-hover)] rounded-lg'
                  }`}
                >
                  <Smallbutton variant='secondary' icon={item.icon} className='hidden lg:flex'  />
                  {item.nam}
                </li>
              ))}
            </ul>
          </div>

          {/* Tab Content */}
          <div className="w-full ">
            {renderActiveTab()}
          </div>
        </div>
      </div>
    {/* </div>
    </div> */}
    </>
  );
}
