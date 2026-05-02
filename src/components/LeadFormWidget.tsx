import { useEffect, useMemo } from "react";
import { embedUrlWithButtonColor } from "@/lib/embed-urls";

const FORM_SRC_BASE = "https://link.systemic-digital.net/widget/form/89VEbysSmlEgHGXhqxKC";
const FORM_ID = "inline-89VEbysSmlEgHGXhqxKC";
const SCRIPT_SRC = "https://link.systemic-digital.net/js/form_embed.js";

const LeadFormWidget = () => {
  const formSrc = useMemo(() => embedUrlWithButtonColor(FORM_SRC_BASE), []);

  useEffect(() => {
    if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <iframe
      src={formSrc}
      style={{ width: "100%", height: "100%", border: "none", borderRadius: "10px" }}
      id={FORM_ID}
      data-layout="{'id':'INLINE'}"
      data-trigger-type="alwaysShow"
      data-trigger-value=""
      data-activation-type="alwaysActivated"
      data-activation-value=""
      data-deactivation-type="neverDeactivate"
      data-deactivation-value=""
      data-form-name="Website Form"
      data-height="588"
      data-layout-iframe-id={FORM_ID}
      data-form-id="89VEbysSmlEgHGXhqxKC"
      title="Website Form"
    />
  );
};

export default LeadFormWidget;

