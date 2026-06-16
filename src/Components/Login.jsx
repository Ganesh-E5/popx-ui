import { Link } from "react-router-dom";
function Login() {

    const labelStyle = "absolute -top-[9px] left-[10px] bg-[#F7F8F9] px-1 text-[13px] text-[#6C25FF]";
    const inputStyle = "w-full h-[40px] border border-[#CBCBCB] rounded-[6px] px-4 text-[14px] text-[#919191]";

    return (
        <div className="flex flex-col justify-center bg-[#F7F8F9] px-5">

            <h1 className="mt-10 text-[28px] font-medium text-[#1D2226] w-[232px] leading-9">
                Signin to your PopX account
            </h1>

            <p className="mt-[14px] text-[18px]  text-[#1D2226]/60 leading-[26px] w-[232px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            </p>

            <div className="mt-[33px] relative">
                <label className={labelStyle}>
                    Email Address
                </label>
                <input
                    type="email"
                    placeholder="Enter email address"
                    className={inputStyle}
                />
            </div>

            <div className="mt-[23px] relative">
                <label className={labelStyle}>
                    Password
                </label>
                <input
                    type="password"
                    placeholder="Enter password"
                    className={inputStyle}
                />
            </div>

            <Link to="/profile" className="w-full mt-[14px]  h-[46px] bg-[#CBCBCB] rounded-[6px] text-white font-medium text-[16px] flex items-center justify-center cursor-pointer" >
                Login      </Link>

        </div>
    );
}

export default Login;