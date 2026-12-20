import { BrowserRouter, Route, Routes } from "react-router-dom"

import { AppearanceProvider } from "./context/AppearanceContext";
import { SettingsProvider } from "./context/SettingsContext";
import { SidebarProvider } from "./context/SidebarContext";

import Chat from "./components/Chat"
import SideBar from "./components/SideBar"
import Settings from "./components/settings/page/Settings"
import Panel from "./components/settings/panel/Panel"

const App = () => {

  return (
    <SidebarProvider>
      <SettingsProvider>
        <AppearanceProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Chat /> } />
              <Route path="/settings" element={<Settings /> } />
            </Routes>
            <Panel />
            <SideBar />
          </BrowserRouter>
        </AppearanceProvider>
      </SettingsProvider>
    </SidebarProvider>
  )
}

export default App
