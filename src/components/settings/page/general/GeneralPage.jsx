
import { useNavigate } from 'react-router-dom'

const GeneralPage = () => {

    const navigate = useNavigate()

    return (
        <div className="mt-21">
            <div className="mt-6">
                <p className="text-[16px] text-text flex items-end justify-center font-normal">General</p>
            </div>

            <div className="flex flex-col p-1">
                <button onClick={() => navigate('/settings/ai')} className="text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-t-[20px] h-14 flex items-center justify-between active:bg-secondary-hover transition-all">
                    <div className="flex items-center gap-3 px-2">
                        <span className="text-text material-symbols-outlined text-[24px]!">api</span>
                        <p className="text-text">AI & Speed Dial</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[16px]! text-text">arrow_forward_ios</span>
                    </div>
                </button>
                <button onClick={() => navigate('/settings/personalization')} className="text-[18px] gap-2 w-full font-regular bg-background border-b border-x border-border h-14 flex items-center justify-between active:bg-secondary-hover transition-all">
                    <div className="flex items-center gap-3 px-2">
                        <span className="text-text material-symbols-outlined text-[24px]!">for_you</span>
                        <p className="text-text">Personalization</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[16px]! text-text">arrow_forward_ios</span>
                    </div>
                </button>
                <button onClick={() => navigate('/settings/web')} className="text-[18px] gap-2 w-full font-regular bg-background border-b border-x border-border h-14 flex items-center justify-between active:bg-secondary-hover transition-all">
                    <div className="flex items-center gap-3 px-2">
                        <span className="text-text material-symbols-outlined text-[24px]!">browse</span>
                        <p className="text-text">Web Search</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[16px]! text-text">arrow_forward_ios</span>
                    </div>
                </button>
                <button onClick={() => navigate('/settings/language')} className="text-[18px] gap-2 w-full font-regular bg-background border-b border-x border-border h-14 flex items-center justify-between active:bg-secondary-hover transition-all">
                    <div className="flex items-center gap-3 px-2">
                        <span className="text-text material-symbols-outlined text-[24px]!">language</span>
                        <p className="text-text">Language</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[16px]! text-text">arrow_forward_ios</span>
                    </div>
                </button>
                <button onClick={() => navigate('/settings/memory')} className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border rounded-b-[20px] h-14 flex items-center justify-between active:bg-secondary-hover transition-all">
                    <div className="flex items-center gap-3 px-2">
                        <span className="text-text material-symbols-outlined text-[24px]!">book_ribbon</span>
                        <p className="text-text">Memory</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[16px]! text-text">arrow_forward_ios</span>
                    </div>
                </button>
            </div>
        </div>
    )
}

export default GeneralPage
