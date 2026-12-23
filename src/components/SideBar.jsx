import { AnimatePresence, motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'

import { useAppearance } from "../context/AppearanceContext";
import { useSidebar } from '../context/SidebarContext';
import { useChat } from '../context/ChatContext';

const SideBar = () => {

    const { chats, selectChat, activeChatId, createChat } = useChat();
    const { setIsSidebarOpen, isSidebarOpen, setIsPanelOpen} = useSidebar();
    const { refuseGlass } = useAppearance();
    const navigate = useNavigate()
    const surfaceClass = refuseGlass ? "bg-background" : "bg-background/70 backdrop-blur-xs";
    const backgroundClass = refuseGlass ? "bg-background/50" : "bg-background/50 backdrop-blur-xs";

    const handleSettingsClick = () => {
        setIsSidebarOpen(false)
        if (window.innerWidth < 768) {
            navigate('/settings')
        } else {
            setIsPanelOpen(true)
        }
    }

    return (
        <>
            <AnimatePresence>
                {isSidebarOpen && (
                <aside className="fixed inset-0 h-dvh z-10">
                
                    <motion.div 
                        onClick={() => setIsSidebarOpen(false)} 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className={`${backgroundClass} absolute inset-0 z-0`}
                    />

                    <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className={`${surfaceClass} relative w-64 h-full border-r border-border p-3 flex flex-col z-10 overflow-hidden`}
                    >
                        {/*SideBar logo and top padding (Header)*/}
                        <header className="flex items-center justify-between">
                            <div className="text-[26px] font-semibold text-text">Relayt</div>  
                            <button onClick={() => setIsSidebarOpen(false)} className="flex justify-center items-center hover:bg-secondary-hover active:bg-secondary-hover w-10 h-10 rounded-full transition-all cursor-pointer">
                                <span className="material-symbols-outlined text-text text-[24px]!">close</span>            
                            </button>
                        </header>

                        <div className="flex flex-col flex-1 min-h-0 overflow-y-auto gap-1.5 md:gap-2 mt-2 mb-4 py-4 scrollbar-none mask-[linear-gradient(to_bottom,transparent,black_12px,black_calc(100%-20px),transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_20px,black_calc(100%-12px),transparent)]">
                            {chats.map((chat) => (
                                    <button
                                        key={chat.id}
                                        onClick={() => { selectChat(chat.id); setIsSidebarOpen(false); }}
                                        className={`w-full px-4 py-2 shrink-0 rounded-full text-center truncate border border-border transition-all cursor-pointer ${
                                            chat.id === activeChatId ? "bg-secondary-hover text-text" : "text-text hover:bg-secondary-hover"
                                        }`}
                                    >
                                        {chat.title}
                                    </button>
                            ))}
                        </div>

                        <div className="flex justify-between items-center z-15 mt-auto">
                            <button onClick={() => {createChat(); setIsSidebarOpen(false)}} className="bg-accent hover:bg-accent-hover active:bg-accent-hover w-12 h-12 rounded-full flex items-center justify-center transition-all cursor-pointer">
                                <span className="material-symbols-outlined text-text">chat_add_on</span>
                            </button>
                            <button onClick={handleSettingsClick} className="cursor-pointer active:bg-secondary-hover hover:bg-secondary-hover w-12 h-12 rounded-full flex items-center justify-center transition-all">
                                <span className="material-symbols-outlined text-text">settings</span>
                            </button>
                        </div>
                    </motion.div>
                </aside>
                )}
            </AnimatePresence>

        </>
    )
}  

export default SideBar