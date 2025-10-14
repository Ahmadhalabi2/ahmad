import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import './style.css';

import type { SubmitHandler } from "react-hook-form";
import { signupFormSchemaValidation } from "./config";
import googleIcon from '../../../../assets/images/Icon-Google.svg';
import mobile from '../../../../assets/images/dl.beatsnoop 1.png';
import { useNavigate, Link } from 'react-router-dom';

import axios from 'axios';
import Swal from 'sweetalert2';


export interface SignUpFormInput {
 name:string;
  email: string;
  password: string;
}



const SignUpForm = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormInput>({
    resolver: yupResolver(signupFormSchemaValidation), // Assuming you want to use the schema for validation
  });
  const onSubmit: SubmitHandler<SignUpFormInput> = async (data) => {
    try {
      const response = await axios.post('https://api.escuelajs.co/api/v1/users', {
        name: data.name,
        email: data.email,
        password: data.password,
        avatar: 'https://picsum.photos/800',
        role: 'customer'
      });
      const newUser = response.data;
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      window.dispatchEvent(new Event('userLogin'));
      navigate('/checkout');
    } catch (error) {
      console.error('Error creating user:', error);
      Swal.fire({
        title: 'خطأ في إنشاء الحساب',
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
        <h2 className="text">Create Account</h2>
        <h5>Enter your details below</h5>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div className="container-firstName">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              
            </label>
            <input
              placeholder="Name"
              type="text"
              id="name"
              {...register("name", {
                required: "Name is required",
              })}
            />
            {Boolean(errors.name?.message) && (
              <p style={{ color: "red" }}>{errors.name?.message}</p>
            )}
          </div>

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
            <input
              placeholder="Password"
              type="password"
              id="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters long",
                },
              })}
            />
            {Boolean(errors.password?.message) && (
              <p style={{ color: "red" }}>{errors.password?.message}</p>
            )}
          </div>


          {/* Submit */}
          <button type="submit" className="container-button2">
            Create Account
          </button>
          <button type="button" className="container-button3">
            <img src={googleIcon} alt="Google" className="google-icon" />
            Sign up with Google
          </button>

         <p className="bottom-link">Already have account? <Link to="/login">Log in</Link></p>
        </form>
      </div>
    </div>
  );
};
export default SignUpForm;
