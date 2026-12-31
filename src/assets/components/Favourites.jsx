import { useContext } from "react";
import Favouritecontext from "./Favouritecontext";
import { Trash } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Favourites = () => {
  const { favouritedata, togglefavourite } = useContext(Favouritecontext);
  const navigate = useNavigate();

  const handleopendetail = (movie) => {
    const type =
      movie.media_type || (!movie.title && movie.name ? "tv" : "movie");
    navigate(`/${type}/${movie.id}`);
  };

  if (favouritedata.length === 0) {
    return (
      <div className="min-h-[calc(100vh-80px)] px-4 flex items-center justify-center text-white text-center">
        <p className="text-base sm:text-lg font-medium text-gray-300">
          Favourite list is empty — add some movies or series...
        </p>
      </div>
    );
  }

  return (
    <div className="p-3 sm:p-5 lg:p-7">
      <div className="mt-1 sm:mt-2">
        <h1 className="text-xl sm:text-2xl font-bold text-white mb-4">
          Your Top Favourite Movies &amp; Series
        </h1>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
        {favouritedata.map((movie, index) => (
          <div
            key={movie.id || index}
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
                onClick={(e) => {
                  e.stopPropagation();
                  togglefavourite(movie);
                }}
                className="mt-auto w-full flex items-center justify-center gap-1.5 rounded-xl border border-purple-400/30 bg-purple-500/10 px-2 py-2 text-xs sm:text-sm font-medium text-purple-300 transition-all duration-300 hover:bg-purple-500 hover:text-white hover:border-purple-400 hover:shadow-lg hover:shadow-purple-500/20 active:scale-95 cursor-pointer"
              >
                <Trash size={15} className="shrink-0" />
                <span className="truncate sm:hidden">Remove</span>
                <span className="hidden sm:inline truncate">
                  Remove Favourite
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favourites;