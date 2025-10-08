import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import useAuthStore from "../store/useAuthStore.js";

const Register = () => {
  const [form, setForm] = useState({ fullName: "Rajesh", email: "rajesh@gmail.com", password: "rajesh123" });
  const navigate = useNavigate();
  const {register} = useAuthStore();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    register(form);
    navigate("/login");
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-800 flex items-center justify-center px-4">
      <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl w-full max-w-md p-8 text-white">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-6 font-sans tracking-wide text-cyan-300/80">
          Create Your Account
        </h2>

        
        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          
          <InputField 
            form={form} 
            handleChange={handleChange} 
            textContent="Full Name" 
            labelName="fullName" 
            placeholder="Suraj Joshi" 
          />
          
          <InputField
            form={form} 
            handleChange={handleChange} 
            textContent="Email" 
            labelName="email" 
            placeholder="suraj@gmail.com" 
          />

          <InputField 
            form={form} 
            handleChange={handleChange} 
            textContent="Password" 
            labelName="password" 
            placeholder="••••••••" 
          />

          {/* Submit */}
          <button
            type="submit"
            className="mt-4 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-white font-bold py-2 cursor-pointer rounded-md transition-all duration-100 shadow-sm hover:shadow-emerald-400/40"
          >
            Register
          </button>
        </form>

        {/* Footer */}
        <p className="text-sm text-gray-300 text-center mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-cyan-400 font-semibold hover:underline hover:text-cyan-300"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
