import { BrowserRouter, Route, Routes } from "react-router-dom"

import { AppearanceProvider } from "./context/AppearanceContext";
import { SettingsProvider } from "./context/SettingsContext";
import { SidebarProvider } from "./context/SidebarContext";
import { ChatProvider } from "./context/ChatContext";

import Chat from "./components/Chat"
import SideBar from "./components/SideBar"
import Panel from "./components/settings/panel/Panel"

import Settings from "./components/settings/page/Settings"
import AIPage from "./components/settings/page/general/AIPage";
import WebPage from "./components/settings/page/general/WebPage";
import MemoryPage from "./components/settings/page/general/MemoryPage";
import PersonalizationPage from "./components/settings/page/general/PersonalizationPage";
import LanguagePage from "./components/settings/page/general/LanguagePage";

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
                <Route path="/settings/ai" element={<AIPage />} />
                <Route path="/settings/web" element={<WebPage />} />
                <Route path="/settings/memory" element={<MemoryPage />} />
                <Route path="/settings/personalization" element={<PersonalizationPage />} />
                <Route path="/settings/language" element={<LanguagePage />} />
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
