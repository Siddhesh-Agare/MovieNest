import React from 'react'
import LanguageCard from './LanguageCard';
import { useRef } from "react";

const LanguageGrid = () => {
   const languages = [
  {
    code: "hi",
    name: "Hindi",
    nativeName: "हिन्दी",
    theme: "from-rose-900 to-rose-950 hover:border-rose-400",
  },
  {
    code: "mr",
    name: "Marathi",
    nativeName: "मराठी",
    theme: "from-orange-700 via-orange-800 to-orange-950 hover:border-orange-300",
  },
  {
    code: "ta",
    name: "Tamil",
    nativeName: "தமிழ்",
    theme: "from-violet-900 to-violet-950 hover:border-violet-400",
  },
  {
    code: "te",
    name: "Telugu",
    nativeName: "తెలుగు",
    theme: "from-teal-900 to-teal-950 hover:border-teal-400",
  },
  {
    code: "ml",
    name: "Malayalam",
    nativeName: "മലയാളം",
    theme: "from-emerald-900 to-emerald-950 hover:border-emerald-400",
  },
  {
    code: "en",
    name: "English",
    nativeName: "English",
    theme: "from-blue-900 to-blue-950 hover:border-blue-400",
  },
  { 
    code: "kn", 
    name: "Kannada", 
    nativeName: "ಕನ್ನಡ", 
    theme: "from-amber-800 to-amber-950 hover:border-amber-400" 
  },
  { 
    code: "bn", 
    name: "Bengali", 
    nativeName: "বাংলা", 
    theme: "from-indigo-800 to-indigo-950 hover:border-indigo-400" 
  },
  { 
    code: "pa", 
    name: "Punjabi", 
    nativeName: "ਪੰਜਾਬੀ", 
    theme: "from-fuchsia-800 to-fuchsia-950 hover:border-fuchsia-400" 
  },
  { 
    code: "gu", 
    name: "Gujarati",
    nativeName: "ગુજરાતી", 
    theme: "from-cyan-800 to-cyan-950 hover:border-cyan-400" },
  { 
    code: "or", 
    name: "Odia", 
    nativeName: "ଓଡ଼ିଆ", 
    theme: "from-red-800 to-red-950 hover:border-red-400" 
  },
  { 
    code: "as", 
    name: "Assamese",
    nativeName: "অসমীয়া", 
    theme: "from-green-800 to-green-950 hover:border-green-400" 
  },
  { 
    code: "ur", 
    name: "Urdu", 
    nativeName: "اردو", 
    theme: "from-sky-800 to-sky-950 hover:border-sky-400" 
  },
];

    const rowRef = useRef(null);
        
          const scrollMovies = (direction) => {
            const row = rowRef.current;
            if (!row) return;
        
            row.scrollBy({ left: direction * row.clientWidth });
          };
        
          const arrowClass =
            "grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-[#131925] text-xl text-white hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500";
  return (
     <section className="min-w-0" aria-labelledby="language-heading">
  <div className="mb-4 flex items-center justify-between gap-3">
    <h2
      id="language-heading"
      className="border-l-4 border-red-500 pl-3 text-xl font-bold sm:text-2xl"
    >
      Browse by Language
    </h2>

    <div className="flex shrink-0 gap-2">
      <button
        type="button"
        aria-label="Scroll languages left"
        aria-controls="language-row"
        onClick={() => scrollMovies(-1)}
        className={arrowClass}
      >
        <span aria-hidden="true">←</span>
      </button>

      <button
        type="button"
        aria-label="Scroll languages right"
        aria-controls="language-row"
        onClick={() => scrollMovies(1)}
        className={arrowClass}
      >
        <span aria-hidden="true">→</span>
      </button>
    </div>
  </div>

  <ul
    id="language-row"
    ref={rowRef}
    className="flex snap-x snap-proximity gap-3 overflow-x-auto px-1 pb-3 pt-1 [scrollbar-width:none] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
  >
    {languages.map((language) => (
      <li
        key={language.code}
        className="w-[calc(40%_-_0.6rem)] min-w-0 shrink-0 snap-start sm:w-48"
      >
        <LanguageCard language={language} />
      </li>
    ))}
  </ul>
</section>
  )
}

export default LanguageGrid
