import { useState, useEffect } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { AppearanceProvider } from "./context/AppearanceContext";

import Chat from "./components/Chat"
import SideBar from "./components/SideBar"
import Settings from "./components/settings/page/Settings"
import Panel from "./components/settings/panel/Panel"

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
