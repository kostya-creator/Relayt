
const SyncPage = () => {
    <div className="mt-3 hidden">
        <div className="mt-6">
            <p className="text-[16px] text-text flex items-end justify-center font-normal">Sync</p>
        </div>

        <div className="flex flex-col gap-1 border border-border rounded-[25px] px-1">
            <button className="text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-t-[20px] rounded-b-md h-14 flex items-center justify-between active:bg-secondary-hover transition-all">
                <div className="flex items-center gap-3 px-2">
                    <span className="text-text material-symbols-outlined text-[24px]!">database_upload</span>
                    <p className="text-text">Your Own Server</p>
                </div>
                <div className="flex items-center px-2">
                    <span className="material-symbols-outlined text-[16px]! text-text">arrow_forward_ios</span>
                </div>
            </button>
            <button className="text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-b-[20px] rounded-t-md h-14 flex items-center justify-between active:bg-secondary-hover transition-all">
                <div className="flex items-center gap-3 px-2">
                    <span className="text-text material-symbols-outlined text-[24px]!">cloud_sync</span>
                    <p className="text-text">Webdav</p>
                </div>
                <div className="flex items-center px-2">
                    <span className="material-symbols-outlined text-[16px]! text-text">arrow_forward_ios</span>
                </div>
            </button>
        </div>
    </div>
}

export default SyncPage
    