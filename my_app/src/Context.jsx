import React,{ createContext, useContext} from "react";

const MessageContext = createContext();

function Context(){
    return(
    <MessageContext.Provider value="Welcome to my App! 🎉">
    <Child />
    </MessageContext.Provider>
  );
}

function Child() {
    const msg = useContext(MessageContext);
    return <h1>{msg}</h1>;
}
export default Context;