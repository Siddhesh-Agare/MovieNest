import React from 'react'
import { getPosterUrl } from "../utils/constants";

const CastCard = ({actor}) => {
   return (
    <article className="h-full overflow-hidden rounded-xl border border-white/10 bg-[#131925] text-white">
      <div className="aspect-[2/3] bg-slate-800">
        {actor.profile_path ? (
          <img
            src={getPosterUrl(actor.profile_path)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full place-items-center px-2 text-center text-xs text-slate-300">
            Photo unavailable
          </div>
        )}
      </div>

      <div className="p-3">
        <h3 className="text-sm font-semibold">{actor.name}</h3>
        {actor.character && (
          <p className="mt-1 text-xs text-slate-400">{actor.character}</p>
        )}
      </div>
    </article>
  );
}

export default CastCard
