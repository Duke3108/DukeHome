import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import PropTypes from "prop-types";
import React from "react";

const FormInput = ({ form, label, name, type='text', placeholder, isLogin, readonly=false }) => {
  return (
    <FormField
      
      name={name}
      control={form.control}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input 
              placeholder={placeholder}
              className={`border ${readonly ? "bg-slate-100 cursor-not-allowed" : "bg-white"} `}
              autoComplete={isLogin ? "current-password" : "new-password"} 
              type={type} {...field} readOnly={readonly}
              
              />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormInput;
FormInput.propTypes = {
  form: PropTypes.shape({
    control: PropTypes.any.isRequired,
  }),
  label: PropTypes.string.isRequired,
  readonly: PropTypes.bool,
  name: PropTypes.string.isRequired,
  type: PropTypes.oneOf(["text", "password"]),
}
