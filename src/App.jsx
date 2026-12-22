import { BrowserRouter, Route, Routes } from "react-router-dom"

import { AppearanceProvider } from "./context/AppearanceContext";
import { SettingsProvider } from "./context/SettingsContext";
import { SidebarProvider } from "./context/SidebarContext";
import { ChatProvider } from "./context/ChatContext";

import Chat from "./components/Chat"
import SideBar from "./components/SideBar"
import Settings from "./components/settings/page/Settings"
import Panel from "./components/settings/panel/Panel"

const App = () => {

  return (
    <ChatProvider>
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
    </ChatProvider>
  )
}

export default App
