import { useNavigate } from "react-router-dom"
import { useAppearance } from "../../../context/AppearanceContext";

import AppearancePage from "./AppearancePage"
import GeneralPage from "./GeneralPage";
import SyncPage from "./SyncPage";
import MorePage from "./MorePage"

const Settings = () => {
    
    const navigate = useNavigate()
    const { refuseGlass } = useAppearance();
    const surfaceClass = refuseGlass ? "bg-background" : "bg-background/70 backdrop-blur-xs";

    return (
        <div>
            <div className="md:hidden">
                <div className="mx-2 mb-4">
                    <header className={`${surfaceClass} w-full h-14 flex fixed z-10 top-0 left-0 border-b border-border items-center justify-start`}>
                        <div className="pl-3">
                            <button onClick={() => navigate('/')} className="bg-accent text-text rounded-full w-9 h-9 flex items-center justify-center active:bg-accent-hover transition-all">
                                <span className="material-symbols-outlined">arrow_back</span>
                            </button>
                        </div>
                    </header>

                    <main>                      
                        <GeneralPage></GeneralPage>
                        <AppearancePage></AppearancePage>
                        <SyncPage></SyncPage>
                        <MorePage></MorePage>                        

                        <div className="text-[16px] mt-10 flex items-center justify-center">
                            <p className="text-text text-center font-normal">Relayt 0.0.10 / MIT License <br /> Made with ❤️ by @kostya_creator</p>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    )
}

export default Settings