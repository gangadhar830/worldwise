import { useEffect } from "react";
import { useAuth } from "../Contexts/FakeAuthentication";
import { useNavigate } from "react-router-dom";

// eslint-disable-next-line react/prop-types
function ProtectedRoute({children}) {
    const {isAuthenticated}=useAuth();
    const navigate=useNavigate();
    
    useEffect(()=>{
        if(!isAuthenticated) return navigate("/login");
    },[isAuthenticated,navigate])


    return isAuthenticated? children:null;
}

export default ProtectedRoute;
