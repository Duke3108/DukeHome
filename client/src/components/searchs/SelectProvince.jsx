import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'
import React from 'react'
import PropTypes from 'prop-types'
import { provinceTops } from '@/lib/constant'
import useAppStore from '@/zustand/useAppStore'

const SelectProvince = ({ onClose }) => {
    const {provinces} = useAppStore()
  return (
    <div className=' absolute top-full rounded-b-md left-0 right-0 max-h-[500px] overflow-y-auto bg-slate-50 text-black'>
        <div className='flex items-center justify-between px-6 py-4 border-b border-input'>
            <p className='text-sm font-bold'>Bạn muốn tìm bất động sản ở tình thành nào?</p>
            <Button onClick={(e)=> {
                e.stopPropagation()
                onClose()
            }} variant={'dropdown'}>
                <X size={16}/>
            </Button>
        </div>
        <div className='p-6 space-y-6 text-sm'>
            <div className='space-y-4'>
                <p className='font-bold text-slate-400'>Các tỉnh thành nổi bật</p>
                <div className='flex items-center justify-around gap-4 rounded-md'>
                    {provinceTops.map((item) => (
                        <div key={item.id} className='aspect-[3/2] relative group overflow-hidden flex-1 rounded-md'>
                            <img src={item.path} alt={item.label} className='w-full h-full rounded-md group-hover:animate-scale-up-center' />
                            <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent'></div>
                            <p className='absolute left-0 right-0 font-medium text-center text-white bottom-1'>{item.label}</p>
                        </div>
                    ))}
                </div>
            </div>
             <div className='space-y-4'>
                <p className='font-bold text-slate-400'>Tất cả tỉnh thành</p>
                <div className='grid grid-cols-5 gap-4'>
                    {provinces.map((item) => (
                        <p key={item.idProvince} className='cursor-pointer hover:underline hover:text-blue-500'>
                            {item.name}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    </div>
  )
}

export default SelectProvince
SelectProvince.propTypes = {
  onClose: PropTypes.func.isRequired
}