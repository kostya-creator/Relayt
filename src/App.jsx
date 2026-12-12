import { useState, useEffect } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { AppearanceProvider } from "./context/AppearaceContext";

import Chat from "./components/Chat"
import SideBar from "./components/SideBar"
import Settings from "./components/settings/Settings"
import Panel from "./components/settings/panel/Panel"


import { useRefuseGlass } from "./hooks/useRefuseGlass"
import { useTheme } from "./hooks/useTheme"

const App = () => {

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);


  return (
    <AppearanceProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Chat setIsSidebarOpen={setIsSidebarOpen} /> } />
          <Route path="/settings" element={<Settings /> } />
        </Routes>
        <Panel isPanelOpen={isPanelOpen} setIsPanelOpen={setIsPanelOpen} />
        <SideBar isOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} isPanelOpen={isPanelOpen} setIsPanelOpen={setIsPanelOpen} />
      </BrowserRouter>
    </AppearanceProvider>
  )
}

export default App
