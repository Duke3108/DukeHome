import { FormInput } from '@/components/forms'
import { ConditionRender, Section } from '@/components/layouts'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import useMeStore from '@/zustand/useMeStore'
import { zodResolver } from '@hookform/resolvers/zod'
import { FilePenLine } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import z from 'zod'

const FormSchema = z.object({
  email: z.string().optional(),
  phone: z.string().optional(),
  fullname: z.string().min(1, { message: "Tên không được để trống" }),
  avatar: z.array(z.string().url({ message: "Avatar không hợp lệ" })),
  balance: z.number(),
  score: z.number()
})


const Personal = () => {
  const { user } = useMeStore()
  const [isEdit, setisEdit] = useState(false)
  const form = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: '',
      phone: '',
      fullname: '',
      avatar: [],
      balance: 0,
      score: 0
    }
  })

  useEffect(() => {
    if (user) {
      form.reset({
        email: user.email || "",
        phone: user.phone || "",
        fullname: user.fullname || "",
        avatar: [user.avatar],
        balance: user.balance || 0,
        score: user.score || 0
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  return (
    <div className='w-[700px] max-w-full m-auto'>
      <Section title="Thông tin cá nhân">
        <Form {...form}>
          <form className='grid gap-4 gird-cols-10 '>
            <div className='col-span-7 space-y-4'>
              <FormInput
                form={form}
                label={<span>Họ và tên:</span>}
                name={"fullname"}
                readonly={!isEdit}
              />
              <FormInput
                form={form}
                label={<span>Email:</span>}
                name={"email"}
                readonly={true}
              />
              <FormInput
                form={form}
                label={<span>Số điện thoại:</span>}
                name={"phone"}
                readonly={true}
              />
              <FormInput
                form={form}
                label={<span>Số dư tài khoản:</span>}
                name={"balance"}
                readonly={true}
              />
              <FormInput
                form={form}
                label={<span>Điểm tích lũy:</span>}
                name={"score"}
                readonly={true}
              />
              <div className='flex items-center justify-center w-full gap-2'>
                <ConditionRender show={!isEdit} >
                  <Button type='button' onClick={() => setisEdit(true)}>
                    <FilePenLine size={16}/>
                    <span>Cập nhật</span>
                  </Button>
                </ConditionRender>
                <ConditionRender show={isEdit}>
                  <Button className='text-white bg-blue-500 hover:bg-blue-700'>
                    Lưu
                  </Button>
                  <Button className='text-white bg-red-500 hover:bg-red-700' type='button' onClick={() => setisEdit(false)}>
                    Hủy
                  </Button>
                </ConditionRender>
              </div>
            </div>

          </form>
        </Form>
      </Section>
    </div>
  )
}

export default Personal