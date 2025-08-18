import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { banners } from '@/lib/constant';
import React, { useEffect, useRef, useState } from 'react'

const BannerSlider = () => {
    const intervalRef = useRef();

    const [api, setApi] = useState(null);

    const startAutoPlay = () => {
        intervalRef.current = setInterval(() => {
            api.scrollNext()
        }, 3000);
    }

    useEffect(() => {
        if(!api) return
        startAutoPlay();

        return () => {
            if(intervalRef.current) clearInterval(intervalRef.current);
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [api]);

  return (
    <div className='w-full'>
        <Carousel setApi={setApi} opts={{loop: true}}>
            <CarouselContent>
                {banners.map((el) => (
                    <CarouselItem key={el.id}>
                        <img src={el.imageUrl} alt={'banner'} className='w-full aspect-[3/1] object-cover'/>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="text-white cursor-pointer bg-black/60 left-2 hover:bg-white/50"/>
            <CarouselNext className="text-white cursor-pointer bg-black/60 right-2 hover:bg-white/50"/>
        </Carousel>
    </div>
  )
}

export default BannerSlider