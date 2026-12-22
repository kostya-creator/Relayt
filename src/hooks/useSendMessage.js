import { useCallback } from "react";

export const useSendMessage = ({ input, setInput, setMessages }) => {
    const handleSend = useCallback(() => {
        const text = input.trim();
        if (!text) return;

        const userMsg = { id: crypto.randomUUID(), role: "user", content: text };
        const assistantMsg = { id: crypto.randomUUID(), role: "assistant", content: "" };

        setMessages((prev) => [...prev, userMsg, assistantMsg]);
        setInput("");
    }, [input, setInput, setMessages]);

    return { handleSend };
};