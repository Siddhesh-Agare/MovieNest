import React from 'react'
import LanguageCard from './LanguageCard';

const LanguageGrid = () => {
   const languages = [
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", theme: "from-[#873952] hover:border-rose-400" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", theme: "from-[#a8430e] hover:border-orange-300" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", theme: "from-[#654591] hover:border-violet-400" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", theme: "from-[#256a70] hover:border-teal-400" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം", theme: "from-[#2b6b4f] hover:border-emerald-400" },
  { code: "en", name: "English", nativeName: "English", theme: "from-[#345d91] hover:border-blue-400" },
];
  return (
     <section className="min-w-0" aria-labelledby="language-heading">
      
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
