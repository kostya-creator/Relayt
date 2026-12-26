import { useAppearance } from "../../../context/AppearanceContext";
import { useNavigate } from "react-router-dom";

const SettingsHeader = () => {

    const navigate = useNavigate()
    const { refuseGlass } = useAppearance();
    const surfaceClass = refuseGlass ? "bg-background" : "bg-background/70 backdrop-blur-xs";

    return (
        <div className="md:hidden">
            <header className="flex fixed z-10 top-2.5 left-2.5 right-2.5 gap-3">
                <button onClick={() => navigate(-1)} className="shrink-0 bg-accent text-text rounded-full w-12 h-12 flex items-center justify-center active:bg-accent-hover transition-all">
                    <span className="material-symbols-outlined text-3xl!">arrow_back</span>
                </button>

                <div className={`${surfaceClass} h-12 w-full border border-border rounded-4xl`} />
            </header>

            <div className="pointer-events-none fixed inset-x-0 top-0 h-12 z-9 bg-linear-to-b from-background via-background/80 to-transparent" />
        </div>
    )
}

export default SettingsHeader