import React, { useState } from 'react'

const ActiveRadio = ({bg=""}) => {
 const [active, setActive] = useState(false);
 
   return (
     <div
       onClick={() => setActive(!active)}
       className="w-5 h-5 relative overflow-hidden cursor-pointer"
     >
       {/* ✅ ACTIVE STATE */}
     
         <>
           {/* Outer active purple circle */}
           <div
             className={`
               absolute left-[2px] top-[2px]
               w-4 h-4
               
             
               rounded-[96px]
               shadow-[inset_0px_2px_2px_0px_rgba(22,38,100,0.32)]
              
             `}
             style={{ backgroundColor: bg }}

           ></div>
 
           {/* Inner white circle */}
           <div
             className="
               absolute left-[6px] top-[6px]
               w-2 h-2
               bg-white rounded-full
               shadow-[0px_2px_2px_0px_rgba(27,28,29,0.12)]
               shadow-[inset_0px_-2px_3px_0px_rgba(207,209,211,1)]
               border border-white
             "
           ></div>
         </>
        
     </div>
   );
}

export default ActiveRadio
