import GithubIcon  from "../../../assets/github-icon.png"

const MorePage = () => {

    return (

        <div className="mt-3">
            <div className="mt-6">
                <p className="text-[16px] text-text flex items-end justify-center font-normal">More</p>
            </div>

            <div className="flex flex-col p-1">
                <button className="text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-t-[20px] rounded-b-md h-14 items-center justify-between active:bg-secondary transition-all hidden">
                    <div className="flex items-center gap-3 px-2">
                        <span className="text-text material-symbols-outlined text-[24px]!">update</span>
                        <p className="text-text">Check For Updates</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[16px]! text-text">arrow_forward_ios</span>
                    </div>
                </button>

                <a href="https://github.com/kostya-creator/Relayt/issues" className="text-[18px] gap-2 w-full font-regular bg-background border-x border-t border-border rounded-t-[20px] h-14 flex items-center justify-between active:bg-secondary transition-all">
                    <div className="flex items-center gap-3 px-2">
                        <span className="text-text material-symbols-outlined text-[24px]!">bug_report</span>
                        <p className="text-text">Report a Bug</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[16px]! text-text">arrow_forward_ios</span>
                    </div>
                </a>

                <a href="https://donatty.com/Relayt" className="text-[18px] gap-2 w-full font-regular bg-background border border-border h-14 flex items-center justify-between active:bg-secondary transition-all">
                    <div className="flex items-center gap-3 px-2">
                        <span className="text-text material-symbols-outlined text-[24px]!">volunteer_activism</span>
                        <p className="text-text">Donate</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[16px]! text-text">arrow_forward_ios</span>
                    </div>
                </a>

                <a href="https://github.com/kostya-creator/Relayt" className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border rounded-b-[20px] r h-14 flex items-center justify-between active:bg-secondary transition-all">
                    <div className="flex items-center gap-3 px-2">
                        <img src={GithubIcon} className="h-7 w-7" />
                        <p className="text-text">Github</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[16px]! text-text">arrow_forward_ios</span>
                    </div>
                </a>
            </div>
        </div>
    )
}

export default MorePage

