import React from 'react'
import LanguageCard from './LanguageCard';

const LanguageGrid = () => {
    const languages = [
        { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
        { code: "mr", name: "Marathi", nativeName: "मराठी" },
        { code: "ta", name: "Tamil", nativeName: "தமிழ்" },
        { code: "te", name: "Telugu", nativeName: "తెలుగు" },
        { code: "ml", name: "Malayalam", nativeName: "മലയാളം" },
        { code: "en", name: "English", nativeName: "English" },
    ];
  return (
     <section className="min-w-0" aria-labelledby="language-heading">
      <h2
        id="language-heading"
        className="w-[calc(40%_-_0.6rem)] min-w-0 shrink-0 snap-start sm:w-48"
      >
        Browse by Language
      </h2>

      <ul className="flex snap-x snap-proximity gap-3 overflow-x-auto px-1 pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {languages.map((language) => (
          <li key={language.code} className="shrink-0 snap-start">
            <LanguageCard language={language} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default LanguageGrid
