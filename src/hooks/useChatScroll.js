import { useEffect, useRef } from "react";

export const useChatScroll = (messagesLength) => {
    const chatRef = useRef(null);

    useEffect(() => {
        const el = chatRef.current;
        if (!el) return;
        el.scrollTo({ top: el.scrollHeight, behavior: "auto" });
    }, [messagesLength]);

    return chatRef;
};

