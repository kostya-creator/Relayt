import SettingsHeader from "../SettingsHeader"

import GBflag from "../../../../assets/country-icons/gb.svg"
import RUflag from "../../../../assets/country-icons/ru.svg"
import ESflag from "../../../../assets/country-icons/es.svg"
import PTflag from "../../../../assets/country-icons/pt.svg"
import DEflag from "../../../../assets/country-icons/de.svg"
import FRflag from "../../../../assets/country-icons/fr.svg"
import INflag from "../../../../assets/country-icons/in.svg"
import ITflag from "../../../../assets/country-icons/it.svg"
import CNflag from "../../../../assets/country-icons/cn.svg"
import BDflag from "../../../../assets/country-icons/bd.svg"
import SAflag from "../../../../assets/country-icons/sa.svg"

const LanguagePage = () => {
    return (
        <div className="mt-21">

            <SettingsHeader></SettingsHeader>

            <div className="mt-6">
                <p className="text-[16px] text-text flex items-end justify-center font-normal">Choose language</p>
            </div>

            <div className="flex flex-col p-1 px-3">
                <button className="text-[18px] gap-2 w-full font-regular bg-background border border-border rounded-t-[20px] h-14 flex items-center justify-between active:bg-secondary-hover transition-all">
                    <div className="flex items-center gap-3 px-2">
                        <img src={RUflag} className=" flex items-center h-6 w-6 rounded-full object-cover"/>
                        <p className="text-text">Русский</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[20px]! text-text">close</span>
                    </div>
                </button>

                <button className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border h-14 flex items-center justify-between active:bg-secondary-hover transition-all">
                    <div className="flex items-center gap-3 px-2">
                        <img src={GBflag} className=" flex items-center h-6 w-6 rounded-full object-cover"/>
                        <p className="text-text">English</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[20px]! text-text">check</span>
                    </div>
                </button>

                <button className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border h-14 flex items-center justify-between transition-all opacity-40">
                    <div className="flex items-center gap-3 px-2">
                        <img src={ESflag} className=" flex items-center h-6 w-6 rounded-full object-cover"/>
                        <p className="text-text">Español</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[20px]! text-text">close</span>
                    </div>
                </button>

                <button className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border h-14 flex items-center justify-between transition-all opacity-40">
                    <div className="flex items-center gap-3 px-2">
                        <img src={PTflag} className=" flex items-center h-6 w-6 rounded-full object-cover"/>
                        <p className="text-text">Português</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[20px]! text-text">close</span>
                    </div>
                </button>

                <button className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border h-14 flex items-center justify-between transition-all opacity-40">
                    <div className="flex items-center gap-3 px-2">
                        <img src={DEflag} className=" flex items-center h-6 w-6 rounded-full object-cover"/>
                        <p className="text-text">Deutsch</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[20px]! text-text">close</span>
                    </div>
                </button>

                <button className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border h-14 flex items-center justify-between transition-all opacity-40">
                    <div className="flex items-center gap-3 px-2">
                        <img src={FRflag} className=" flex items-center h-6 w-6 rounded-full object-cover"/>
                        <p className="text-text">Français</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[20px]! text-text">close</span>
                    </div>
                </button>

                <button className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border h-14 flex items-center justify-between transition-all opacity-40">
                    <div className="flex items-center gap-3 px-2">
                        <img src={ITflag} className=" flex items-center h-6 w-6 rounded-full object-cover"/>
                        <p className="text-text">Italiano</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[20px]! text-text">close</span>
                    </div>
                </button>

                <button className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border h-14 flex items-center justify-between transition-all opacity-40">
                    <div className="flex items-center gap-3 px-2">
                        <img src={INflag} className=" flex items-center h-6 w-6 rounded-full object-cover"/>
                        <p className="text-text">हिंदी</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[20px]! text-text">close</span>
                    </div>
                </button>

                <button className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border h-14 flex items-center justify-between transition-all opacity-40">
                    <div className="flex items-center gap-3 px-2">
                        <img src={CNflag} className=" flex items-center h-6 w-6 rounded-full object-cover"/>
                        <p className="text-text">中文</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[20px]! text-text">close</span>
                    </div>
                </button>

                <button className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border h-14 flex items-center justify-between transition-all opacity-40">
                    <div className="flex items-center gap-3 px-2">
                        <img src={BDflag} className=" flex items-center h-6 w-6 rounded-full object-cover"/>
                        <p className="text-text">বঙ্গ</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[20px]! text-text">close</span>
                    </div>
                </button>

                <button className="text-[18px] gap-2 w-full font-regular bg-background border-x border-b border-border rounded-b-[20px] h-14 flex items-center justify-between transition-all opacity-40">
                    <div className="flex items-center gap-3 px-2">
                        <img src={SAflag} className=" flex items-center h-6 w-6 rounded-full object-cover"/>
                        <p className="text-text">عربي</p>
                    </div>
                    <div className="flex items-center px-2">
                        <span className="material-symbols-outlined text-[20px]! text-text">close</span>
                    </div>
                </button>

            </div>
        </div>
    )
}

export default LanguagePage