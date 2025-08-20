import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import logoImage from "@/assets/logo.png";
import { Label } from "@/components/ui/label";
import { EyeOff, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import googleLogo from "@/assets/images/google.png";
import facebookLogo from "@/assets/images/facebook.png";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { registerSchema } from "@/shared/schema/auth-validation-schema";
import useAuthStore from "@/store/authStore";

const initialValues = {
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const register = useAuthStore((state) => state.register);
  const navigate = useNavigate();

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues,
      validationSchema: registerSchema,
      onSubmit: (values, actions) => {
        register();
        actions.resetForm();
        navigate("/dashboard");
      },
    });

  function handleShowPassword() {
    setShowPassword((prevState) => !prevState);
  }
  return (
    <div className=" min-h-svh w-full flex items-center justify-center">
      <div className="w-full max-w-sm md:max-w-md">
        <Card className="shadow-none border-1 border-border-color">
          <CardHeader className="mb-6">
            <CardTitle className="flex items-center justify-center gap-2">
              <img src={logoImage} alt="logo" className="w-[48px] h-[48px]" />
            </CardTitle>
            <CardDescription className="text-center mt-2">
              <h3 className="text-xl leading-10 text-black font-[600]">
                Welcome Back.
              </h3>
              <p className="text-sm tracking-wide leading-6">
                Enter your Credentials to access your account.
              </p>
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-5">
                {/* username */}
                <div className="grid gap-3">
                  <label htmlFor="username" className="text-base font-[400]">
                    Username
                  </label>
                  <input
                    id="username"
                    type="text"
                    name="username"
                    placeholder="John123"
                    value={values.username}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="text-sm tracking-wide py-4 px-3 border-1 outline-none rounded-md focus:border-1 focus:border-primary-color"
                  />
                  {errors.username && touched.username ? (
                    <p className="text-red-500 text-sm tracking-wide leading-6">
                      {errors.username}
                    </p>
                  ) : null}
                </div>
                {/* email */}
                <div className="grid gap-3">
                  <label htmlFor="email" className="text-base font-[400]">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="example@gmail.com"
                    className="text-sm tracking-wide py-4 px-3 border-1 outline-none rounded-md focus:border-1 focus:border-primary-color"
                  />
                  {errors.email && touched.email ? (
                    <p className="text-red-500 text-sm tracking-wide leading-6">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
                {/* password */}
                <div className="grid gap-3">
                  <Label
                    htmlFor="password"
                    className="text-base font-[400] tracking-wide"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      id="password"
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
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
                  </div>
                  {errors.password && touched.password ? (
                    <p className="text-red-500 text-sm tracking-wide leading-6">
                      {errors.password}
                    </p>
                  ) : null}
                  {/* confirm password */}
                  <Label
                    htmlFor="confirm-password"
                    className="text-base font-[400] tracking-wide"
                  >
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="confirm-password"
                      name="confirmPassword"
                      value={values.confirmPassword}
                      onChange={handleChange}
                      onBlur={handleBlur}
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
                  </div>
                  {errors.confirmPassword && touched.confirmPassword ? (
                    <p className="text-red-500 text-sm tracking-wide leading-6">
                      {errors.confirmPassword}
                    </p>
                  ) : null}

                  <Button
                    type="submit"
                    className="w-full py-6 cursor-pointer text-base tracking-wide hover:bg-primary-color-hover"
                    // onClick={loginHandler}
                  >
                    Register
                  </Button>
                  {/* or continue with text */}
                  <div className="flex items-center w-full gap-2 text-sm text-muted-foreground">
                    <div className="h-px flex-1 bg-border-color"></div>
                    <span className="whitespace-nowrap">Or continue with</span>
                    <div className="h-px flex-1 bg-border-color"></div>
                  </div>
                  {/* login with goole facebook */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Button
                      variant={"outline"}
                      className="w-full cursor-pointer"
                      type="button"
                    >
                      <img
                        src={googleLogo}
                        alt="google logo"
                        className="h-[20px] w-[20px]"
                      />
                      <span className="text-sm text-gray-color"> Google</span>
                    </Button>
                    <Button
                      variant={"outline"}
                      className="w-full cursor-pointer"
                      type="button"
                    >
                      <img
                        src={facebookLogo}
                        alt="google logo"
                        className="h-[20px] w-[20px]"
                      />
                      <span className="text-sm text-gray-color">Facebook</span>
                    </Button>
                  </div>

                  {/* already have an account sign up */}
                  <div className="text-center text-sm tracking-wider mt-4">
                    Already have an account?{" "}
                    <Link
                      to={"/login"}
                      className="underline underline-offset-4 text-primary-color hover:text-primary-color-hover"
                    >
                      Login
                    </Link>
                  </div>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Register;
