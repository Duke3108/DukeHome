import { CustomTooltip, Image } from '@/components/layouts'
import { generateDefaultAvatar } from '@/lib/utils'
import useMeStore from '@/zustand/useMeStore'
import { Info } from 'lucide-react'
import React from 'react'

const UserBox = () => {
  const { user } = useMeStore()
  return (
    <div className='flex items-center gap-2 p-4'>
      <div className='relative'>
        <Image
          className='object-cover w-24 h-24 border-2 rounded-full border-slate-200'
          src={user?.avatar}
          fallbackSrc={generateDefaultAvatar(user?.fullname)}
        />
        <div className='absolute bg-white rounded-full bottom-1 right-1'>
          <Image
            src={user?.pricing?.imageUrl}
            className='w-6 h-6 object-cover p-[2px]'
          />
        </div>
      </div>
      <div className='flex flex-col gap-1 mt-2 ml-2'>
        <p className='font-bold'>{user?.fullname}</p>
        <p className='flex items-center gap-2'>
          <span>Điểm:</span>
          <span>{user?.score}</span>
          <CustomTooltip
            
            trigger={<Info size={16}/>}
            content={<>
                <p>
                  <span>Hạng:</span> <span className='italic text-amber-200'>{user?.pricing?.name}</span>
                </p>
                <p>Tích lũy đủ <span className='italic text-amber-200'>{user?.pricing?.requireScoreNextLevel}</span> điểm để thăng hạng</p>
            </>}
          />
        </p>
        <p>
          <span>Số dư TK: </span>
          <span>{user?.balance}</span>
        </p>
      </div>  
    </div>
  )
}

export default UserBox