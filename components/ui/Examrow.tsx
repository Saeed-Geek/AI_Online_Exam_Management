import React from "react";
import Checkbox from '../ui/Checbox'
import Smallbutton from "./Smallbutton";
import  Delete from "../icons/Delete";
import  Edit from "../icons/Edit";
import  Eye from "../icons/Eye";
import Chip from "./Chip";



export default function Examrow({
  item
}: any) {
  return (
    <tr className="h-16 bg-[var(--color-Background-bg-secondary)] border-b border-[var(--color-Border-border-primary)]">

      {/* No + Checkbox */}
      <td className="px-3">
        <div className="flex items-center gap-3">
          <Checkbox />
          <span className="text-base font-medium text-[var(--color-Text-primary)]">{item.no}</span>
        </div>
      </td>

      {/* File Name */}
      <td className="px-3">
        <div className="flex items-center justify-between ">
          <div className="l flex items-center gap-2">
            <div className="w-8 h-8">
          <img
            src={item.sun.img}
            className="w-full h-full rounded-full"
          />
        </div>
        <div className="con hidden lg:block">
            <h1 className='medium-medium text-[var(--color-Text-primary)]'>{item.sun.name} </h1>
          
          </div>
          </div>

        </div>
      </td>

    <td className="px-3">
       <Chip label={item.cen.label} bgColor={item.cen.bgColor} borderColor={item.cen.borderColor} textColor={item.cen.textColor} className={item.className}  />
      </td>

      {/* Size */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.ceTyp}
        </span>
      </td>

      {/* Upload Time */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.semail}
        </span>
      </td>

      {/* Category */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.isDate}
        </span>
      </td>

      {/* Action buttons */}
      <td className="px-3">
        <div className="flex items-center gap-2">
          <Smallbutton variant="secondary" icon={<Delete />} />
          <Smallbutton variant="secondary" icon={<Edit />} />
          <Smallbutton variant="secondary" icon={<Eye />} />
        </div>
      </td>

    </tr>
  );
}
