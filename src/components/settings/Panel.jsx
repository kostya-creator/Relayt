import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from 'motion/react'

const Panel = ({isPanelOpen, setIsPanelOpen}) => {

    
    const [ActiveTab, setActiveTab] = useState("general");
    const [showCloseButton, setShowCloseButton] = useState(true);
    const lastScrollTop = useRef(0);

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
                        className="absolute inset-0 bg-background/50 backdrop-blur-xs z-5"       
                    />

                    <motion.div
                    className="flex flex-col relative w-[70%] 2xl:w-[50%] h-[80%] inset-0 bg-background/90 backdrop-blur-xs border border-border rounded-3xl z-10 p-5"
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
                                <div className="max-w-full p-4 py-6">
                                    
                                    <div className="mb-4">
                                        <div className="flex justify-center">
                                            <p className="text-text text-xl font-light">Provider</p>
                                        </div>
                                        <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 pl-2 pr-1">                                         
                                            <p className="">Choose your api provider</p>                                                        
                                            <button className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-20 h-8"><span className="material-symbols-outlined text-[18px]!">keyboard_arrow_down</span>Select</button>
                                        </div>
                                    </div>
                                    <div className="max-h-full max-w-full items-center flex-1 justify-start">
                                        <div className="flex justify-center items-center">
                                            <p className="text-text text-xl font-light">Api</p>
                                        </div>
                                        <div className="border border-border rounded-2xl w-full px-3 h-20">
                                            <input type="text" className="h-10 w-full" placeholder="Past your api here..."/>
                                        </div>
                                    </div>

                                    <div className="mt-4 max-h-full max-w-full items-center flex-1 justify-start">
                                        <div className="flex justify-center items-center">
                                            <p className="text-text text-xl font-light">Model</p>
                                        </div>
                                        <div className="border border-border rounded-2xl w-full px-3 h-20">
                                            <input type="text" className="h-10 w-full" placeholder="Past link to your model..."/>
                                        </div>
                                    </div>
                                

                                    <div className="mt-4">
                                        <div className="flex justify-center">
                                            <p className="text-text text-xl font-light">Speed Dial</p>
                                        </div>

                                        <div className="border border-border rounded-2xl p-2 px-3">
                                            <div className="grid grid-cols-4 text-text gap-2">
                                                <div className="col-span-4 grid grid-cols-4 gap-3 pb-2 border-b border-border">
                                                    <div className="flex justify-center items-center">
                                                        <p className="">Model name</p>
                                                    </div>
                                                    <div className="flex justify-center items-center">
                                                        <p className="">Link to model</p>
                                                    </div>
                                                    <div className="flex justify-center items-center">
                                                        <p className="">Cost in / out</p>
                                                    </div>
                                                    <div className="flex justify-center items-center">
                                                        <p className="">Tools</p>
                                                    </div>
                                                </div>

                                                <div className="flex justify-center items-center text-center">
                                                    <p className="">Gemeni 3.8 flash</p>
                                                </div>
                                                <div className="flex justify-center items-center">
                                                    <p className="">google/gemini-3.8-flash</p>
                                                </div>
                                                <div className="flex justify-center items-center">
                                                    <p className="">$0.75 / $3.75</p>
                                                </div>
                                                <div className="flex items-center justify-center">                                                 
                                                    <button className="flex items-center justify-center cursor-pointer hover:bg-secondary-hover rounded-md w-9 h-9"><span className="material-symbols-outlined text-2xl!">edit_document</span></button>
                                                    <button className="flex items-center justify-center cursor-pointer hover:bg-secondary-hover rounded-md w-9 h-9"><span className="material-symbols-outlined text-2xl!">visibility</span></button>  
                                                    <button className="flex items-center justify-center cursor-pointer hover:bg-secondary-hover rounded-md w-9 h-9"><span className="material-symbols-outlined text-2xl!">delete</span></button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <div className="max-h-full max-w-full items-center flex-1 justify-start">
                                            <div className="flex justify-center items-center">
                                                <p className="text-text text-xl font-light">Custom Instruction</p>
                                            </div>
                                            <div className="border border-border rounded-2xl w-full px-3 h-20">
                                                <input type="text" className="h-10 w-full" placeholder="Give instruction for your ai assistant..."/>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <div className="flex justify-center">
                                            <p className="text-text text-xl font-light">Language</p>
                                        </div>
                                        <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 pl-2 pr-1">                                                                                       
                                            <p className="">Choose language what you like more</p>                          
                                            <button className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-20 h-8"><span className="material-symbols-outlined text-[18px]!">keyboard_arrow_down</span>English</button>
                                        </div>
                                    </div>

                                                                       
                                </div>
                            )}

                            {ActiveTab === "appearance" && (
                                <div className="max-w-full py-6 p-4">
                                    <div className="mb-4">
                                        <div className="flex justify-center">
                                            <p className="text-text text-xl font-light">Theme</p>
                                        </div>
                                        <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 pl-2 pr-1">                                         
                                            <p className="">Choose your theme</p>                                                        
                                            <button className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-20 h-8"><span className="material-symbols-outlined text-[18px]!">keyboard_arrow_down</span>System</button>
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <div className="flex justify-center">
                                            <p className="text-text text-xl font-light">Accent color</p>
                                        </div>
                                        <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 px-2">                                         
                                            <p className="">Choose your accent color</p>                                                        
                                            <input type="color" name="myColor" className="h-6 w-6 rounded-full border-none p-0 cursor-pointer [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-none [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-none"/>   
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <div className="flex justify-center">
                                            <p className="text-text text-xl font-light">Glass Effect</p>
                                        </div>
                                        <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 pl-2 pr-1">                                         
                                            <p className="">Refuse glass effect</p>                                                        
                                            <button className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-14 h-8"><span className="material-symbols-outlined text-[18px]!">keyboard_arrow_down</span>On</button> 
                                        </div>
                                    </div>
                                </div>
                            )}

                            {ActiveTab === "sync" && (
                                <div className="max-w-full py-6 p-4 flex justify-center">
                                    <p className="text-text font-light text-2xl">Coming Soon</p>
                                </div>
                            )}

                            {ActiveTab === "more" && (
                                <div className="max-w-full py-6 p-4 h-full relative">

                                    <div className="mb-4">
                                        <div className="flex justify-center">
                                            <p className="text-text text-xl font-light">Report a Bug</p>
                                        </div>
                                        <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 pl-2 pr-1">                                         
                                            <p>Check Github issues</p>                                                        
                                            <a href="https://github.com/kostya-creator/Relayt/issues" className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-14 h-8">Open</a> 
                                        </div>
                                    </div>                                        

                                    <div className="mt-4">
                                        <div className="flex justify-center">
                                            <p className="text-text text-xl font-light">Donate</p>
                                        </div>
                                        <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 pl-2 pr-1">                                         
                                            <p>Help with project development</p>                                                        
                                            <a href="https://donatty.com/Relayt" className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-14 h-8">Open</a> 
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <div className="flex justify-center">
                                            <p className="text-text text-xl font-light">Github</p>
                                        </div>
                                        <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 pl-2 pr-1">                                         
                                            <p>Check Github page</p>                                                        
                                            <a href="https://github.com/kostya-creator/Relayt/" className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-14 h-8">Open</a> 
                                        </div>
                                    </div>

                                    <div className="flex justify-center absolute bottom-4 left-4 right-4 mb-1">
                                        <p className="text-text">Relayt 0.0.7 / MIT License / Made with ❤️ by @kostya_creator</p>
                                    </div>
                                </div> 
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
                                <span className="material-symbols-outlined text-[26px]! xl:text-[34px]!">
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