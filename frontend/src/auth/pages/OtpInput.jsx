import React, { useState } from "react";
import logoImage from "../../assets/logo.png";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import useAuthStore from "@/store/authStore";
import { useNavigate } from "react-router-dom";

const OtpInput = () => {
  const [value, setValue] = useState("");
  const navigate = useNavigate();
  const handleOTP = useAuthStore((state) => state.handleOTP);

  function OTPHandler() {
    handleOTP();
    navigate("/new-password");
  }
  return (
    <div className="flex flex-col items-center gap-1 mt-10">
      <img src={logoImage} className="h-[50px] w-[50px]" alt="logo-image" />
      <h3 className="text-xl font-[600] leading-8">Enter your OTP</h3>
      <p className="text-base text-gray-700 tracking-wide">
        Enter the OTP sent to your email address and
      </p>
      <p className="text-base text-gray-700 tracking-wide">set New Password.</p>
      <div className="space-x-2 my-4">
        <InputOTP
          maxLength={6}
          value={value}
          onChange={(value) => setValue(value)}
        >
          <InputOTPGroup>
            <InputOTPSlot index={0} className="h-14 w-14 text-xl" />
            <InputOTPSlot index={1} className="h-14 w-14 text-xl" />
            <InputOTPSlot index={2} className="h-14 w-14 text-xl" />
            <InputOTPSlot index={3} className="h-14 w-14 text-xl" />
            <InputOTPSlot index={4} className="h-14 w-14 text-xl" />
            <InputOTPSlot
              index={5}
              className="h-14 w-14 text-xl focus:ring-primary-color"
            />
          </InputOTPGroup>
        </InputOTP>
      </div>
      <Button type="submit" className="cursor-pointer" onClick={OTPHandler}>
        Send OTP
      </Button>
    </div>
  );
};

export default OtpInput;
