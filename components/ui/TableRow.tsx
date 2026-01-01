import React from "react";
import Checkbox from '../ui/Checbox'
import Smallbutton from "./Smallbutton";
import  Delete from "../icons/Delete";
import  Edit from "../icons/Edit";
import  Eye from "../icons/Eye";

export interface TableRowProps {
  no: number;
  fileName: string;
  type: string;
  size: string;
  uploadTime: string;
  category: string;
}

export default function TableRow({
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
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.file.name}
        </span>
      </td>

      {/* Type */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.file.type}
        </span>
      </td>

      {/* Size */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.file.size}
        </span>
      </td>

      {/* Upload Time */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.uploadedAt.date}
        </span>
      </td>

      {/* Category */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.category}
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
