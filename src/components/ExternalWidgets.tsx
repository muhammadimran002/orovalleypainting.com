import { useEffect } from "react";

const CHAT_SRC = "https://beta.leadconnectorhq.com/loader.js";

const ExternalWidgets = () => {
  useEffect(() => {
    if (document.querySelector(`script[src="${CHAT_SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = CHAT_SRC;
    script.setAttribute("data-resources-url", "https://beta.leadconnectorhq.com/chat-widget/loader.js");
    script.setAttribute("data-widget-id", "69f3a8c54e29b9142f9e2523");
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return null;
};

export default ExternalWidgets;

