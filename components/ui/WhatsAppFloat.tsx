import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Site-wide WhatsApp shortcut, using the WhatsApp logo. */
export function WhatsAppFloat() {
  return (
    <WhatsAppLink
      className="wf-whatsapp-float"
      message="Hello Nashik Wine Tours, I would like to know more."
      aria-label="Chat with Nashik Wine Tours on WhatsApp"
    >
      <WhatsAppIcon />
    </WhatsAppLink>
  );
}
