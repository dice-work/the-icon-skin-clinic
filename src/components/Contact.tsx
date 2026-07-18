import { contact } from "@/lib/content";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";
import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  LineIcon,
  PhoneIcon,
} from "./icons";

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
  site.mapQuery,
)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative isolate overflow-hidden py-16 md:py-24">
      <div className="container-x">
        <Reveal>
          <div className="ring-lux grid grid-cols-1 gap-8 overflow-hidden rounded-[2rem] bg-white p-6 shadow-[0_30px_70px_-30px_rgba(3,1,144,0.45)] md:grid-cols-2 md:p-9">
            {/* Map */}
            <div className="relative min-h-[300px] overflow-hidden rounded-2xl ring-1 ring-black/5 md:min-h-[380px]">
              <iframe
                title={`แผนที่ ${site.name}`}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0"
              />
            </div>

            {/* Info */}
            <div className="flex flex-col justify-center">
              <p className="text-xs font-medium tracking-[0.28em] text-brand/60">CONTACT US</p>
              <h2 id="contact-heading" className="mt-2 text-2xl font-semibold text-ink md:text-[28px]">
                {contact.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{contact.name}</p>

              <p className="mt-6 font-semibold text-ink">{contact.ctaHeading}</p>

              <div className="mt-4 flex flex-col gap-3">
                <a
                  href={`tel:${site.telephoneHref}`}
                  className="glass ring-lux flex items-center gap-3 rounded-2xl px-4 py-3 text-brand transition-transform hover:-translate-y-0.5"
                >
                  <span className="grid size-9 place-items-center rounded-xl bg-brand text-cream">
                    <PhoneIcon className="size-4" />
                  </span>
                  <span className="font-semibold">โทร {site.telephone}</span>
                </a>
                <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 text-ink/80">
                  <span className="grid size-9 place-items-center rounded-xl bg-brand/10 text-brand">
                    <ClockIcon className="size-4" />
                  </span>
                  <span>เวลาเปิดทำการ {site.hours}</span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <SocialButton href={site.social.facebook} label="Facebook">
                  <FacebookIcon className="size-5" />
                </SocialButton>
                <SocialButton href={site.social.line} label="LINE">
                  <LineIcon className="size-5" />
                </SocialButton>
                <SocialButton href={site.social.instagram} label="Instagram">
                  <InstagramIcon className="size-5" />
                </SocialButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SocialButton({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="btn-lux grid size-11 place-items-center rounded-full bg-brand text-cream transition-transform hover:-translate-y-0.5"
    >
      {children}
    </a>
  );
}
