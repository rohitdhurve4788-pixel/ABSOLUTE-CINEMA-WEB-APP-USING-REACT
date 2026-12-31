import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import Favouritecontext from "./Favouritecontext";

const Trendingmovies = ({ card }) => {
  const navigate = useNavigate();
  const { favouritedata, togglefavourite } = useContext(Favouritecontext);

  const list = Array.isArray(card) ? card : [];

  const getmediatype = (item) =>
    item?.media_type || (item?.name && !item.title ? "tv" : "movie");

  const isitemfav = (item) => {
    const type = getmediatype(item);
    return Boolean(
      item?.id &&
      favouritedata.some(
        (fav) => fav.id === item.id && (fav.media_type || "movie") === type
      )
    );
  };

  const handletogfav = (e, item) => {
    e.stopPropagation();
    if (!item.id) return;
    togglefavourite({ ...item, media_type: getmediatype(item) });
  };

  const handleopendetail = (movie) => {
    const name =
      movie.title ||
      movie.name ||
      movie.original_title ||
      movie.original_name ||
      "Loading";
    document.title = `${name} | Absolute Cinema`;
    if (!movie?.id) return;
    const type =
      movie.media_type === "tv" || (!movie.title && movie.name)
        ? "tv"
        : "movie";
    navigate(`/${type}/${movie.id}`);
  };

  return (
    <section className="w-full pt-8 sm:pt-12 lg:pt-14 pb-6">
      <h1 className="text-xl sm:text-2xl font-bold text-white mb-4">
        Top 10 Trending Movies And Series
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
        {list.slice(0, 10).map((movie, index) => {
          const typ = getmediatype(movie);
          const fav = isitemfav(movie);

          return (
            <div
              key={`${typ}-${movie.id || index}`}
              className="group flex flex-col bg-[#181629] border border-white/10 rounded-2xl p-2 sm:p-3 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/50 hover:shadow-xl hover:shadow-indigo-950/40"
            >
              <div
                onClick={() => handleopendetail(movie)}
                className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-[#211F35] cursor-pointer"
              >
                <img
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                      : "https://via.placeholder.com/500x750?text=No+Poster"
                  }
                  alt={
                    movie.title ||
                    movie.name ||
                    movie.original_title ||
                    movie.original_name ||
                    "Movie Poster"
                  }
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <span className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-black/75 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] sm:text-xs font-semibold text-amber-400 backdrop-blur-sm">
                  <span>⭐</span>
                  <span>
                    {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
                  </span>
                </span>
              </div>

              <div className="mt-2.5 sm:mt-3 px-0.5 flex flex-col flex-1">
                <h1 className="truncate text-sm sm:text-base font-semibold text-white">
                  {movie.title ||
                    movie.name ||
                    movie.original_title ||
                    movie.original_name}
                </h1>

                <p className="text-xs sm:text-sm text-slate-400 mb-2.5 sm:mb-3">
                  {movie.release_date?.slice(0, 4) ||
                    movie.first_air_date?.slice(0, 4) ||
                    "TBA"}
                </p>

                <button
                  type="button"
                  onClick={(e) => handletogfav(e, movie)}
                  className="mt-auto w-full flex items-center justify-center gap-1.5 rounded-xl border border-purple-400/30 bg-purple-500/10 px-2 py-2 text-xs sm:text-sm font-medium text-purple-300 transition-all duration-300 hover:bg-purple-500 hover:text-white hover:border-purple-400 hover:shadow-lg hover:shadow-purple-500/20 active:scale-95 cursor-pointer"
                >
                  <Heart
                    size={15}
                    className={`shrink-0 ${fav ? "fill-rose-400 text-rose-400" : ""}`}
                  />
                  <span className="truncate sm:hidden">
                    {fav ? "Favourited" : "Favourite"}
                  </span>
                  <span className="hidden sm:inline truncate">
                    {fav ? "Added to Favourite" : "Add to Favourite"}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Trendingmovies;