import React,{createContext, useContext, useContext} from "react";

const Appcontext = createContext();

function Provider() {
    const data = {
        message: "Welcome to my App 🎉",
        user: "Abhiaksh",
        isLoggedIn: true
    };

    return(
        <Appcontext.Provider value={data}>
            <Child/>
        </Appcontext.Provider>
    );
}

function Child() {
 const { message, user, isLoggedIn } = useContext(Appcontext);

 return(
    <>
    <h1>{message}</h1>
    <p>User: {user}</p>
    <p>Status: {isLoggedIn ? "Logged In" : "Logged Out"}</p>
    </>
 );
}
export default Provider;