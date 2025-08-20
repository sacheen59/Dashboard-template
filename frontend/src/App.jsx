import { Routes, Route } from "react-router-dom";
import Sidebar from "./shared/Sidebar/Sidebar";
import Header from "./shared/Header/Header";
import Dashboard from "./dashboard/pages/Dashboard";
import Login from "./auth/pages/Login";
import PasswordReset from "./auth/pages/PasswordReset";
import OtpInput from "./auth/pages/OtpInput";
import SetNewPassword from "./auth/pages/SetNewPassword";
import useAuthStore from "./store/authStore";
import Register from "./auth/pages/Register";

const App = () => {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  return (
    <>
      {isLoggedIn && (
        <div className="h-[61px]">
          <Header />
        </div>
      )}

      {isLoggedIn && (
        <div className="h-[calc(100vh-61px)] flex">
          <div className="w-[350px] h-full">
            <Sidebar />
          </div>
          <div className="flex-[1] p-8">
            <Routes>
              <Route path="/dashboard" exact Component={Dashboard} />
            </Routes>
          </div>
        </div>
      )}

      {!isLoggedIn && (
        <Routes>
          <Route path="/login" exact Component={Login} />
          <Route path="/register" exact Component={Register} />
          <Route path="/password-reset" exact Component={PasswordReset} />
          <Route path="/input-otp" exact Component={OtpInput} />
          <Route path="/new-password" exact Component={SetNewPassword} />
        </Routes>
      )}
    </>
  );
};

export default App;
