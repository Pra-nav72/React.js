import {createContext, useState } from "react";

export const UserContext = createContext(null);

export const UserContextProvider = ({children}) =>{

    const [count, setCount] = useState(1)

    return (
        <UserContext.Provider value={{count, setCount}}>
            {children}
        </UserContext.Provider>
    )
}