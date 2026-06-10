
import { RiCloudFill, RiMoonFill, RiSearchLine } from "@remixicon/react";
import { Link } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from 'react';
import { ToastContainer, toast } from "react-toastify";
const Navbar = (props) => {
    const vh = props.fort
    const no = props.no
    const abo = props.abo
    const cont = props.cont
    const homi = props.homi
    
  return (
    <>
      <div className="flex items-center justify-evenly m-2.5 border h-20">
        <RiCloudFill size={32} />

        <h3 className="font-bold text-2xl">Weather Now</h3>

        <Link to="/" className={homi ? "text-blue-500" : ""}>
          Home
        </Link>
        <Link className={vh ? "text-blue-500" : "" } to="/forecast">Forecast</Link>

        <Link to="/about" className={abo ? "text-blue-500" : "border-none" }>About</Link>

        <Link to="/contact" className={cont ? "text-blue-500" : "border-none" }>Contact Us</Link>

        <div className="flex items-center gap-2">
          <input
            className="border px-2 py-1"
            placeholder="Search City"
            onChange={()=>{
              toast.error("No result found!")
            }}
          />
          <RiSearchLine />
          <button onClick={()=>{
            toast.dark("dark mode on!")
            document.body.style.backgroundColor = "black";
            document.body.style.color = "white";
          }} onMouseEnter={()=>{
               toast.success("welcome to default mode!",{position:"top-left"},)
               document.body.style.backgroundColor = "";
               document.body.style.color = "";
          }}><RiMoonFill /> </button>
        </div>
      </div>

    </>
  );
};

export default Navbar;

