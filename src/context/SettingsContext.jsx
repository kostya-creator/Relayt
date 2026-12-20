import { createContext, useContext } from "react";
import { useState } from "react";

const SettingsContext = createContext(null);

export const SettingsProvider = ({ children }) => {
    const [ShowList, setShowList] = useState("");

    return (
        <SettingsContext.Provider value={{ ShowList, setShowList }}>
            {children}
        </SettingsContext.Provider>
    )
}

export const useSettings = () => useContext(SettingsContext);

