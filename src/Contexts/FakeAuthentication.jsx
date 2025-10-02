/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
/* eslint-disable react-hooks/rules-of-hooks */
import { createContext, useContext, useReducer } from "react";

const storedUser=JSON.parse(localStorage.getItem("user"));
const FakeAuthentication = createContext();
const initialState={
    user:storedUser || null,
    isAuthenticated:!!storedUser
}

const FAKE_USER = {
  name: "Jack",
  email: "jack@example.com",
  password: "qwerty",
  avatar: "https://i.pravatar.cc/100?u=zz",
};


function reducer(state,action){
    switch(action.type){
        case "login":
            return{
                ...state,
                user:action.payload,
                isAuthenticated:true
            }
        case "logout":
            return{
                ...state,
                user:null,
                isAuthenticated:false
            }
        default:
            return state;
    }
}
function FakeAuthProvider ({children}){
    const [{user,isAuthenticated},dispatch]=useReducer(reducer,initialState);
    function login({email,password}){
        if(email===FAKE_USER.email && password===FAKE_USER.password){
            localStorage.setItem("user",JSON.stringify(FAKE_USER))
            dispatch({type:"login",payload:FAKE_USER})
        }else{
            dispatch({type:"logout"})
        }
    }
    function logout(){dispatch({type:"logout"})}

    return <FakeAuthentication.Provider value={{user,isAuthenticated,login,logout}}>
        {children}
    </FakeAuthentication.Provider>
}
function useAuth(){
    const context=useContext(FakeAuthentication);
    if(!context){
        throw new Error("useAuth must be used inside a FakeAuthProvider");
    }
    return context;
}
export {FakeAuthProvider,useAuth}