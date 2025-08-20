import React from "react";
import logoImage from "../../assets/logo.png";
import { Button } from "@/components/ui/button";
import { useFormik } from "formik";
import { passwordResetEmailSchema } from "@/shared/schema/auth-validation-schema";
import useAuthStore from "@/store/authStore";
import { useNavigate } from "react-router-dom";

const PasswordReset = () => {
  const navigate = useNavigate();

  const handlePasswordReset = useAuthStore(
    (state) => state.handlePasswordReset
  );

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues: {
        email: "",
      },
      validationSchema: passwordResetEmailSchema,
      onSubmit: (values, actions) => {
        console.log("submit button clicked ....");
        handlePasswordReset();
        actions.resetForm();
        navigate("/input-otp");
      },
    });
  return (
    <div className="flex flex-col items-center gap-1 mt-10">
      <img src={logoImage} className="h-[50px] w-[50px]" alt="logo-image" />
      <h3 className="text-xl font-[600] leading-8">Reset your password</h3>
      <p className="text-base text-gray-700 tracking-wide">
        Enter your user account's verified email address and
      </p>
      <p className="text-base text-gray-700 tracking-wide">
        we will send you OTP.
      </p>

      <form className="mt-4 flex flex-col gap-6" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            name="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Enter your email"
            className="px-4 py-4 rounded-xl caret-gray-color border-1 border-border-color outline-none focus:border-1 focus:border-primary-color focus:outline-none"
          />
          {errors.email && touched.email ? (
            <p className="text-sm text-red-500 tracking-wide">{errors.email}</p>
          ) : null}
        </div>

        <Button type="submit" className="py-6 cursor-pointer">
          Send Password reset email
        </Button>
      </form>
    </div>
  );
};

export default PasswordReset;
