import signature from '../assets/Kakatiya Signature Residences at Sunset.png';
import { company } from '../data/company';

/*
 * Hero — the Signature banner as the header's background, running to the very top
 * behind the transparent navbar. At 74svh the 1946×808 artwork covers the banner
 * area almost exactly: full-bleed feel without the over-zoomed look.
 * A whisper of navy above and below melts it into the navbar and the page.
 */
export const Hero = () => (
  <section aria-labelledby="hero-title" className="bg-navy">
    {/* The banner carries the headline; this keeps a real page heading for search engines and screen readers */}
    <h1 id="hero-title" className="sr-only">
      {company.name} — Kakatiya Signature, Tellapur
    </h1>

    <div className="relative h-[74svh] min-h-[480px] w-full overflow-hidden bg-navy md:min-h-[560px]">
      {/* Banner as background — anchored left so the caption panel always stays in frame */}
      <div
        role="img"
        aria-label="Kakatiya Signature premium residences at sunset — Tellapur near Exit No. 2, 2 & 3 BHK apartments, G+5 floors, 1,260 to 1,863 sq. ft."
        className="absolute inset-0 bg-cover bg-left"
        style={{ backgroundImage: `url(${signature})` }}
      />
      {/* Soft navy wash top & bottom so the banner melts into the navbar and the next section */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-navy/40 via-transparent via-30% to-navy/40" />
    </div>
  </section>
);
