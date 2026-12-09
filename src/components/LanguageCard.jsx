import React from 'react'
import { Link } from 'react-router-dom'

const LanguageCard = ({language}) => {
  return (
    <Link
      to={`/movies/browse?language=${language.code}`}
           className="flex h-24 w-40 flex-col justify-center rounded-xl border border-white/10 bg-gradient-to-br from-red-950 to-[#131925] px-4 text-white transition-colors hover:border-red-400 focus-visible:ring-2 focus-visible:ring-red-400 sm:w-48"

    >
      <span lang={language.code} className="text-xl font-bold">
        {language.nativeName}
      </span>
      {language.name !== language.nativeName && (
        <span className="mt-1 text-sm text-slate-300">{language.name}</span>
      )}
    </Link>
  )
}

export default LanguageCard
