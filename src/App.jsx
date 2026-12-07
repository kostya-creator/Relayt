import { useState } from "react"
import Chat from "./components/Chat"
import SideBar from "./components/SideBar"
import Settings from "./components/settings/Settings"
import Panel from "./components/settings/Panel"
import { BrowserRouter, Route, Routes } from "react-router-dom"

const App = () => {

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Chat setIsSidebarOpen={setIsSidebarOpen} /> } />
          <Route path="/settings" element={<Settings/> } />
        </Routes>
        <Panel isPanelOpen={isPanelOpen} setIsPanelOpen={setIsPanelOpen} />
        <SideBar isOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} setIsPanelOpen={setIsPanelOpen} />

      </BrowserRouter>
  )
}

export default App
