import { site, waLink } from "@/lib/site";
import { Icon } from "./Icon";
import { SocialLinks } from "./Social";
import { T } from "./Lang";
import { Tools } from "./Tools";

/** Slim utility bar above the header (desktop only). Scrolls away; the main header stays sticky. */
export function TopBar() {
  return (
    <div className="topbar">
      <div className="bar2">
        <p><span><T en="Custom woven labels, printed labels & hang tags" hi="कस्टम वोवन लेबल, प्रिंटेड लेबल और हैंग टैग" /></span><span className="sep" aria-hidden="true">·</span><span><T en="Enquiries from across India" hi="पूरे भारत से पूछताछ" /></span></p>
        <div className="topright">
          <a href={`tel:${site.phone}`}><Icon name="phone" size={15} />{site.phoneDisplay}</a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer"><Icon name="wa" size={15} /><T en="WhatsApp" hi="व्हाट्सऐप" /></a>
          <SocialLinks />
          <Tools className="tools-top" />
        </div>
      </div>
    </div>
  );
}
