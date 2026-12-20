import { useState, useRef, useEffect } from "react"
import { AnimatePresence, motion } from 'motion/react'

import { useAppearance } from "../../../context/AppearanceContext";
import { useSidebar } from "../../../context/SidebarContext";

import GeneralPanel from "./GeneralPanel"
import AppearancePanel from "./AppearancePanel"
import SyncPanel from "./SyncPanel"
import MorePanel from "./MorePanel"

const Panel = () => {
  
    const [ActiveTab, setActiveTab] = useState("general");
    const [showCloseButton, setShowCloseButton] = useState(true);
    const lastScrollTop = useRef(0);

    const { isPanelOpen, setIsPanelOpen } = useSidebar();
    const { refuseGlass } = useAppearance();
    const surfaceClass = refuseGlass ? "bg-background" : "bg-background/70 backdrop-blur-xs";
    const backgroundClass = refuseGlass ? "bg-background/50" : "bg-background/50 backdrop-blur-xs";

    

    useEffect(() => {
        if (isPanelOpen) {
            setShowCloseButton(true);
            lastScrollTop.current = 0;
        }
    }, [isPanelOpen]);

    const handlePanelScroll = (e) => {
        const currentScrollTop = e.currentTarget.scrollTop;
        const difference = currentScrollTop - lastScrollTop.current;

        if (currentScrollTop <= 0 || difference < -2) {
            setShowCloseButton(true);
        } else if (difference > 2) {
            setShowCloseButton(false);
        }

        lastScrollTop.current = currentScrollTop;
    };

    return (     
        <AnimatePresence> 
            {isPanelOpen && (
                <div className="fixed h-dvh inset-0 z-10 flex justify-center items-center">

                    <motion.div 
                        onClick={() => {setIsPanelOpen(false), setActiveTab("general")}}
                        initial={{opacity: 0}}
                        animate={{opacity: 1}}
                        exit={{opacity: 0}}
                        transition={{duration: 0.25}}
                        className={`${backgroundClass} absolute inset-0 z-5`}
                    />

                    <motion.div
                    className={`${surfaceClass} flex flex-col relative w-[70%] 2xl:w-[50%] h-[80%] inset-0 border border-border rounded-3xl z-10 p-5`}
                    initial={{y: "130%", opacity: 0, }}
                    animate={{y: "0", opacity: 1}}
                    exit={{y: "130%", opacity: 0}}
                    transition={{ duration: 0.8, ease: [0.4, 1, 0.2, 1] }}
                    >
                        <header>
                            <div className="w-full h-10 border border-border rounded-3xl flex items-center justify-center">
                                <button onClick={() => setActiveTab("general")}
                                    className={`cursor-pointer transition-all duration-100 flex items-center justify-center w-full h-full border-r border-border rounded-l-2xl ${ActiveTab === "general" ? "bg-secondary-hover" : ""}`}><p className="text-text">General</p></button>
                                <button onClick={() => setActiveTab("appearance")}
                                    className={`cursor-pointer transition-all duration-100 flex items-center justify-center w-full h-full border-r border-border ${ActiveTab === "appearance" ? "bg-secondary-hover" : ""}`}><p className="text-text">Appearance</p></button>
                                <button onClick={() => setActiveTab("sync")}
                                    className={`cursor-pointer transition-all duration-100 flex items-center justify-center w-full h-full border-r border-border ${ActiveTab === "sync" ? "bg-secondary-hover" : ""}`}><p className="text-text">Sync</p></button>
                                <button onClick={() => setActiveTab("more")}
                                    className={`cursor-pointer transition-all duration-100 flex items-center justify-center w-full h-full rounded-r-2xl ${ActiveTab === "more" ? "bg-secondary-hover" : ""}`}><p className="text-text">More</p></button>
                            </div>
                        </header>

                        <div onScroll={handlePanelScroll} className="flex-1 min-h-0 overflow-y-auto scrollbar-none mask-[linear-gradient(to_bottom,transparent_0px,black_28px,black_calc(100%-28px),transparent_100%)]">
                            
                            {ActiveTab === "general" && (
                                <GeneralPanel></GeneralPanel>
                            )}

                            {ActiveTab === "appearance" && (
                               <AppearancePanel></AppearancePanel> 
                            )}

                            {ActiveTab === "sync" && (
                                <SyncPanel></SyncPanel>
                            )}

                            {ActiveTab === "more" && (
                                <MorePanel></MorePanel>
                            )}

                        </div>

                        <motion.div
                            className="absolute bottom-5 right-5 z-20"
                            initial={false}
                            animate={{
                                scale: showCloseButton ? 1 : 0,
                                y: showCloseButton ? 0 : 10,
                                opacity: showCloseButton ? 1 : 0
                            }}
                            transition={{ duration: 0.5, ease: [0.4, 1, 0.2, 1] }}
                            style={{
                                pointerEvents: showCloseButton ? "auto" : "none"
                            }}
                        >
                            <button
                                onClick={() => {setIsPanelOpen(false), setActiveTab("general")}}
                                className="bg-accent cursor-pointer hover:bg-accent-hover active:bg-accent-hover w-12 h-12 xl:w-14 xl:h-14 rounded-xl flex items-center justify-center transition-all"
                            >
                                <span className="text-text material-symbols-outlined text-[26px]! xl:text-[34px]!">
                                    close
                                </span>
                            </button>
                        </motion.div>
                    </motion.div>
                </div>
            )}                         
        </AnimatePresence>
    )
}

export default Panel