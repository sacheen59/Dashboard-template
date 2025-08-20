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
import { loginSchema } from "@/shared/schema/auth-validation-schema";
import useAuthStore from "@/store/authStore";

const initialValues = {
  emailOrUsername: "",
  password: "",
};

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const login = useAuthStore((state) => state.login);
  const handlePasswordReset = useAuthStore(
    (state) => state.handlePasswordReset
  );
  const navigate = useNavigate();

  function passwordResetHandler() {
    handlePasswordReset();
    navigate("/password-reset");
  }

  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues,
      validationSchema: loginSchema,
      onSubmit: (values, actions) => {
        login();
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
                {/* email */}
                <div className="grid gap-3">
                  <label htmlFor="email" className="text-base font-[400]">
                    Email or Username
                  </label>
                  <input
                    type="text"
                    name="emailOrUsername"
                    value={values.emailOrUsername}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="text-sm tracking-wide py-4 px-3 border-1 outline-none rounded-md focus:border-1 focus:border-primary-color"
                  />
                  {errors.emailOrUsername && touched.emailOrUsername ? (
                    <p className="text-red-500 text-sm tracking-wide leading-6">
                      {errors.emailOrUsername}
                    </p>
                  ) : null}
                </div>
                {/* Password */}
                <div className="grid gap-3">
                  <div className="flex items-center justify-between">
                    <Label
                      htmlFor="email"
                      className="text-base font-[400] tracking-wide"
                    >
                      Password
                    </Label>
                    <p
                      className="ml-auto inline-block text-sm underline-offset-4 cursor-pointer text-primary-color hover:text-primary-color-hover hover:underline"
                      onClick={passwordResetHandler}
                    >
                      Forget Password?
                    </p>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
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
                  <Button
                    type="submit"
                    className="w-full py-6 cursor-pointer text-base tracking-wide hover:bg-primary-color-hover"
                    // onClick={loginHandler}
                  >
                    Login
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
                    Don&apos;t have an account?{" "}
                    <Link
                      to={"/register"}
                      className="underline underline-offset-4 text-primary-color hover:text-primary-color-hover"
                    >
                      Register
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

export default Login;
