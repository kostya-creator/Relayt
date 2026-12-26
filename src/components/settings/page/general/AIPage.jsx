import { AnimatePresence, motion } from "motion/react"

import SettingsHeader from "../SettingsHeader"
import { useSettings } from "../../../../context/SettingsContext"

const AIPage = () => {

    const { setShowList, ShowList } = useSettings()

    return (
        <div className="">
            <SettingsHeader></SettingsHeader>

            <div className="mt-21">

                <div className="mt-6">
                    <p className="text-[16px] text-text flex items-end justify-center font-normal">Speed Dial</p>
                </div>

                <div className="flex flex-col p-1 px-3">
                    <div className="text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-[20px] h-14 flex items-center justify-between relative active:bg-secondary-hover transition-all">
                        <div className="flex items-center gap-3 px-2">
                            <span className="text-text material-symbols-outlined text-[26px]!">smart_toy</span>
                            <p className="text-text">Gemini 3.8 flash</p>
                        </div>

                        <button className="flex items-center px-2 justify-center">
                            <span className="material-symbols-outlined text-[16px]! text-text">remove</span>
                        </button>
                    </div>
                </div>

                <div className="mt-6">
                    <p className="text-[16px] text-text flex items-end justify-center font-normal">AI</p>
                </div>

                <div className="flex flex-col p-1 px-3">
                    <div className="text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-t-[20px] h-14 flex items-center justify-between relative">
                        <div className="flex items-center gap-3 px-2">
                            <span className="text-text material-symbols-outlined text-[26px]!">assistant_navigation</span>
                            <p className="text-text">Provider</p>
                        </div>

                        <button onClick={() => setShowList("ai-provider")} className="flex items-center gap-1 px-2">
                            <div className="text-text text-[16px]">Select</div>
                            <span className="material-symbols-outlined text-[20px]! text-text">keyboard_arrow_down</span>
                        </button>

                        <AnimatePresence> 
                            {ShowList === "ai-provider" && (
                                <motion.div

                                className="absolute z-5 right-2 flex flex-col items-center justify-center"                   
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0 }}
                                transition={{ duration: 0.5, ease: [0.4, 1, 0.2, 1] }}>                               
                                    <button onClick={() => setShowList("")} className="cursor-pointer bg-background border-x border-t border-border w-28 h-10 rounded-t-2xl text-text">Openrouter</button>
                                    <button onClick={() => setShowList("")} className="cursor-pointer bg-background border border-border w-28 h-10 rounded-b-2xl text-text">Groq</button>                           
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border h-14 flex items-center justify-between">
                        <div className="flex items-center gap-3 px-2 text-text">
                            <input placeholder="paste your api here..." className="h-full w-full"/>
                        </div>
                    </div>

                    <div className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b rounded-b-[20px] border-border h-14 flex items-center justify-between">
                        <div className="flex items-center gap-3 px-2 text-text">
                            <input placeholder="paste link to your model..." className="h-full w-full"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AIPage