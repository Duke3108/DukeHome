import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form } from "@/components/ui/form";
import { FormInput } from "@/components/forms";
import { Button } from "@/components/ui/button";
import { useGoogleLogin } from "@react-oauth/google";

const formSchema = z.object({
  emailOrPhone: z.string().min(1, "Vui lòng nhập email hoặc số điện thoại"),
  fullName: z.string().min(1, "Vui lòng nhập họ và tên"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
});

const Login = () => {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      emailOrPhone: "",
      fullName: "",
      password: "",
    },
  });

  const [variant, setVariant] = useState("login");

  const toggleVariant = () => {
    setVariant((prev) => (prev === "login" ? "register" : "login"));
  };

  const handleLoginByGoogle = useGoogleLogin({
    onSuccess: tokenResponse => console.log(tokenResponse),
    onError: error => console.error("Login Failed:", error),
  });

  return (
    <div className="grid grid-cols-10">
      <div className="grid col-span-4 place-items-center">
        <img
          src="/jpg/banner-login.jpg"
          alt="login"
          className="object-contain w-full"
        />
      </div>
      <div className="col-span-6 p-8">
        <p className="text-base font-bold">Xin chào bạn</p>
        <p className="mb-8 text-2xl font-bold">
          {variant === "login"
            ? "Đăng nhập để tiếp tục"
            : "Đăng ký tài khoản mới"}
        </p>

        <Form {...form}>
          <form className="space-y-4">
            {variant === "register" && (
              <FormInput
                form={form}
                label="Họ và tên"
                name="fullName"
                placeholder={"Nhập họ và tên"}
              />
            )}
            <FormInput
              form={form}
              label="Email hoặc Số điện thoại"
              name="emailOrPhone"
              placeholder={"Nhập email hoặc số điện thoại"}
            />
            <FormInput
              form={form}
              label="Mật khẩu"
              name="password"
              placeholder={"Nhập mật khẩu"}
              type={"password"}
            />
            {variant === "login" ? (
              <Button className={"w-full mt-4"} type="submit">
                Đăng nhập
              </Button>
            ) : (
              <Button className={"w-full mt-4"} type="submit">
                Đăng ký
              </Button>
            )}

            <div className="relative flex items-center w-full h-6 mb-3">
              <div className="w-full h-[1px] bg-stone-200"></div>
              <div className="absolute inset-0 flex items-center w-full bg-transparent">
                <p className="px-2 mx-auto text-sm text-gray-600 bg-white w-fit ">
                  Hoặc
                </p>
              </div>
            </div>
            <Button onClick={handleLoginByGoogle} className={"w-full"} type="submit" variant={"outline"}>
              <img
                src="/svg/google.svg"
                alt="google"
                className="object-cover w-4 h-4"
              />
              <span>Đăng nhập với Google</span>
            </Button>
            <p className="text-sm text-center">
              <span>
                {variant === "login"
                  ? "Bạn chưa có tài khoản?"
                  : "Bạn đã có tài khoản?"}
              </span>
              <span
                onClick={toggleVariant}
                className="text-red-500 underline cursor-pointer"
              >
                {" "}
                {variant === "login" ? "Đăng ký" : "Đăng nhập"}
              </span>
              <span> tại đây</span>
            </p>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default Login;
