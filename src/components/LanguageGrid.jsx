import React from 'react'
import LanguageCard from './LanguageCard';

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
