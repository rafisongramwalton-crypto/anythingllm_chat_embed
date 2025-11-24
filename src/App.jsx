import useGetScriptAttributes from "@/hooks/useScriptAttributes";
import useSessionId from "@/hooks/useSessionId";
import useOpenChat from "@/hooks/useOpen";
import Head from "@/components/Head";
import OpenButton from "@/components/OpenButton";
import ChatWindow from "./components/ChatWindow";
import { useEffect, useState } from "react";
import { I18nextProvider } from "react-i18next";
import i18next from "@/i18n";
import { useAuth } from "@/hooks/useAuth.jsx";
import Login from "@/components/Login";

export default function App() {
  // Foundational hooks
  const { isChatOpen, toggleOpenChat } = useOpenChat();
  const embedSettings = useGetScriptAttributes();
  const sessionId = useSessionId();
  const { isInitializing, isAuthenticated, currentUser } = useAuth(); // Add isInitializing

  // State for mobile checking
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    function handleResize() { setIsMobile(window.innerWidth <= 768); }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Effect to handle openOnLoad setting
  useEffect(() => {
    if (embedSettings.openOnLoad === "on" && embedSettings.loaded && !isInitializing) {
      // openOnLoad should not bypass the login screen if auth is required.
      toggleOpenChat(true);
    }
  }, [embedSettings.loaded, embedSettings.openOnLoad, toggleOpenChat, isInitializing]);

  if (!embedSettings.loaded || isInitializing) {
    // Do not render anything until embed settings are loaded AND auth check is complete
    return null;
  }

  const usernameToUse = (embedSettings.authRequired === "true" && isAuthenticated)
    ? currentUser
    : embedSettings.username || null;
  
  const showLogin = embedSettings.authRequired === "true" && !isAuthenticated;
  const showLoginButton = showLogin && !isChatOpen;

  const positionClasses = {
    "bottom-left": "allm-bottom-0 allm-left-0 allm-ml-4",
    "bottom-right": "allm-bottom-0 allm-right-0 allm-mr-4",
    "top-left": "allm-top-0 allm-left-0 allm-ml-4 allm-mt-4",
    "top-right": "allm-top-0 allm-right-0 allm-mr-4 allm-mt-4",
  };
  const position = embedSettings.position || "bottom-right";
  const windowWidth = embedSettings.windowWidth ?? "400px";
  const windowHeight = embedSettings.windowHeight ?? "700px";

  return (
    <I18nextProvider i18n={i18next}>
      <Head />
      {/* Renders the main chat/login window if it has been opened */}
      <div
        id="anything-llm-embed-chat-container"
        className={`allm-fixed allm-inset-0 allm-z-50 ${isChatOpen ? "allm-block" : "allm-hidden"}`}
      >
        <div
          style={{ maxWidth: windowWidth, maxHeight: windowHeight, height: "100%" }}
          className={`allm-h-full allm-w-full allm-bg-white allm-fixed allm-bottom-0 allm-right-0 allm-mb-4 allm-md:mr-4 allm-rounded-2xl allm-border allm-border-gray-300 allm-shadow-[0_4px_14px_rgba(0,0,0,0.25)] allm-flex allm-flex-col ${positionClasses[position]}`}
          id="anything-llm-chat"
        >
          {showLogin ? (
            <Login />
          ) : (
            <ChatWindow
              closeChat={() => toggleOpenChat(false)}
              settings={embedSettings}
              sessionId={sessionId}
              username={usernameToUse}
            />
          )}
        </div>
      </div>
      
      {/* Renders the "Open" or "Login" button if the window is closed */}
      {!isChatOpen && (
        <div
          id="anything-llm-embed-chat-button-container"
          className={`allm-fixed allm-bottom-0 ${positionClasses[position]} allm-mb-4 allm-z-50`}
        >
          <OpenButton
            settings={embedSettings}
            isOpen={isChatOpen}
            toggleOpen={() => toggleOpenChat(true)}
            isMobile={isMobile}
            loginMode={showLoginButton}
          />
        </div>
      )}
    </I18nextProvider>
  );
}
