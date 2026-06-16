import profileImg from "../assets/image/photo.png"
import camera from "../assets/image/camera.svg"

function Profile() {
  return (
    <div className="h-full bg-[#F7F8F9] flex flex-col">
      <div className="h-[68px] bg-white flex items-center">
        <h1 className="ml-[15px] mt-[27px] mb-[19px] text-[18px]">Account Settings</h1>
      </div>

      <div className="pl-5 pr-4.5 mt-[30px]">
        <div className="flex gap-4">
          <div className="relative">
            <img
              src={profileImg}
              alt="profile"
              className="w-[76px] h-[76px] rounded-full object-cover"
            />

            <div className="absolute bottom-1 right-[-4px] w-[22px] h-[22px] bg-[#6C25FF] rounded-full flex items-center justify-center">
              <img src={camera} alt="camerasymbol" />
            </div>
          </div>

          <div>
            <h2 className="font-medium text-[15px] text-[#1D2226]">
              Marry Doe
            </h2>

            <p className="text-[14px] text-[#1D2226] mt-[6px]">
              Marry@Gmail.Com
            </p>
          </div>
        </div>

        <p className="mt-[30px] text-[14px] leading-[22px] text-[#1D2226]">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
          Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>


      <div
        className="mt-5 h-[1px] w-full"
        style={{
          backgroundImage: "repeating-linear-gradient(to right, #CBCBCB 0 4px, transparent 4px 8px)"
        }}
      ></div>
      <div className="flex-1"></div>

      <div
        className="mb-9 h-[1px] w-full"
        style={{
          backgroundImage: "repeating-linear-gradient(to right, #CBCBCB 0 4px, transparent 4px 8px)"
        }}
      ></div>
    </div>
  );
}

export default Profile;