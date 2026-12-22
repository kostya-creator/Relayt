import { createContext, useContext, useState } from "react";
import { useSendMessage } from "../hooks/useSendMessage";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);
    const [isListOpen, setIsListOpen] = useState(false);
    const handleAddClick = () => setIsListOpen((prev) => !prev);
    const { handleSend } = useSendMessage({ input, setInput, setMessages });

    return (
        <ChatContext.Provider value={{ input, setInput, messages, setMessages, isListOpen, setIsListOpen, handleAddClick, handleSend }}>
            {children}
        </ChatContext.Provider>
    );
};

export const useChat = () => useContext(ChatContext);