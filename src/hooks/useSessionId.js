import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

const SESSION_ID_KEY = "anythingllm_embed_session_id";

export default function useSessionId() {
  const [sessionId, setSessionId] = useState(null);

  useEffect(() => {
    const storedSessionId = localStorage.getItem(SESSION_ID_KEY);
    if (storedSessionId) {
      setSessionId(storedSessionId);
    } else {
      const newSessionId = uuidv4();
      localStorage.setItem(SESSION_ID_KEY, newSessionId);
      setSessionId(newSessionId);
    }
  }, []);

  return sessionId;
}
