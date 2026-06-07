import {auth} from './firbase';
import { useState,useEffect } from 'react';
import {onAuthStateChanged } from "firebase/auth";
import {useNavigate,NavLink} from "react-router-dom";
 
const RequiredLogin = ({children}) => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(()=>{
        const unSubscribe = onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser)
        })
        return ()=>unSubscribe();
    })
    if(!user){
        return <div className="flex flex-col items-center justify-center gap-4 mt-20 py-10">
             <h1 className="text-center text-4xl mt-20 font-semibold">You must be logged in to view this page!</h1>
             <NavLink to="/login" className="bg-[#6366f1] text-on-primary hover:bg-transparent hover:text-primary py-2 px-4
              rounded-md transition-colors duration-300 font-medium shadow-md border border-primary">
                Login
             </NavLink>
        </div>
    }
    if(user===undefined){
        return <div className="flex flex-col items-center justify-center gap-4 mt-20">
             <h1 className="text-center text-2xl mt-20">Loading...</h1>
        </div>
    }
  return user?children:navigate("/login");
}

export default RequiredLogin