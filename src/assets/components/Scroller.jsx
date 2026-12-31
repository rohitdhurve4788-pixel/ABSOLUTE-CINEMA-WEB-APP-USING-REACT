import { useEffect, useState } from "react";
import axios from "axios";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Trendingmovies from "./Trendingmovies";
import { useNavigate } from "react-router-dom";

const Scroller = () => {
  const [loading, setloading] = useState(false);
  const [crousal, setcrousal] = useState([]);
  const [card, setcard] = useState([]);
  const [current, setcurrentindex] = useState(0);
  const navigate = useNavigate();

  const getMovies = async () => {
    setloading(true);
    try {
      const response = await axios.get(
        "https://api.themoviedb.org/3/trending/all/week",
        {
          params: {
            api_key: import.meta.env.VITE_TMDB_API_KEY,
          },
        }
      );
      const mixedData = (response.data?.results || []).filter(
        (item) => item.media_type === "movie" || item.media_type === "tv"
      );
      setcrousal(mixedData.slice(0, 8));
      setcard(mixedData);
    } catch (error) {
      console.log("fail to fetch populr content", error);
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    getMovies();
  }, []);

  useEffect(() => {
    if (crousal.length === 0) return;
    const timer = setInterval(() => {
      setcurrentindex((prev) => (prev + 1) % crousal.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [crousal]);

  const next = () => {
    if (crousal.length === 0) return;
    setcurrentindex((prev) => (prev + 1) % crousal.length);
  };
  const prev = () => {
    if (crousal.length === 0) return;
    setcurrentindex((prev) => (prev - 1 + crousal.length) % crousal.length);
  };

  const handleopendetial = (item) => {
    if (!item?.id) return;
    const type =
      item.media_type === "tv" || (!item.title && item.name) ? "tv" : "movie";
    navigate(`/${type}/${item.id}`);
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-80px)] px-4 flex items-center justify-center text-white text-center">
        <p className="text-base sm:text-lg font-medium text-gray-300">
          Loading content for you...
        </p>
      </div>
    );
  }

  return (
    <div className="p-3 sm:p-5 lg:p-6">
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
        Trending This Week
      </h2>

      <div className="relative overflow-hidden w-full h-[240px] sm:h-[340px] md:h-[420px] lg:h-[480px] xl:h-[520px] rounded-xl sm:rounded-2xl bg-[#151C30]">
        {crousal.map((movie, key) => {
          const isActive = key === current;
          return (
            <div
              key={movie.id}
              onClick={() => isActive && handleopendetial(movie)}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out cursor-pointer ${isActive
                  ? "opacity-100 z-10 pointer-events-auto"
                  : "opacity-0 z-0 pointer-events-none"
                }`}
            >
              <img
                src={`https://image.tmdb.org/t/p/w1280${movie.backdrop_path || movie.poster_path}`}
                className="w-full h-full object-cover object-top pointer-events-none"
                alt={movie.title || movie.name || "Trending title"}
              />

              {/* Bottom readability gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1020]/90 via-[#0B1020]/25 to-transparent" />

              <h1 className="pointer-events-none absolute bottom-7 sm:bottom-9 left-1/2 -translate-x-1/2 z-20 w-[86%] max-w-3xl text-center text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white drop-shadow-lg line-clamp-2">
                {movie.title ||
                  movie.name ||
                  movie.original_title ||
                  movie.original_name}
              </h1>
            </div>
          );
        })}

        {crousal.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full bg-black/55 hover:bg-black/80 text-white cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" strokeWidth={2.5} />
            </button>

            <button
              type="button"
              aria-label="Next slide"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full bg-black/55 hover:bg-black/80 text-white cursor-pointer transition-colors"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" strokeWidth={2.5} />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-2.5 sm:bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2">
              {crousal.map((movie, idx) => (
                <button
                  key={movie.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setcurrentindex(idx);
                  }}
                  className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 cursor-pointer ${idx === current
                      ? "w-5 sm:w-6 bg-[#A78BFA]"
                      : "w-1.5 sm:w-2 bg-white/45 hover:bg-white/75"
                    }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <Trendingmovies card={card} />
    </div>
  );
};

export default Scroller;