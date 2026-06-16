import { Outlet } from "react-router-dom"

function App() {

  return (
    <>
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-[375px] h-[812px] bg-[#F7F8F9]">
          <Outlet />
        </div>
      </div>
    </>
  )
}

export default App
