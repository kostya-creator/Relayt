import { createContext, useContext, useState } from "react";
import { useChats } from "../hooks/useChats";
import { useSendMessage } from "../hooks/useSendMessage";

const ChatContext = createContext(null);

export const ChatProvider = ({ children }) => {
    const [input, setInput] = useState("");
    const [isListOpen, setIsListOpen] = useState(false);
    const handleAddClick = () => setIsListOpen((prev) => !prev);

    const { chats, activeChat, activeChatId, messages, setMessages, createChat, selectChat } = useChats();
    const { handleSend } = useSendMessage({ input, setInput, setMessages });

    return (
        <ChatContext.Provider value={{ input, setInput, messages, setMessages, chats, activeChat, activeChatId, createChat, selectChat, isListOpen, setIsListOpen, handleAddClick, handleSend }}>
            {children}
        </ChatContext.Provider>
    );
};

export const useChat = () => useContext(ChatContext);