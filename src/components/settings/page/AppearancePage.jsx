import { useAppearance } from "../../../context/AppearanceContext";
import { useSettings } from '../../../context/SettingsContext';
import { AnimatePresence, motion } from 'motion/react';

const ApperancePage = () => {

    const { ShowList, setShowList } = useSettings();
    const { theme, setTheme, refuseGlass, setRefuseGlass, accentColor, setAccentColor } = useAppearance();

    return (
        <div className="mt-3">
            <div className="mt-6">
                <p className="text-[16px] text-text flex items-end justify-center font-normal">Appearance</p>
            </div>

            <div className="flex flex-col p-1">
                <div className="text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-t-[20px] h-14 flex items-center justify-between relative">
                    <div className="flex items-center gap-3 px-2">
                        <span className="text-text material-symbols-outlined text-[24px]!">light_mode</span>
                        <p className="text-text">Theme</p>
                    </div>
                    <button onClick={() => setShowList("theme")} className="flex items-center gap-1 px-2">
                        <div className="text-text text-[16px]">{theme === "dark" ? "Dark" : "Light"}</div>
                        <span className="material-symbols-outlined text-[20px]! text-text">keyboard_arrow_down</span>
                    </button>

                    <AnimatePresence> 
                        {ShowList === "theme" && (
                            <motion.div

                            className="absolute z-5 right-2 flex flex-col items-center justify-center"                   
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            transition={{ duration: 0.5, ease: [0.4, 1, 0.2, 1] }}>                               
                                <button onClick={() => { setShowList(""), setTheme("dark")}} className="cursor-pointer bg-background border-x border-t border-border w-20 h-10 rounded-t-2xl text-text">Dark</button>
                                <button onClick={() => { setShowList(""), setTheme("light")}} className="cursor-pointer bg-background border border-border w-20 h-10 rounded-b-2xl text-text">Light</button>                           
                            </motion.div>
                        )}
                    </AnimatePresence> 

                </div>

                <div className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border h-14 flex items-center justify-between relative">
                    <div className="flex items-center gap-3 px-2">
                        <span className="text-text material-symbols-outlined text-[24px]!">blur_off</span>
                        <p className="text-text">Refuse Glass</p>
                    </div>
                    
                    <button onClick={() => setShowList("glass")} className="flex items-center justify-center gap-1 px-2">
                        <div className="text-text text-[16px]">{refuseGlass ? "On" : "Off"}</div>
                        <span className="material-symbols-outlined text-[20px]! text-text">keyboard_arrow_down</span>
                    </button>
                    
                    <AnimatePresence> 
                        {ShowList === "glass" && (
                            <motion.div

                            className="absolute z-5 right-2 flex flex-col items-center justify-center"                   
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            transition={{ duration: 0.5, ease: [0.4, 1, 0.2, 1] }}>
                                
                                <button onClick={() => { setShowList(""), setRefuseGlass(true) }} className="cursor-pointer bg-background border border-border w-20 h-10 rounded-t-2xl text-text">On</button>
                                <button onClick={() => { setShowList(""), setRefuseGlass(false) }} className="cursor-pointer bg-background border-x border-b border-border w-20 h-10 rounded-b-2xl text-text">Off</button>                           
                            </motion.div>
                        )}
                    </AnimatePresence> 
                </div>

                <div className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border rounded-b-[20px] h-14 flex items-center justify-between">
                    <div className="flex items-center gap-3 px-2">
                        <span className="text-text material-symbols-outlined text-[24px]!">palette</span>
                        <p className="text-text">Accent Color</p>
                    </div>
                    <div className="flex items-center gap-2 px-2">
                        <input type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} name="myColor" className="h-6 w-6 rounded-full border-none p-0 cursor-pointer [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-none [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-none"/> 
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ApperancePage