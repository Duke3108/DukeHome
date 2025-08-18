import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import React, { useState } from 'react'
import { Search as SearchIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PopoverCheckbox, PopoverRange, SelectProvince } from '@/components/searchs';
import { cn } from '@/lib/utils';
import { postRentTypes, postSellTypes, prices, sizes } from '@/lib/constant';

const postTypes = ["Cho thuê", "Bán"].map((el,idx) => ({ id: idx,label: el,value: el }))

const Search = () => {
    const [activedTab, setActivedTab] = useState("Cho thuê")
    const [isShowSelect, setIsShowSelect] = useState(false)
  return (
    <div className='absolute top-0 bottom-0 flex items-center justify-center left-10 right-10 text-slate-50'>
        <div className='max-w-full w-[945px]'>
            <Tabs className="gap-0" onValueChange={(value) => setActivedTab(value)} value={activedTab}>
                <TabsList className="gap-1 p-0 bg-transparent">
                    {postTypes.map((el) => (
                        <TabsTrigger 
                        className="cursor-pointer rounded-b-none px-4 data-[state=active]:bg-black/60 min-w-[100px] data-[state=active]:text-white h-full text-black/80 bg-white/80" 
                        key={el.id} 
                        value={el.value}>
                            {el.label}
                        </TabsTrigger>
                    ))}
                </TabsList>
                {postTypes.map((el) => (
                    <TabsContent 
                    key={el.id} 
                    value={el.value} 
                    className="h-40 p-4 space-y-4 text-sm rounded-md rounded-tl-none bg-black/60">
                        <div 
                        onClick={() => setIsShowSelect(!isShowSelect)}
                        className={cn('relative flex items-center justify-between p-2 rounded-md cursor-pointer bg-slate-50', isShowSelect && 'rounded-b-none')}>
                            <p className='flex items-center gap-2 text-sm font-semibold text-black '>
                                <SearchIcon size={20} color='#222222' />
                                <span>Trên toàn quốc</span>
                            </p>
                            <Button>Tìm kiếm</Button>
                            {isShowSelect && <SelectProvince onClose={() => setIsShowSelect(false)} />}
                        </div>
                        <div className='grid grid-cols-3 gap-4'>
                            <PopoverRange name="price" label="Mức giá" options={prices} />
                            <PopoverRange name="size" label="Diện tích" options={sizes} />
                            <PopoverCheckbox name="postType" label="Loại bất động sản" options={activedTab === "Cho thuê" ? postRentTypes.map((el)=> ({id:el.pathname, label: el.name})) : postSellTypes.map((el)=> ({id:el.pathname, label: el.name}))} />
                        </div>
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    </div>
  )
}

export default Search