import { createContext, useContext, useState } from "react";
import { useChats } from "../hooks/useChats";
import { useSendMessage } from "../hooks/useSendMessage";
import { useMessageActionMenu } from "../hooks/useMessageActionMenu";

const ChatContext = createContext(null);

export const ChatProvider = ({ children }) => {
    const [input, setInput] = useState("");
    const [isAddListOpen, setIsAddListOpen] = useState(false);
    const handleAddClick = () => setIsAddListOpen((prev) => !prev);

    const { chats, activeChat, activeChatId, messages, setMessages, createChat, selectChat } = useChats();
    const { handleSend } = useSendMessage({ input, setInput, setMessages });
    const {
        openMsgId,
        setOpenMsgId,
        menuPos,
        openMessageMenu,
        closeMessageMenu,
        clampedLeft,
        clampedTop,
        isNearRightEdge,
    } = useMessageActionMenu();

    return (
        <ChatContext.Provider
            value={{ input, setInput, messages, setMessages, chats, activeChat, activeChatId, createChat, selectChat, isAddListOpen, setIsAddListOpen, handleAddClick, handleSend, openMsgId, setOpenMsgId, menuPos, openMessageMenu, closeMessageMenu, clampedLeft, clampedTop, isNearRightEdge}}>
            {children}
        </ChatContext.Provider>
    );
};

export const useChat = () => useContext(ChatContext);