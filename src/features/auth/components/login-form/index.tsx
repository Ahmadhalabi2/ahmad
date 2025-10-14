// components/login-form.tsx
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { loginFormSchemaValidation } from "./config";
import mobile from '../../../../assets/images/dl.beatsnoop 1.png';
import './style.css';
import { useNavigate, Link } from 'react-router-dom';

import axios from 'axios';
import Swal from 'sweetalert2';

// Define the shape of the form data
export interface LoginFormInput {
  email: string;
  password: string;
}

interface ApiUser {
  id: number;
  email: string;
  password: string;
  name: string;
  role: string;
  avatar: string;
}

const LoginForm = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInput>({
    resolver: yupResolver(loginFormSchemaValidation), // Assuming you want to use the schema for validation
  });

  const onSubmit: SubmitHandler<LoginFormInput> = async (data) => {
    try {
      const response = await axios.get('https://api.escuelajs.co/api/v1/users');
      const users = response.data;
      const user = users.find((u: ApiUser) => u.email === data.email && u.password === data.password);

      if (!user) {
        Swal.fire({
          title: 'الحساب غير موجود',
          text: 'يرجى إنشاء حساب جديد.',
          icon: 'error',
          confirmButtonColor: '#DB4444',
          confirmButtonText: 'موافق'
        });
        return;
      }

      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('currentUser', JSON.stringify(user));
      window.dispatchEvent(new Event('userLogin'));
      const redirectTo = localStorage.getItem('redirectAfterLogin') || '/checkout';
      localStorage.removeItem('redirectAfterLogin');
      navigate(redirectTo);
    } catch (error) {
      console.error('Error fetching users:', error);
      Swal.fire({
        title: 'خطأ في تسجيل الدخول',
        text: 'حاول مرة أخرى.',
        icon: 'error',
        confirmButtonColor: '#DB4444',
        confirmButtonText: 'موافق'
      });
    }
  };

  return (
    <div className="container">
      <div className="pic">
       <img src={mobile} alt="mobile" className="mobile" />
    </div>
      <div className="container-text">
        <h2 className="text">Log in to your account</h2>
        <h5>Enter your details below</h5>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email */}
          <div className="container-email">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              
            </label>
            <input {...register("email")} placeholder="Email" type="email" id="email" />
            {Boolean(errors.email?.message) && (
              <p style={{ color: "red" }}>{errors.email?.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="container-password">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              
            </label>
            <input {...register("password")} placeholder="Password" type="password" id="password" />
            {Boolean(errors.password?.message) && (
              <p style={{ color: "red" }}>{errors.password?.message}</p>
            )}
          </div>
          <br />

          {/* Submit */}
          <button type="submit" className="container-button">
            Log in
          </button>
          <Link to="/home">Forgot password?</Link>
          
        </form>
      </div>
    </div>
  );
};

export default LoginForm;