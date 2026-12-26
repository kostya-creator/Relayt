import SettingsHeader from "./SettingsHeader";
import AppearancePage from "./AppearancePage"
import GeneralPage from "./general/GeneralPage";
import SyncPage from "./SyncPage";
import MorePage from "./MorePage"

const Settings = () => {

    return (
        <div className="md:hidden h-dvh relative overflow-hidden">

            <SettingsHeader></SettingsHeader>

            <main className="h-full overflow-y-auto px-2 pb-3 scrollbar-none mask-[linear-gradient(to_bottom,transparent_0px,)black_30px]">
                
                <GeneralPage></GeneralPage>
                <AppearancePage></AppearancePage>
                <SyncPage></SyncPage>
                <MorePage></MorePage>
                
                <div className="text-[16px] mt-10 flex items-center justify-center">
                    <p className="text-text text-center font-normal">Relayt 0.1.2 / MIT License <br /> Made with ❤️ by @kostya_creator</p>
                </div>
            </main>
        </div>
    )
}

export default Settings