"use client";
// Get in touch, the same as on the homepage: the statement on the left, the
// brief on the right, a full screen of paper over the footer.
import { contact, studio } from "@/content/home";
import { Picture } from "../media/Picture";
import { T } from "../motion/reveal";
import { Title } from "../motion/Title";
import { ContactCard } from "../home/ContactCard";

export function Closing() {
  return (
    <div className="close-screen" id="contact" data-bg="white">
      <div className="close-box">
        <div className="wrap">
          <section className="section close">
            <div className="close-head">
              <T text={contact.label} className="eyebrow" />
              <Title text={contact.title} className="close-title" />
              <div className="close-who">
                <div className="faces">
                  {studio.people.map((p) => (
                    <Picture key={p.name} src={p.img} bg={p.bg} size={48} halftone />
                  ))}
                </div>
                <T as="p" text={contact.small} className="small" delay={0.2} />
              </div>
            </div>
            <ContactCard />
          </section>
        </div>
      </div>
    </div>
  );
}
