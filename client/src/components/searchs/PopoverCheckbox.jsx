import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { X } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { useForm } from 'react-hook-form'
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form'
import { Checkbox } from '@/components/ui/checkbox'

const PopoverCheckbox = ({name,label, options = []}) => {
    const form = useForm({
        defaultValues: {
            [name]: [""]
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
            <Form {...form}>
                <FormField
                    name={name}
                    control={form.control}
                    render={() => (
                        <FormItem>
                            {options.map((el) => (
                                <FormField
                                    key={el.id}
                                    name={name}
                                    control={form.control}
                                    render={({ field }) => (
                                        <FormItem className="flex items-center justify-between space-y-2">
                                            <FormLabel>{el.label}</FormLabel>
                                            <FormControl>
                                                <Checkbox
                                                    className="w-4 h-4 border-black cursor-pointer"
                                                    checked={field.value.includes(el.id)}
                                                    onCheckedChange={(checked) => {
                                                        if (checked) {
                                                            field.onChange([...field.value, el.id]);
                                                        } else {
                                                            field.onChange(field.value.filter((id) => id !== el.id));
                                                        }
                                                    }}
                                                />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                            ))}
                        </FormItem>
                    )}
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

export default PopoverCheckbox
PopoverCheckbox.propTypes = {
    name: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    options: PropTypes.array.isRequired
}