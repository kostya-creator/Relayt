import { useNavigate } from "react-router-dom"
import GithubIcon  from "../../assets/github-icon.png"
import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from 'motion/react'

const Settings = () => {
    
    const navigate = useNavigate()
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [ActiveTab, setActiveTab] = useState();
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
        <div>
            {/* Mobile */}
            <div className="md:hidden">
                <div className="mx-4 mb-4">
                    <header className="w-full h-14 flex fixed z-10 top-0 left-0 border-b border-border items-center justify-start bg-background/70 backdrop-blur-xs">
                        <div className="pl-3">
                            <button onClick={() => navigate('/')} className="bg-accent rounded-full w-9 h-9 flex items-center justify-center active:bg-accent-hover transition-all">
                                <span className="material-symbols-outlined">arrow_back</span>
                            </button>
                        </div>
                    </header>

                    <main>
                        <div className="mt-18">
                            <div  className="mb-1 mt-6">            
                                <p className="text-[16px] text-text flex items-end justify-center font-normal">General</p>
                            </div>

                            <div className="flex flex-col gap-1 border border-border rounded-[25px] p-1">
                                <button className=" text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-t-[20px] rounded-b-md h-12 flex items-center justify-center active:bg-secondary transition-all "><span className="material-symbols-outlined text-[24px]!">api</span>Api & Speed Dial</button>
                                <button className=" text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-md h-12 flex items-center justify-center active:bg-secondary transition-all "><span className="material-symbols-outlined text-[24px]!">for_you</span>Personalization</button>
                                <button className=" text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-md h-12 flex items-center justify-center active:bg-secondary transition-all "><span className="material-symbols-outlined text-[24px]!">browse</span>Web Search</button>
                                <button className=" text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-md h-12 flex items-center justify-center active:bg-secondary transition-all "><span className="material-symbols-outlined text-[24px]!">language</span>Language</button>
                                <button className=" text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-b-[20px] rounded-t-md h-12 flex items-center justify-center active:bg-secondary transition-all "><span className="material-symbols-outlined text-[24px]!">book_ribbon</span>Memory</button>
                            </div>
                        </div>

                        <div className="mt-3">
                            <div  className="mb-1 mt-6">            
                                <p className="text-[16px] text-text flex items-end justify-center font-normal">Appearance</p>
                            </div>

                            <div className="flex flex-col gap-1 border border-border rounded-[25px] p-1">
                                <button className=" text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-t-[20px] rounded-b-md h-12 flex items-center justify-center active:bg-secondary transition-all "><span className="material-symbols-outlined text-[24px]!">light_mode</span>Theme & Customization</button>
                                <button className=" text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-b-[20px] rounded-t-md h-12 flex items-center justify-center active:bg-secondary transition-all "><span className="material-symbols-outlined text-[24px]!">palette</span>Accent Color</button>
                            </div>
                        </div>

                        <div className="mt-3">
                            <div  className="mb-1 mt-6">            
                                <p className="text-[16px] text-text flex items-end justify-center font-normal">Sync</p>
                            </div>

                            <div className="flex flex-col gap-1 border border-border rounded-[25px] p-1">
                                <button className=" text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-t-[20px] rounded-b-md h-12 flex items-center justify-center active:bg-secondary transition-all "><span className="material-symbols-outlined text-[24px]!">database_upload</span>Your Own Server</button>
                                <button className=" text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-b-[20px] rounded-t-md h-12 flex items-center justify-center active:bg-secondary transition-all "><span className="material-symbols-outlined text-[24px]!">cloud_sync</span>Webdav</button>
                            </div>
                        </div>

                        <div className="mt-3">
                            <div className="mb-1 mt-6">            
                                <p className="text-[16px] text-text flex items-end justify-center font-normal">More</p>
                            </div>

                            <div className="flex flex-col gap-1 border border-border rounded-[25px] p-1">
                                <button className=" text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-t-[20px] rounded-b-md h-12 items-center justify-center active:bg-secondary transition-all hidden"><span className="material-symbols-outlined text-[24px]!">update</span>Check For Updates</button>
                                <a href="https://github.com/kostya-creator/Relayt/issues" className="text-text text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-t-[20px] rounded-b-md h-12 flex items-center justify-center active:bg-secondary transition-all "><span className="material-symbols-outlined text-[24px]!">bug_report</span>Report a Bug</a>
                                <a href="https://donatty.com/Relayt" className="text-text text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-md h-12 flex items-center justify-center active:bg-secondary transition-all "><span className="material-symbols-outlined text-[24px]!">volunteer_activism</span>Donate</a>
                                <a href='https://github.com/kostya-creator/Relayt' className="text-text text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-b-[20px] rounded-t-md h-12 flex items-center justify-center active:bg-secondary transition-all"><img src= {GithubIcon} className="h-7 w-7" />Github</a>
                            </div>
                        </div>

                        <div className="text-[16px] mt-10 flex items-center justify-center">
                            <p className="text-text text-center font-normal">Relayt 0.0.61 / MIT License <br/> Made with ❤️ by @kostya_creator</p>
                        </div>
                    </main>
                </div>
            </div>

            {/* Desktop and Tablet */}
            <div className="hidden md:block">
                <div className="flex flex-col h-dvh">
                    <div className="flex justify-end">
                    <div className="m-4">
                        <button
                        onClick={() => navigate('/')}
                        className="bg-accent cursor-pointer hover:bg-accent-hover active:bg-accent-hover w-11 h-11 rounded-xl flex items-center justify-center transition-all"
                        >
                        <span className="material-symbols-outlined text-3xl!">arrow_back</span>
                        </button>
                    </div>
                    </div>

                    <div className="flex-1 flex justify-center items-center">
                    <div className="grid grid-cols-2 gap-5 xl:gap-8 w-fit">
                        <button onClick={() => {setIsPanelOpen(true); setActiveTab("general")}} className="group relative bg-background h-60 w-80 xl:h-80 xl:w-160 rounded-3xl border border-border cursor-pointer transition-all duration-300 hover:bg-secondary-hover hover:scale-105 active:bg-secondary-hover active:scale-105">
                            <div className="flex absolute w-full justify-end pt-4 pr-4 xl:p-6">
                                <span className="material-symbols-outlined text-text text-5xl! xl:text-6xl! transition-all group-hover:[font-variation-settings:'FILL'_1]! group-active:[font-variation-settings:'FILL'_1]!">
                                build
                                </span>
                            </div>

                            <div className="flex h-full flex-col justify-end items-start pb-6 xl:pb-8">
                                <div className="pl-4 xl:pl-6 h-16 xl:h-26">
                                <h2 className="text-text font-bold text-[50px] xl:text-[80px] leading-tight">
                                    General
                                </h2>
                                </div>

                                <div className="pl-5 xl:pl-8">
                                <p className="text-text font-normal text-[18px] xl:text-[20px]">
                                    Api, Speed Dial, language, Personalization and etc
                                </p>
                                </div>
                            </div>
                        </button>

                        <button onClick={() => {setIsPanelOpen(true); setActiveTab("sync")}} className="group relative bg-background h-60 w-80 xl:h-80 xl:w-160 rounded-3xl border border-border cursor-pointer transition-all duration-300 hover:bg-secondary-hover hover:scale-105 active:bg-secondary-hover active:scale-105">
                            <div className="flex absolute w-full justify-end pt-4 pr-4 xl:p-6">
                                <span className="material-symbols-outlined text-text text-5xl! xl:text-6xl! transition-all group-hover:[font-variation-settings:'FILL'_1]! group-active:[font-variation-settings:'FILL'_1]!">
                                backup
                                </span>
                            </div>

                            <div className="flex h-full flex-col justify-end items-start pb-6 xl:pb-8">
                                <div className="pl-4 xl:pl-6 h-16 xl:h-26">
                                <h2 className="text-text font-bold text-[50px] xl:text-[80px] leading-tight">
                                    Sync
                                </h2>
                                </div>

                                <div className="pl-5 xl:pl-8">
                                <p className="text-text font-normal text-[18px] xl:text-[20px]">
                                    WebDAV and Your Own Server
                                </p>
                                </div>
                            </div>
                        </button>

                        <button onClick={() => {setIsPanelOpen(true); setActiveTab("appearance")}} className="group relative bg-background h-60 w-80 xl:h-80 xl:w-160 rounded-3xl border border-border cursor-pointer transition-all duration-300 hover:bg-secondary-hover hover:scale-105 active:bg-secondary-hover active:scale-105">
                            <div className="flex absolute w-full justify-end pt-4 pr-4 xl:p-6">
                                <span className="material-symbols-outlined text-text text-5xl! xl:text-6xl! transition-all group-hover:[font-variation-settings:'FILL'_1]! group-active:[font-variation-settings:'FILL'_1]!">
                                routine
                                </span>
                            </div>

                            <div className="flex h-full flex-col justify-end items-start pb-6 xl:pb-8">
                                <div className="pl-4 xl:pl-6 h-16 xl:h-26">
                                <h2 className="text-text font-bold text-[50px] xl:text-[80px] leading-tight">
                                    Appearance
                                </h2>
                                </div>

                                <div className="pl-5 xl:pl-8">
                                <p className="text-text font-normal text-[18px] xl:text-[20px]">
                                    Theme, Accent Color and etc
                                </p>
                                </div>
                            </div>
                        </button>

                        <button onClick={() => {setIsPanelOpen(true); setActiveTab("more")}} className="group relative bg-background h-60 w-80 xl:h-80 xl:w-160 rounded-3xl border border-border cursor-pointer transition-all duration-300 hover:bg-secondary-hover hover:scale-105 active:bg-secondary-hover active:scale-105">
                            <div className="flex absolute w-full justify-end pt-4 pr-4 xl:p-6">
                                <span className="material-symbols-outlined text-text text-5xl! xl:text-6xl! transition-all group-hover:[font-variation-settings:'FILL'_1]! group-active:[font-variation-settings:'FILL'_1]!">
                                more
                                </span>
                            </div>

                            <div className="flex h-full flex-col justify-end items-start pb-6 xl:pb-8">
                                <div className="pl-4 xl:pl-6 h-16 xl:h-26">
                                <h2 className="text-text font-bold text-[50px] xl:text-[80px] leading-tight">
                                    More
                                </h2>
                                </div>

                                <div className="pl-5 xl:pl-8">
                                <p className="text-text font-normal text-[18px] xl:text-[20px]">
                                    Report a Bug, Donate and GitHub
                                </p>
                                </div>
                            </div>
                        </button>
                    </div>
                    </div>

                    <div className="text-[16px] flex items-end mb-3 justify-center">
                        <p className="text-text text-center font-normal">
                            Relayt 0.0.61 / MIT License / Made with ❤️ by @kostya_creator
                        </p>
                    </div>
                </div>
            </div>

          <AnimatePresence> 
                {isPanelOpen && (
                    <div className="fixed h-dvh inset-0 z-10 flex justify-center items-center">

                        <motion.div 
                            onClick={() => setIsPanelOpen(false)}
                            initial={{opacity: 0}}
                            animate={{opacity: 1}}
                            exit={{opacity: 0}}
                            transition={{duration: 0.25}}
                            className="absolute inset-0 bg-background/50 backdrop-blur-xs z-5"       
                        />

                        <motion.div
                        className="flex flex-col relative w-[50%] h-[80%] inset-0 bg-background/90 backdrop-blur-xs border border-border rounded-3xl z-10 p-5"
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

                            <div onScroll={handlePanelScroll} className="flex-1 min-h-0 overflow-y-auto scrollbar-none">
                                {ActiveTab === "general" && (
                                    <div className="max-w-full max-h-full">
                                        <div className="py-2">
                                            <div className="h-full p-4">
                                                <div>
                                                    <div className="mb-4">
                                                        <div className="flex justify-center">
                                                            <p className="text-text text-xl font-light">Provider</p>
                                                        </div>
                                                        <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 px-3">                                       
                                                            <div className="">
                                                                <p className="">Choose your api provider</p>
                                                            </div>                                              
                                                            <button className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-full w-20 h-8"><span className="material-symbols-outlined text-[18px]!">keyboard_arrow_down</span>Select</button>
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
                                                    <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 px-3">                                       
                                                        <div className="">
                                                            <p className="">Choose language what you like more</p>
                                                        </div>                                              
                                                        <button className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-full w-20 h-8"><span className="material-symbols-outlined text-[18px]!">keyboard_arrow_down</span>English</button>
                                                    </div>
                                                </div>
                                            </div>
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
                                    onClick={() => setIsPanelOpen(false)}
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
        </div>
    )
}

export default Settings