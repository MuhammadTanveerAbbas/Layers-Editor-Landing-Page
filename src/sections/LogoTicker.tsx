import quantumLogo from "@/assets/images/quantum.svg";
import acmeLogo from "@/assets/images/acme-corp.svg";
import echoValleyLogo from "@/assets/images/echo-valley.svg";
import pulseLogo from "@/assets/images/pulse.svg";
import outsideLogo from "@/assets/images/outside.svg";
import apexLogo from "@/assets/images/apex.svg";
import celestialLogo from "@/assets/images/celestial.svg";
import twiceLogo from "@/assets/images/twice.svg";
import Image from "next/image";
import React from "react";

const logos = [
  { name: "Quantum", image: quantumLogo },
  { name: "Acme Corp", image: acmeLogo },
  { name: "Echo Valley", image: echoValleyLogo },
  { name: "Pulse", image: pulseLogo },
  { name: "Outside", image: outsideLogo },
  { name: "Apex", image: apexLogo },
  { name: "Celestial", image: celestialLogo },
  { name: "Twice", image: twiceLogo },
];

export default function LogoTicker() {
  return (
    <section className="overflow-x-clip py-16 sm:py-24">
      <div className="container">
        <h2 className="text-center text-base text-white/50">
          Already chosen by these market leaders
        </h2>
        <div className="marquee-pause relative mt-8 h-[52px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] sm:mt-12 sm:h-[60px]">
          <div className="marquee-x marquee-anim flex h-full items-center gap-12 pr-12 sm:gap-24 sm:pr-24">
            {Array.from({ length: 2 }).map((_, i) => (
              <React.Fragment key={i}>
                {logos.map(({ name, image }) => (
                  <Image
                    key={`${name}-${i}`}
                    src={image}
                    alt={i === 0 ? name : ""}
                    className="h-8 w-auto shrink-0 object-contain sm:h-10"
                  />
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
