import { useContext, useEffect, useState} from "react";
import Logo from "../../assets/images/home/admin-logo.png";
import "./login.css";
import { useApi } from "../../customHook/useApi";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/authContext";

type LoginForm = {
  username: string;
  password: string;
};

export function LoginPage() {
  const [captureValue, setCaptureValue] = useState<number | null>(null);
  const [captureCheck, setCaptureCheck] = useState<string | null>(null);

  const initialForm: LoginForm = {
    username: "",
    password: "",
  };

  const authContext = useContext(AuthContext);
  if (!authContext) throw new Error("LoginPage must be used inside AuthProvider");
  const { setAuth } = authContext;

  const navigate = useNavigate();
  const [formData, handleChange] = useApi(initialForm);

  const generateCaptcha = () => {
    setCaptureValue(Math.floor(Math.random() * 10000));
  };

  useEffect(() => {
    generateCaptcha();
  }, []);


  const handleSubmit = async () => {


    if (Number(captureValue) === Number(captureCheck)) {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(formData),
        });

        const res: { message?: string } = await response.json();

        if (response.ok) {
          setAuth(true);
          toast.success(res.message || "Login successful");
          setTimeout(() => {
            navigate("/dashboard");
          }, 2000);
        } else {
          toast.error(res.message || "Login failed");
        }
      } catch (err: unknown) {
        if (err instanceof Error) toast.error(err.message);
        else toast.error("Something went wrong 😢");
      }
    } else {
      toast.error("Captcha Not Match");
    }
  };

  return (
    <>
      <Toaster />
      <div className="loginBody">
        <div className="login-wrap">
          <div className="login-box">
            <div className="logo">
              <img src={Logo} alt="Logo" />
            </div>
            <h2>Admin Login</h2>

            <div className="field">
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter Username"
              />
            </div>

            <div className="field">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter Password"
              />
            </div>

            <div className="row remember">
              <label>
                <input type="checkbox" /> Remember Me
              </label>
            </div>

            <div className="captcha-row">
              <div className="captcha-box">{captureValue}</div>
              <button type="button" className="refresh" onClick={generateCaptcha}>
                Refresh
              </button>
            </div>

            <div className="field">
              <input
                type="number"
                placeholder="Enter Captcha"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setCaptureCheck(e.target.value.trim())
                }
              />
            </div>

            <button className="login-btn" onClick={handleSubmit}>
              Login
            </button>

            <a href="" className="forgot">
              Forgot Password?
            </a>
          </div>
        </div>
      </div>
    </>
  );
}