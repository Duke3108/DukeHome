import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Slider } from '@/components/ui/slider'
import { MoveRight, X } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import PropTypes from 'prop-types'

const PopoverRange = ({name, label, options = []}) => {
    const form = useForm({
        defaultValues: {
            [name]: [0, 100]
        }
    })
    const triggerRef = useRef(null)
    const [widthContent, setWidthContent] = useState(0)
    useEffect(() => {
    const updateWidth = () => {
      if (triggerRef.current) {
        const width = triggerRef.current.getBoundingClientRect()?.width;
        setWidthContent(width);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => {
      window.removeEventListener("resize", updateWidth);
    };
  }, []);
  return (
   <Popover>
    <PopoverTrigger ref={triggerRef} className="px-4 py-2 border rounded-md cursor-pointer">{label}</PopoverTrigger>
    <PopoverContent style={{ width: widthContent }} className="relative p-0 h-[364px]">
        <div className='flex items-center justify-center p-4 border-b'>
            <p className='font-bold'>{label}</p>
            <Button className="absolute bottom-0 right-1 top-1" variant="dropdown">
                <X size={16}/>
            </Button>
        </div>
        <div className='p-4 space-y-4 max-h-[250px] overflow-y-auto'>
            <div className='flex items-center justify-center gap-4'>
                <div className='flex flex-col items-center'>
                    <p className='mb-2 text-xs font-bold'>Thấp nhất</p>
                    <Input placeholder='Từ' className='w-[90px]'/>
                </div>
                <MoveRight size={16} className='mt-6'/>
                <div className='flex flex-col items-center'>
                    <p className='mb-2 text-xs font-bold'>Cao nhất</p>
                    <Input placeholder='Đến' className='w-[90px]'/>
                </div>
            </div>
            <Form {...form}>
                <FormField
                    name={name}
                    control={form.control}
                    render={({ field }) => <FormItem className="py-4">
                        <FormControl>
                            <Slider
                            defaultValue={[0, 100]}
                                value={field.value}
                                onValueChange={val => form.setValue(name, val)}
                                min={0}
                                max={100}
                                step={1}
                            />
                        </FormControl>
                    </FormItem>}
                />
            </Form>
            <Form {...form}>
                <FormField
                    name={`_${name}`}
                    control={form.control}
                    render={({ field }) => <FormItem className="">
                        <FormControl>
                            <RadioGroup value={field.value} onValueChange={field.onChange} className="space-y-1">
                                {options.map((el) => (
                                    <FormItem key={el.id} className="flex items-center justify-between">
                                        <FormLabel>{el.label}</FormLabel>
                                        <FormControl>
                                            <RadioGroupItem value={el.value} className="w-4 h-4 border-black" />
                                        </FormControl>
                                    </FormItem>
                                ))}
                            </RadioGroup>
                        </FormControl>
                    </FormItem>}
                />
            </Form>
        </div>
        <div className='flex items-center justify-end h-[57px] p-4 border-t border-gray-200'>
            <Button>Áp dụng</Button>
        </div>
    </PopoverContent>
   </Popover>
  )
}

export default PopoverRange
PopoverRange.propTypes = {
    name: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    options: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.number,
        value: PropTypes.string,
        label: PropTypes.string
    })).isRequired
}