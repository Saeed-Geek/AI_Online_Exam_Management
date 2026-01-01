import Plus from '@/components/icons/Plus'
import { courseAction } from '@/components/store';
import Button from '@/components/ui/Button'
import { useDispatch } from 'react-redux'


const Header = () => {
  const dispatch = useDispatch();
  return (
       <main className="min-w-0 flex-1 pb-6 ">
                <div className="top flex flex-col gap-6 md:gap-none  md:flex-row md:justify-between md:items-center">
                    <h1 className='heading-h5 text-[var(--color-Text-primary)]'>Surveys</h1>
                    <div className="md:w-[220px]">
                    <Button variant='primary' className='md:mt-0'  label='Add New Surveys' leftIcon={<Plus />} onClick={()=>dispatch(courseAction.toggle({val:true}))}/>
                    </div>
                </div>
              </main >
  )
}

export default Header