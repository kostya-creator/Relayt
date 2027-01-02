import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useSidebar } from "../context/SidebarContext";

import { useAppearance } from "../context/AppearanceContext";
import { useChat } from "../context/ChatContext";
import { useChatScroll } from "../hooks/useChatScroll";

const Chat = () => {
    const { input, setInput, messages, isAddListOpen, setIsAddListOpen, handleAddClick, handleSend, openMsgId, openMessageMenu, closeMessageMenu, clampedLeft, clampedTop, isNearRightEdge} = useChat();
    const { setIsSidebarOpen } = useSidebar();
    const { refuseGlass } = useAppearance();

    const surfaceClass = refuseGlass ? "bg-background" : "bg-background/70 backdrop-blur-xs";
    const headerSurfaceClass = refuseGlass ? "bg-background" : "bg-background/70 backdrop-blur-xs md:bg-none md:backdrop-blur-none";

    const chatRef = useChatScroll(messages.length);
    const activeMsg = messages.find((m) => m.id === openMsgId);

    return (
        <div className="h-dvh relative w-full p-1 flex justify-center">
            <header className="flex justify-between items-center absolute left-2.5 right-2.5 top-2.5 z-5 gap-3">
                <button onClick={() => setIsSidebarOpen(true)} className={`${headerSurfaceClass} shrink-0 active:bg-secondary-hover hover:bg-secondary-hover border border-border cursor-pointer transition-all rounded-full h-12 w-12 flex items-center justify-center md:border-none`}>
                    <span className="material-symbols-outlined text-text">menu_open</span>
                </button>

                <button className={`${headerSurfaceClass} md:hidden flex items-center justify-center active:bg-secondary-hover transition-all rounded-3xl px-3 gap-1 border border-border h-12 w-full`}>
                    <span className="text-[24px] text-text font-light">Gemini</span>
                    <span className="material-symbols-outlined text-text text-[20px]!">keyboard_arrow_down</span>
                </button>

                <button className={`${headerSurfaceClass} active:bg-secondary-hover hover:bg-secondary-hover cursor-pointer transition-all rounded-full h-12 w-12 flex items-center justify-center border border-border md:border-none shrink-0`}>
                    <span className="material-symbols-outlined text-text">sync</span>
                </button>
            </header>

            <div className="flex-1 flex flex-col justify-center items-center xl:w-full gap-6 pb-4 pt-2">
                {messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-3">
                        <div className="flex justify-center items-center pointer-events-none">
                            <h1 className="text-[40px] md:text-[70px] max-w-120 md:max-w-200 leading-12 font-medium text-center text-text">
                                How are you <span className="text-accent">toda<span className="tracking-[4.5px]">y</span><span className="text-[40px] md:text-[70px] text-text italic font-light">?</span></span>
                            </h1>
                        </div>
                    </div>
                ) : (
                    <div
                        ref={chatRef}
                        onScroll={closeMessageMenu}
                        className="w-full max-w-200 flex-1 overflow-y-auto px-2 pt-20 md:pt-16 pb-32 flex flex-col gap-3 scrollbar-none mask-[linear-gradient(to_bottom,transparent_0px,black_100px,black_calc(100%-100px),transparent_100%)] md:mask-[linear-gradient(to_bottom,transparent_0px,black_30px,black_calc(100%-30px),transparent_100%)]"
                    >
                        {messages.map((msg) => {
                            const isShort = msg.content.trim().length <= 1;

                            return (
                                <div
                                    onClick={(e) => openMessageMenu(e, msg.id)}
                                    key={msg.id}
                                    className={`${isShort ? "w-12 h-12 rounded-full py-4 flex items-center justify-center" : "rounded-3xl px-4 py-3"} text-text relative ${
                                        msg.role === "user" ? "self-end max-w-[85%] bg-accent" : "self-start border border-border max-w-[85%] bg-background"
                                    }`}
                                >
                                    <p className="whitespace-pre-wrap wrap-break-word">{msg.content || "..."}</p>
                                </div>
                            );
                        })}
                    </div>
                )}

                <div className={messages.length === 0 ? "fixed bottom-5 xl:bottom-2.5 left-2.5 right-2.5 xl:static xl:w-full" : "fixed bottom-5 xl:bottom-2.5 left-2.5 xl:left-0.5 right-2.5 xl:w-full"}>
                    <div className="flex items-center justify-center md:text-[18px]">
                        <div className={`${surfaceClass} xl:hidden rounded-3xl border border-border m-2 px-3 py-1`}>
                            <p className="font-normal text-text">$0.00 / $0.00</p>
                        </div>
                    </div>

                    <div className={`${surfaceClass} flex mx-auto w-full max-w-200 rounded-full justify-between items-center h-14 md:h-15 pl-3 pr-3 border border-border`}>
                        <div className="flex items-center justify-center w-full gap-5 md:gap-3 relative">
                            <button onClick={handleAddClick} className="cursor-pointer flex items-center justify-center hover:bg-secondary-hover active:bg-secondary-hover transition-all rounded-full w-9 h-9">
                                <AnimatePresence>
                                    <motion.span
                                        animate={{ rotate: isAddListOpen ? 45 : 0 }}
                                        transition={{ duration: 0.3, ease: [0.4, 1, 0.2, 1] }}
                                        className="material-symbols-outlined text-text"
                                    >
                                        add
                                    </motion.span>
                                </AnimatePresence>
                            </button>

                            <AnimatePresence>
                                {isAddListOpen && (
                                    <motion.div
                                        className="absolute z-5 left-0 bottom-15 flex flex-col items-center justify-center"
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0 }}
                                        transition={{ duration: 0.5, ease: [0.4, 1, 0.2, 1] }}
                                    >
                                        <button onClick={() => setIsAddListOpen(false)} className="cursor-pointer bg-background border-x border-t border-border w-30 h-12 rounded-t-2xl gap-1 p-4 items-center justify-start text-[18px] flex hover:bg-secondary-hover text-text">
                                            <span className="material-symbols-outlined text-2xl!">add_photo_alternate</span>Photos
                                        </button>
                                        <button onClick={() => setIsAddListOpen(false)} className="cursor-pointer bg-background border border-border w-30 h-12 rounded-b-2xl gap-1 p-4 items-center justify-start text-[18px] flex hover:bg-secondary-hover text-text">
                                            <span className="material-symbols-outlined text-2xl!">note_add</span>Files
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                placeholder="Ask anything..."
                                className="text-text flex-1 min-w-0 text-[18px] text-center md:text-left"
                            />

                            <div className="hidden md:block">
                                <button className="flex items-center justify-center hover:bg-secondary-hover h-10 w-26 rounded-full gap-1 cursor-pointer transition-all">
                                    <span className="text-[20px] text-text">Gemini</span>
                                    <span className="material-symbols-outlined text-[20px]! text-text">keyboard_arrow_down</span>
                                </button>
                            </div>

                            <AnimatePresence mode="wait">
                                {input.trim() ? (
                                    <motion.button
                                        key="send"
                                        onClick={handleSend}
                                        className="bg-accent w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:bg-accent-hover active:bg-accent-hover"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        <span className="material-symbols-outlined text-[26px]! text-text">arrow_upward</span>
                                    </motion.button>
                                ) : (
                                    <motion.button
                                        key="mic"
                                        className="w-9 h-9 flex items-center justify-center hover:bg-secondary-hover active:bg-secondary-hover cursor-pointer rounded-full"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        <span className="material-symbols-outlined text-text">mic</span>
                                    </motion.button>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            {typeof document !== "undefined" &&
                createPortal(
                    <AnimatePresence>
                        {activeMsg && (
                            <motion.div
                                key={activeMsg.id}
                                className="fixed z-5 flex flex-col items-center justify-center"
                                style={{ left: clampedLeft, top: clampedTop, transformOrigin: isNearRightEdge ? "top right" : "top left" }}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0 }}
                                transition={{ duration: 0.5, ease: [0.4, 1, 0.2, 1] }}
                            >
                                {activeMsg.role === "user" ? (
                                    <button
                                        onClick={closeMessageMenu}
                                        className="cursor-pointer bg-background border-x border-t border-border w-26 h-12 rounded-t-2xl gap-1 p-4 items-center justify-start text-[18px] flex hover:bg-secondary-hover text-text"
                                    >
                                        <span className="material-symbols-outlined text-2xl!">edit</span>Edit
                                    </button>
                                ) : (
                                    <button
                                        onClick={closeMessageMenu}
                                        className="cursor-pointer bg-background border-x border-t border-border w-26 h-12 rounded-t-2xl gap-1 p-4 items-center justify-start text-[18px] flex hover:bg-secondary-hover text-text"
                                    >
                                        <span className="material-symbols-outlined text-2xl!">refresh</span>Redo
                                    </button>
                                )}
                                <button
                                    onClick={closeMessageMenu}
                                    className="cursor-pointer bg-background border border-border w-26 h-12 rounded-b-2xl gap-1 p-4 items-center justify-start text-[18px] flex hover:bg-secondary-hover text-text"
                                >
                                    <span className="material-symbols-outlined text-2xl!">content_copy</span>Copy
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>,
                    document.body
                )}
        </div>
    );
};

export default Chat;
