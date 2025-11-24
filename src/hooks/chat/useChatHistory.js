import ChatService from "@/models/chatService";
import { useEffect, useState } from "react";

export default function useChatHistory(settings = null, username = null) { // Changed sessionId to username
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    async function fetchChatHistory() {
      if (!username || !settings) return; // Use username instead of sessionId
      try {
        const formattedMessages = await ChatService.embedSessionHistory(
          settings,
          username // Pass username instead of sessionId
        );
        setMessages(formattedMessages);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching historical chats:", error);
        setLoading(false);
      }
    }
    fetchChatHistory();
  }, [username, settings]); // Updated dependency array to use username

  return { chatHistory: messages, setChatHistory: setMessages, loading };
}
