import { useRef } from "react";
import CastCard from "./CastCard";

const CastGrid = ({ cast = [] }) =>{
  const rowRef = useRef(null);

  const scrollCast = (direction) => {
    const row = rowRef.current;
    if (!row) return;

    row.scrollBy({ left: direction * row.clientWidth });
  };

  if (cast.length === 0) return null;

  const arrowClass =
    "grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-[#131925] text-xl text-white hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400";

  return (
    <section
      aria-labelledby="top-cast-heading"
      className="mx-auto min-w-0 max-w-7xl px-4 pb-12 sm:px-6"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2
          id="top-cast-heading"
          className="border-l-4 border-red-500 pl-4 text-xl font-bold sm:text-2xl"
        >
          Top Cast
        </h2>

        {cast.length > 1 && (
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Scroll cast left"
              onClick={() => scrollCast(-1)}
              className={arrowClass}
            >
              <span aria-hidden="true">←</span>
            </button>

            <button
              type="button"
              aria-label="Scroll cast right"
              onClick={() => scrollCast(1)}
              className={arrowClass}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </div>

      <ul
        ref={rowRef}
        className="flex snap-x snap-proximity gap-3 overflow-x-auto pb-2 [scrollbar-width:none] motion-safe:scroll-smooth sm:gap-4 [&::-webkit-scrollbar]:hidden"
      >
        {cast.map((actor) => (
          <li
            key={actor.credit_id}
            className="w-32 shrink-0 snap-start sm:w-40"
          >
            <CastCard actor={actor} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default CastGrid;