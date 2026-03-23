import { useState, useRef } from "react";

// ---------------------------------------------------------------------------
// Product data
// ---------------------------------------------------------------------------
const products = [
  {
    id: 1,
    brand: "B11 / New in",
    name: "Modern Mathematics",
    price: 17.59,
    originalPrice: null,
    discount: null,
    image: "https://media.springernature.com/full/springer-static/cover-hires/book/978-3-031-11166-2",
    colors: [],
    liked: false,
  },
  {
    id: 2,
    brand: "B11 / New in",
    name: "Pure Mathematics (1st Edition)",
    price: 17.59,
    originalPrice: null,
    discount: null,
    image: "https://www.pearson.com/content/dam/one-dot-com/one-dot-com/international-schools/images/international-a-levels/mathematics/images/IAL-Pure-Maths-1-Student-Book.jpg",
    colors: [],
    liked: false,
  },
  {
    id: 3,
    brand: "B11 / New in",
    name: "Essential Mathematics (4th Edition)",
    price: 9.53,
    originalPrice: 10.59,
    discount: 10,
    image: "https://wabp.com.ng/wp-content/uploads/1970/01/CamScanner-05-19-2021-12.14_6-scaled.jpg",
    colors: ["#f4a7b0", "#e0e0e0"],
    liked: false,
  },
  {
    id: 4,
    brand: "B11 / New in",
    name: "Applied Mathematics (3rd Edition)",
    price: 20.59,
    originalPrice: null,
    discount: null,
    image: "https://media.wiley.com/product_data/coverImage300/01/11184758/1118475801.jpg",
    colors: [],
    liked: false,
  },
  {
    id: 5,
    brand: "B11 / New in",
    name: "Discrete Mathematics and Its Applications (8th Edition)",
    price: 24.99,
    originalPrice: 31.00,
    discount: 19,
    image: "https://m.media-amazon.com/images/I/716hbj45eOL._AC_UF1000,1000_QL80_.jpg",
    colors: ["#c8a882", "#f5f5f5"],
    liked: false,
  },
  {
    id: 6,
    brand: "B11 / New in",
    name: "Business Mathematics (5th Edition)",
    price: 15.99,
    originalPrice: null,
    discount: null,
    image: "https://www.sultanchandandsons.com/Images/BookImages/FrontImage/552%20Business%20Mathematics.jpg",
    colors: [],
    liked: false,
  },
];

// ---------------------------------------------------------------------------
// Heart Icon
// ---------------------------------------------------------------------------
const HeartIcon = ({ filled }) => (
  <svg
    viewBox="0 0 24 24"
    className="w-5 h-5 transition-all duration-200"
    fill={filled ? "#ef4444" : "none"}
    stroke={filled ? "#ef4444" : "#9ca3af"}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
  </svg>
);

// ---------------------------------------------------------------------------
// Rotated brand label (vertical text on card side)
// ---------------------------------------------------------------------------
const BrandLabel = ({ text }) => (
  <div className="absolute right-3 bottom-16 flex items-center justify-center pointer-events-none">
    <span
      className="text-[10px] text-gray-400 tracking-widest uppercase font-medium whitespace-nowrap"
      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
    >
      {text}
    </span>
  </div>
);

// ---------------------------------------------------------------------------
// Product Card
// ---------------------------------------------------------------------------
const ProductCard = ({ product, onToggleLike }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="group flex-shrink-0 w-[46vw] sm:w-[30vw] md:w-[23vw] lg:w-[22%] xl:w-[23%] snap-start cursor-pointer">
      {/* Image container */}
      <div className="relative overflow-hidden bg-gray-100 rounded-sm" style={{ aspectRatio: "3/4" }}>
        {/* Discount badge */}
        {product.discount && (
          <div className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-sm">
            -{product.discount}%
          </div>
        )}

        {/* Product image */}
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            draggable={false}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="1.5" />
              <circle cx="8.5" cy="8.5" r="1.5" strokeWidth="1.5" />
              <path d="M21 15l-5-5L5 21" strokeWidth="1.5" />
            </svg>
          </div>
        )}

        {/* Brand vertical label */}
        <BrandLabel text={product.brand} />

        {/* Wishlist button */}
        <button
          onClick={(e) => { e.stopPropagation(); onToggleLike(product.id); }}
          className="absolute bottom-2 right-2 z-10 w-8 h-8 flex items-center justify-center
                     bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-200
                     hover:scale-110 active:scale-95"
          aria-label="Add to wishlist"
        >
          <HeartIcon filled={product.liked} />
        </button>
      </div>

      {/* Product info */}
      <div className="mt-2 px-0.5">
        {/* Price row */}
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className={`text-sm sm:text-base font-bold ${product.discount ? "text-red-500" : "text-gray-900"}`}>
            US ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">
              US ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Product name */}
        <p className="text-xs sm:text-sm text-gray-700 mt-0.5 leading-snug line-clamp-2">
          {product.name}
        </p>

      </div><br />
      <button className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Shop Now
      </button>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------
export default function Math() {
  const [items, setItems] = useState(products);
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const toggleLike = (id) => {
    setItems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, liked: !p.liked } : p))
    );
  };

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  const scrollBy = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.75;
    el.scrollBy({ left: dir === "right" ? amount : -amount, behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
        .arrivals-root { font-family: 'DM Sans', sans-serif; }
        .scroll-hide::-webkit-scrollbar { display: none; }
        .scroll-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>

      <section className="arrivals-root w-full bg-white py-4 sm:py-6 px-3 sm:px-5 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 flex items-center  gap-1.5">
            <span>Mathematic</span>
          </h2>
          <button className="text-sm font-semibold text-gray-900 hover:underline underline-offset-2 transition-all">
            Shop More
          </button>
        </div>

        {/* Scroll container */}
        <div className="relative">
          {/* Left arrow */}
          {canScrollLeft && (
            <button
              onClick={() => scrollBy("left")}
              className="hidden md:flex absolute -left-4 top-[38%] -translate-y-1/2 z-20
                         w-9 h-9 items-center justify-center rounded-full
                         bg-white shadow-lg border border-gray-100 hover:shadow-xl
                         transition-all duration-200 hover:scale-105 active:scale-95"
              aria-label="Scroll left"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}

          {/* Right arrow */}
          {canScrollRight && (
            <button
              onClick={() => scrollBy("right")}
              className="hidden md:flex absolute -right-4 top-[38%] -translate-y-1/2 z-20
                         w-9 h-9 items-center justify-center rounded-full
                         bg-white shadow-lg border border-gray-100 hover:shadow-xl
                         transition-all duration-200 hover:scale-105 active:scale-95"
              aria-label="Scroll right"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          )}

          {/* Product row */}
          <div
            ref={scrollRef}
            onScroll={updateScrollState}
            className="scroll-hide flex gap-2 sm:gap-3 md:gap-4 overflow-x-auto snap-x snap-mandatory pb-2"
          >
            {items.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onToggleLike={toggleLike}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}