import React from "react";
import { Link } from "react-router-dom";

function Signup() {
  const labelStyle = "absolute -top-[9px] left-[10px] bg-[#F7F8F9] px-1 text-[13px] text-[#6C25FF]";
  const inputStyle = "w-full h-[40px] border border-[#CBCBCB] rounded-[6px] px-4 text-[14px] font-light";
  return (
    <div className="w-full h-full  px-5 pt-10 flex flex-col">
      <h1 className="text-[28px] font-medium text-[#1D2226] leading-tight w-[190px]">
        Create your PopX account
      </h1>

      <div className="mt-[31px] flex flex-col gap-[29px]">
        <div className="relative">
          <label className={labelStyle}>
            Full Name<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value="Marry Doe"
            className={inputStyle}
          />
        </div>

        <div className="relative">
          <label className={labelStyle}>
            Phone number<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value="Marry Doe"
            className={inputStyle}
          />
        </div>

        <div className="relative">
          <label className={labelStyle}>
            Email address<span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value="Marry Doe"
            className={inputStyle}
          />
        </div>

        <div className="relative">
          <label className={labelStyle}>
            Password<span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            value="Marry Doe"
            className={inputStyle}
          />
        </div>

        <div className="relative">
          <label className={labelStyle}>
            Company name
          </label>
          <input
            type="text"
            value="Marry Doe"
            className={inputStyle}
          />
        </div>
      </div>
      <div className="mt-[18px]">
        <p className="text-[13px] text-[#1D2226] ">
          Are you an Agency?<span className="text-red-500">*</span>
        </p>

        <div className="flex items-center gap-[23px] mt-[10px]">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="agency"
              defaultChecked
              className="accent-[#6C25FF] w-[22px] h-[22px]"
            />
            <span className="text-[14px] font-light" >Yes</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="radio"
              name="agency"
              className="accent-[#6C25FF] w-[22px] h-[22px]"
            />
            <span className="text-[14px] font-light">No</span>
          </label>
        </div>
      </div>

      <Link to="/profile" className="w-full mt-auto mb-[30px] h-[46px] bg-[#6C25FF] rounded-[6px] text-white font-medium text-[16px] flex items-center justify-center cursor-pointer" >
        Create Account
      </Link>
    </div>
  );
}

export default Signup;