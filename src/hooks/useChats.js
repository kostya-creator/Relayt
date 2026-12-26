import { useEffect, useState } from "react";

const STORAGE_KEY = "relayt_chats_v1";
const DEFAULT_CHAT_ID = "chat-1";

const loadChats = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : null;
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch {}
    return [{ id: DEFAULT_CHAT_ID, title: "New Сhat", messages: [] }];
};

export const useChats = () => {
    const [chats, setChats] = useState(loadChats);
    const [activeChatId, setActiveChatId] = useState(() => chats[0]?.id ?? DEFAULT_CHAT_ID);

    const activeChat = chats.find((chat) => chat.id === activeChatId) ?? chats[0];
    const messages = activeChat?.messages ?? [];

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
        } catch {}
    }, [chats]);

    const setMessages = (updater) => {
        setChats((prev) =>
            prev.map((chat) => {
                if (chat.id !== activeChat?.id) return chat;
                const nextMessages = typeof updater === "function" ? updater(chat.messages) : updater;
                return { ...chat, messages: nextMessages };
            })
        );
    };

    const createChat = () => {
        const existingEmpty = chats.find((chat) => chat.messages.length === 0);
        if (existingEmpty) {
            setActiveChatId(existingEmpty.id);
            return;
        }

        const id = `chat-${Date.now()}`;
        const newChat = { id, title: "New Chat", messages: [] };
        setChats((prev) => [newChat, ...prev]);
        setActiveChatId(id);
    };

    const selectChat = (id) => {
        setActiveChatId(id);
    };

    return { chats, activeChat, activeChatId, messages, setMessages, createChat, selectChat };
};