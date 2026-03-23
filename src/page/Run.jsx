export default function Run() {
  const brands = [
    { id: 1, logo: <span className="font-black italic text-xl">MATHEMATIC</span> },
    { id: 2, logo: <span className="font-black text-xl">COMPUTERSCIENCE</span> },
    { id: 3, logo: <span className="font-black text-xl">CHEMISTRY</span> },
    { id: 4, logo: <span className="font-black text-lg">KHMER LITERATURE</span> },
    { id: 5, logo: <span className="font-black text-3xl">BIOLOGY</span> },
    { id: 6, logo: <span className="font-black text-sm">PHYSICS</span> },
  ];

  const loopedBrands = [...brands, ...brands];

  return (
    <div className="w-full  overflow-hidden  bg-white py-2">
      {/* Animation container */}
      <div className="marquee flex">
        {loopedBrands.map((brand, index) => (
          <div
            key={`${brand.id}-${index}`}
            className="flex-shrink-0 flex items-center justify-center bg-emerald-100
              h-16 sm:h-40 w-36 sm:w-80 mx-2"
          >
            {brand.logo}
          </div>
        ))}
      </div>

      {/* CSS Animation */}
      <style>
        {`
          .marquee {
            display: flex;
            width: max-content;
            animation: scroll 20s linear infinite;
          }

          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          /* Pause on hover */
          .marquee:hover {
            animation-play-state: paused;
          }
        `}
      </style>
    </div>
  );
}