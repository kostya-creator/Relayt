import { createContext, useContext } from "react";
import { useState } from "react";

const SidebarContext = createContext();

export const SidebarProvider = ({ children }) => {

    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <SidebarContext.Provider value={{ isPanelOpen, setIsPanelOpen, isSidebarOpen, setIsSidebarOpen }}>
            { children }
        </SidebarContext.Provider>
    )
}

export const useSidebar = () => useContext(SidebarContext);