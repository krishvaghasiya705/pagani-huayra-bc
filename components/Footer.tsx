"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative bg-white pt-20 pb-10 px-6 md:px-12 z-20 border-t border-pagani-red"
    >
      {/* Center top thin red gradient divider line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-pagani-red to-transparent" />

      <div className="max-w-7xl mx-auto flex flex-col space-y-16">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-8 md:space-y-0">
          {/* Left: Branding & Tagline */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 flex items-center justify-center border-2 border-pagani-red bg-transparent">
                <span
                  className="text-near-black font-extrabold text-sm"
                  style={{ fontFamily: "var(--font-orbitron)" }}
                >
                  P
                </span>
              </div>
              <span
                className="text-near-black font-black tracking-widest text-xl"
                style={{ fontFamily: "var(--font-orbitron)" }}
              >
                PAGANI AUTOMOBILI S.P.A.
              </span>
            </div>
            <p
              className="text-mid-gray text-xs md:text-sm tracking-widest uppercase ml-1"
              style={{ fontFamily: "var(--font-rajdhani)" }}
            >
              Born from obsession. Hand-assembled in Modena, Italy.
            </p>
          </div>

          {/* Right: CTA Button */}
          <div className="w-full md:w-auto">
            <button
              onClick={() => {
                alert("Inquiry submitted to the Modena Atelier. Our client relations team will contact you shortly.");
              }}
              className="px-8 py-4 bg-pagani-red hover:bg-pagani-red-bright text-white text-xs font-bold tracking-widest transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus:ring-2 focus:ring-pagani-red border border-transparent shadow-md w-full md:w-auto cursor-pointer"
              style={{ fontFamily: "var(--font-orbitron)" }}
            >
              CONTACT THE ATELIER
            </button>
          </div>
        </div>

        {/* Middle Section: Secondary Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border-gray pt-12 text-left">
          <div className="flex flex-col space-y-3">
            <span className="text-xs font-bold tracking-widest text-near-black uppercase" style={{ fontFamily: "var(--font-orbitron)" }}>ATELIER</span>
            <span className="text-sm text-mid-gray hover:text-pagani-red transition-colors duration-300 cursor-pointer" style={{ fontFamily: "var(--font-rajdhani)" }}>MODENA HEADQUARTERS</span>
            <span className="text-sm text-mid-gray hover:text-pagani-red transition-colors duration-300 cursor-pointer" style={{ fontFamily: "var(--font-rajdhani)" }}>CLIENT SUITE</span>
            <span className="text-sm text-mid-gray hover:text-pagani-red transition-colors duration-300 cursor-pointer" style={{ fontFamily: "var(--font-rajdhani)" }}>EXPOSURE HUB</span>
          </div>
          <div className="flex flex-col space-y-3">
            <span className="text-xs font-bold tracking-widest text-near-black uppercase" style={{ fontFamily: "var(--font-orbitron)" }}>COLLECTIONS</span>
            <span className="text-sm text-mid-gray hover:text-pagani-red transition-colors duration-300 cursor-pointer" style={{ fontFamily: "var(--font-rajdhani)" }}>HUAYRA LINEAGE</span>
            <span className="text-sm text-mid-gray hover:text-pagani-red transition-colors duration-300 cursor-pointer" style={{ fontFamily: "var(--font-rajdhani)" }}>ZONDA CLASSICS</span>
            <span className="text-sm text-mid-gray hover:text-pagani-red transition-colors duration-300 cursor-pointer" style={{ fontFamily: "var(--font-rajdhani)" }}>UTOPIA UNVEILING</span>
          </div>
          <div className="flex flex-col space-y-3">
            <span className="text-xs font-bold tracking-widest text-near-black uppercase" style={{ fontFamily: "var(--font-orbitron)" }}>CRAFT</span>
            <span className="text-sm text-mid-gray hover:text-pagani-red transition-colors duration-300 cursor-pointer" style={{ fontFamily: "var(--font-rajdhani)" }}>CARBOTANIUM MATERIAL</span>
            <span className="text-sm text-mid-gray hover:text-pagani-red transition-colors duration-300 cursor-pointer" style={{ fontFamily: "var(--font-rajdhani)" }}>AMG CO-ENGINEERING</span>
            <span className="text-sm text-mid-gray hover:text-pagani-red transition-colors duration-300 cursor-pointer" style={{ fontFamily: "var(--font-rajdhani)" }}>HORACIO&apos;S VISION</span>
          </div>
          <div className="flex flex-col space-y-3">
            <span className="text-xs font-bold tracking-widest text-near-black uppercase" style={{ fontFamily: "var(--font-orbitron)" }}>LEGAL</span>
            <span className="text-sm text-mid-gray hover:text-pagani-red transition-colors duration-300 cursor-pointer" style={{ fontFamily: "var(--font-rajdhani)" }}>PRIVACY PROTOCOLS</span>
            <span className="text-sm text-mid-gray hover:text-pagani-red transition-colors duration-300 cursor-pointer" style={{ fontFamily: "var(--font-rajdhani)" }}>COOKIES PROTOCOLS</span>
            <span className="text-sm text-mid-gray hover:text-pagani-red transition-colors duration-300 cursor-pointer" style={{ fontFamily: "var(--font-rajdhani)" }}>PRESS TELEMETRY</span>
          </div>
        </div>

        {/* Bottom Section: Portfolio Credit & Tech Stack */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-border-gray pt-8 text-xs text-mid-gray tracking-wider uppercase" style={{ fontFamily: "var(--font-rajdhani)" }}>
          <span>
            © {currentYear} PAGANI AUTOMOBILI. ALL RIGHTS RESERVED.
          </span>
          <div className="flex space-x-1 items-center mt-4 md:mt-0 text-center">
            <span>SHOWCASE CRAFTED BY </span>
            <span className="text-near-black font-extrabold hover:text-pagani-red transition-colors duration-300 cursor-default">SENIOR FE DEVELOPER</span>
            <span className="mx-2">·</span>
            <span>POWERED BY </span>
            <span className="text-near-black font-extrabold hover:text-pagani-red transition-colors duration-300 cursor-default">NEXT.JS + TAILWIND V4 + FRAMER MOTION + LENIS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
