import { Link } from "react-router-dom"
function Home() {
    return (
        <>
            <div className="w-full h-full flex flex-col items-center justify-end pl-5 pr-5">
                <div className="w-full">
                    <div className="text-[#1D2226] text-[28px] leading-[30px]  font-medium">
                        <p>Welcome to PopX</p>
                    </div>
                    <div className="w-[232px]">

                        <p className="text-[18px] leading-[24px] mt-[10px] text-[#1D2226]/60">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                        </p>
                    </div>
                </div>

                <Link to="/signup" className="w-full mt-[29px] h-[46px] bg-[#6C25FF] rounded-[6px] text-white font-medium text-[16px] flex items-center justify-center cursor-pointer" >
                    Create Account
                </Link>
                <Link to="/login" className="w-full mb-[41px] mt-[10px] h-[46px] bg-[#6C25FF4B] rounded-[6px] flex items-center justify-center cursor-pointer text-[16px] font-medium leading-[17px]">
                    Already Registered? Login
                </Link>
            </div>
        </>
    )
}

export default Home