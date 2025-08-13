import React, { createContext } from 'react';
import { useState } from 'react';

const AppContext =  createContext();
export const AppProvider = ({children})=>{
    const [bankName,setBankName]=useState("SBI")
    return(
        <AppContext.Provider value={{bankName,setBankName}}>
            {children}
        </AppContext.Provider>
    )
}

export default AppContext;