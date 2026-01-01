
import Smallbutton from './Smallbutton'
import Edit from '@/components/icons/Edit'
import Eye from '../icons/Eye'
import Delete from '../icons/Delete'
import Checkbox from './Checbox'
import { log } from 'console'
import Button from './Button'
import Chip from './Chip'
import { memo } from 'react'


const DynamicSurveyTable: React.FC<{ item: any }> = ({ item }) => {
    console.log(item)
  return (
    <tr className="h-16 bg-[var(--color-Background-bg-secondary)] border-b border-[var(--color-Border-border-primary)]">

       <td className="px-3 ">
              <div className="flex items-center gap-3">
                <Checkbox />
                <h1 className="text-base font-medium text-[var(--color-Text-primary)] line-clamp-1 ">
                {item.Title}
              </h1>
             </div>
            </td>

      {/* Tags */}
        <td className="px-3 w-[200px]">
        <ul>
          <li><Button label={item.Tags.label} variant={item.Tags.variant} size={item.Tags.size} className={item.Tags.className} />
</li>
        </ul>
      </td>

      {/* Status */}
      <td className="px-3">
        <Chip  label={item.Status.label} bgColor={item.Status.bgColor} borderColor={item.Status.borderColor} className={item.Status.className} />
      </td>
          {/* Size */}
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.Subscribe}
        </span>
      </td>

        <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.Viewed}
        </span>
      </td>
      <td className="px-3">
        <span className="text-base font-medium text-[var(--color-Text-primary)]">
          {item.Creation}
        </span>
      </td>

      
        <td className="px-3">
        <div className="flex items-center justify-between ">
          <div className="l flex items-center gap-2">
            <div className="w-8 h-8">
          <img
            src={item.Owner.img}
            className="w-full h-full rounded-full"
          />
        </div>
        <div className="con hidden lg:block">
            <h1 className='medium-medium text-[var(--color-Text-primary)]'>{item.Owner.name} </h1>
          
          </div>
          </div>

        </div>
      </td>

      {/* Actions (always UI-level, not JSON) */}
      <td className="px-3">
        <div className="flex gap-2">
          <Smallbutton variant="secondary" icon={<Delete />} />
          <Smallbutton variant="secondary" icon={<Edit />} />
          <Smallbutton variant="secondary" icon={<Eye />} />
        </div>
      </td>
    </tr>
  )
}

export default memo(DynamicSurveyTable);
