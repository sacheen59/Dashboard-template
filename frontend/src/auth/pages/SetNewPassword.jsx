import React, { useState } from "react";
import logoImage from "../../assets/logo.png";
import { Button } from "@/components/ui/button";
import { useFormik } from "formik";
import { newPasswordSchema } from "@/shared/schema/auth-validation-schema";
import { EyeOff, Eye } from "lucide-react";
import useAuthStore from "@/store/authStore";
import { useNavigate } from "react-router-dom";

const initialValues = {
  password: "",
  confirmPassword: "",
};

const SetNewPassword = () => {
  const navigate = useNavigate();
  const handleSetNewPassword = useAuthStore(
    (state) => state.handleSetNewPassword
  );

  const [showPassword, setShowPassword] = useState(false);
  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: initialValues,
      validationSchema: newPasswordSchema,
      onSubmit: (values, actions) => {
        handleSetNewPassword();
        actions.resetForm();
        navigate("/login");
      },
    });

  function handleShowPassword() {
    setShowPassword((prevState) => !prevState);
  }
  return (
    <div className="flex flex-col items-center gap-1 mt-10">
      <img src={logoImage} className="h-[50px] w-[50px]" alt="logo-image" />
      <h3 className="text-xl font-[600] leading-8">Set your New Password</h3>
      <p className="text-base text-gray-700 tracking-wide">
        Enter your new password and
      </p>
      <p className="text-base text-gray-700 tracking-wide">confirm password</p>

      <form className="mt-4 flex flex-col gap-6" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4">
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="New password"
              className="text-sm tracking-wide py-4 px-3 border-1 outline-none rounded-md focus:border-1 focus:border-primary-color w-full"
            />
            {!showPassword && (
              <EyeOff
                size={20}
                className="absolute top-1/3 right-6 cursor-pointer"
                onClick={handleShowPassword}
              />
            )}
            {showPassword && (
              <Eye
                size={20}
                className="absolute top-1/3 right-6 cursor-pointer"
                onClick={handleShowPassword}
              />
            )}
            {errors.password && touched.password ? (
              <p className="text-red-500 text-sm tracking-wide leading-6">
                {errors.password}
              </p>
            ) : null}
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Confirm password"
              className="text-sm tracking-wide py-4 px-3 border-1 outline-none rounded-md focus:border-1 focus:border-primary-color w-full"
            />
            {!showPassword && (
              <EyeOff
                size={20}
                className="absolute top-1/3 right-6 cursor-pointer"
                onClick={handleShowPassword}
              />
            )}
            {showPassword && (
              <Eye
                size={20}
                className="absolute top-1/3 right-6 cursor-pointer"
                onClick={handleShowPassword}
              />
            )}
            {errors.confirmPassword && touched.confirmPassword ? (
              <p className="text-red-500 text-sm tracking-wide leading-6">
                {errors.confirmPassword}
              </p>
            ) : null}
          </div>
        </div>

        <Button type="submit" className="py-6 cursor-pointer">
          Set password
        </Button>
      </form>
    </div>
  );
};

export default SetNewPassword;
