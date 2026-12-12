import { useState } from "react";
import { AnimatePresence, motion } from 'motion/react'
import { useAppearance } from "../../../context/AppearanceContext";

const Appearance = () => {

    const [ShowList, setShowList] = useState("");
    const { theme, setTheme, refuseGlass, setRefuseGlass, accentColor, setAccentColor } = useAppearance();

    return (

        <div className="max-w-full py-6 p-4">
            <div className="mb-4">
                <div className="flex justify-center">
                    <p className="text-text text-xl font-light">Theme</p>
                </div>
                <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 pl-2 pr-1">                                         
                    <p className="">Choose your theme</p>                                                        
                    <button onClick={() => setShowList("theme")} className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-20 h-8 relative"><span className="material-symbols-outlined text-[18px]!">keyboard_arrow_down</span>{theme === "dark" ? "Dark" : "Light"}</button>

                    <AnimatePresence> 
                        {ShowList === "theme" && (
                            <motion.div

                            className="absolute z-5 right-10 flex flex-col items-center justify-center"                   
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            transition={{ duration: 0.5, ease: [0.4, 1, 0.2, 1] }}>
                                
                                <button onClick={() => { setShowList(""), setTheme("dark")}} className="cursor-pointer bg-background border border-border w-20 h-10 rounded-t-2xl ">Dark</button>
                                <button onClick={() => { setShowList(""), setTheme("light")}} className="cursor-pointer bg-background border border-border w-20 h-10 rounded-b-2xl ">Light</button>                           
                            </motion.div>
                        )}
                    </AnimatePresence> 

                </div>
            </div>

            <div className="mt-4">
                <div className="flex justify-center">
                    <p className="text-text text-xl font-light">Accent color</p>
                </div>
                <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 px-2">                                         
                    <p className="">Choose your accent color</p>                                                        
                    <input type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} name="myColor" className="h-6 w-6 rounded-full border-none p-0 cursor-pointer [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-none [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-none"/>   
                </div>
            </div>

            <div className="mt-4">
                <div className="flex justify-center">
                    <p className="text-text text-xl font-light">Glass Effect</p>
                </div>
                <div className="text-text flex justify-between items-center border border-border rounded-2xl h-10 pl-2 pr-1">                                         
                    <p className="">Refuse glass effect</p>                                                        
                    <button onClick={() => setShowList("glass")} className="flex justify-center items-center hover:bg-secondary-hover cursor-pointer active:bg-secondary-hover rounded-xl w-14 h-8 relative"><span className="material-symbols-outlined text-[18px]!">keyboard_arrow_down</span>{refuseGlass ? "On" : "Off"}</button>

                    <AnimatePresence> 
                        {ShowList === "glass" && (
                            <motion.div

                            className="absolute z-5 right-10 flex flex-col items-center justify-center"                   
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            transition={{ duration: 0.5, ease: [0.4, 1, 0.2, 1] }}>
                                
                                <button onClick={() => { setShowList(""), setRefuseGlass(true) }} className="cursor-pointer bg-background border border-border w-20 h-10 rounded-t-2xl ">On</button>
                                <button onClick={() => { setShowList(""), setRefuseGlass(false) }} className="cursor-pointer bg-background border border-border w-20 h-10 rounded-b-2xl ">Off</button>                           
                            </motion.div>
                        )}
                    </AnimatePresence> 

                </div>
            </div>


        </div>
    )
}

export default Appearance