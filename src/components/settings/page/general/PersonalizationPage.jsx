import SettingsHeader from "../SettingsHeader"

const PersonalizationPage = () => {
    return (
        <div className="">

            <SettingsHeader></SettingsHeader>
            <div className="mt-21">

                <div className="mt-6">
                    <p className="text-[16px] text-text flex items-end justify-center font-normal">Custom Instruction</p>
                </div>

                <div className="px-3 p-1">
                    
                    <div className="text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-[20px] h-42 flex justify-between">
                        <div className="flex items-start justify-start p-4 text-text w-full h-full">
                            <textarea rows="5" placeholder="Give instruction for your ai assistant..." className="w-full h-full"></textarea>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PersonalizationPage