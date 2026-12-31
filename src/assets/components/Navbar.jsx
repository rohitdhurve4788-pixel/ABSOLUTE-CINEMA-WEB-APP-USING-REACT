import { useEffect, useState } from "react";
import { Bell, User, Search, Menu } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import logo from "../logo.jpg";

const Navbar = ({ setmoviename, onOpenMobileMenu }) => {
  const [input, setinput] = useState("");
  const [sugession, setsugesion] = useState([]);
  const [showdropdwn, setshowdropdwn] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const navigate = useNavigate();

  useEffect(() => {
    setActiveIndex(-1);
  }, [sugession]);

  useEffect(() => {
    const inpdata = input.trim();
    if (inpdata.length < 3) {
      setsugesion([]);
      setshowdropdwn(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const responce = await axios.get("https://api.themoviedb.org/3/search/multi", {
          params: {
            api_key: import.meta.env.VITE_TMDB_API_KEY,
            query: inpdata,
          },
        });
        const filterr = (responce.data.results || [])
          .filter((item) => item.media_type === "movie" || item.media_type === "tv")
          .slice(0, 7);
        setsugesion(filterr);
        setshowdropdwn(true);
      } catch (error) {
        console.error("Suggestion fetch error:", error);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [input]);

  const handlesearch = async (e) => {
    e.preventDefault();
    const query = input.trim();
    if (!query) return;
    try {
      const res = await axios.get("https://api.themoviedb.org/3/search/multi", {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
          query,
        },
      });
      const match = (res.data.results || []).filter(
        (item) => item.media_type === "movie" || item.media_type === "tv"
      );
      if (match.length === 0) {
        toast.error(`${query} not found`);
        return;
      }
      const bestmatch = match.sort(
        (a, b) => (b.popularity || 0) - (a.popularity || 0)
      )[0];

      navigate(`/${bestmatch.media_type}/${bestmatch.id}`);
      setshowdropdwn(false);
      setsugesion([]);
      setinput("");
    } catch (error) {
      console.log("error of searching", error);
    }
  };

  const handleSelect = (item) => {
    const title = item.title || item.name;
    const type = item.media_type === "tv" ? "tv" : "movie";
    setmoviename(title);
    setshowdropdwn(false);
    setsugesion([]);
    setinput("");
    navigate(`/${type}/${item.id}`);
  };

  const handleKeyDown = (e) => {
    if (!showdropdwn || sugession.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev < sugession.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : sugession.length - 1));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      handleSelect(sugession[activeIndex]);
    } else if (e.key === "Escape") {
      setshowdropdwn(false);
      setActiveIndex(-1);
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-[#0B1020]/90 backdrop-blur-md border-b border-white/5 px-3 py-2.5 sm:px-5 sm:py-3.5 text-white">
      <div className="flex items-center justify-between gap-2 sm:gap-4">
        {/* Mobile Sidebar Toggle & Compact Brand Logo */}
        <div className="flex items-center gap-2 shrink-0 lg:hidden">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex items-center justify-center p-2 rounded-xl bg-[#151C30] hover:bg-[#252D45] border border-white/10 text-gray-200 hover:text-white cursor-pointer active:scale-95 transition-colors"
          >
            <Menu size={20} />
          </button>

          <Link
            to="/"
            className="hidden sm:block w-9 h-9 rounded-lg overflow-hidden shrink-0"
            aria-label="Absolute Cinema Home"
          >
            <img
              src={logo}
              alt="Absolute Cinema"
              className="w-full h-full object-cover"
            />
          </Link>
        </div>

        {/* Search Bar */}
        <form onSubmit={handlesearch} className="flex-1 min-w-0 max-w-2xl relative lg:mx-auto">
          <input
            onChange={(e) => setinput(e.target.value)}
            onKeyDown={handleKeyDown}
            value={input}
            onFocus={() => sugession.length > 0 && setshowdropdwn(true)}
            onBlur={() => setTimeout(() => setshowdropdwn(false), 150)}
            className="bg-[#232041] w-full text-sm sm:text-base outline-none border border-transparent focus:border-[#6754FC] hover:border-blue-500/50 transition-colors duration-300 py-2.5 sm:py-3 pl-4 sm:pl-5 pr-10 sm:pr-12 rounded-4xl placeholder:text-gray-400"
            type="text"
            placeholder="Search movie or TV show..."
          />
          <button
            type="submit"
            aria-label="Search"
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
          >
            <Search size={18} className="sm:w-5 sm:h-5" />
          </button>

          {/* Suggestions Dropdown */}
          {showdropdwn && sugession.length > 0 && (
            <ul className="sidebar-scroll absolute left-0 right-0 top-full mt-2 max-h-[65vh] overflow-y-auto bg-[#1b1a30]/95 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl z-50">
              {sugession.map((item, index) => {
                const title = item.title || item.name;
                const year = (item.release_date || item.first_air_date || "").slice(0, 4);
                const isActive = index === activeIndex;

                return (
                  <li
                    key={`${item.media_type}-${item.id}`}
                    onMouseDown={() => handleSelect(item)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`flex items-center gap-3 px-3 sm:px-4 py-2.5 cursor-pointer transition-colors border-b border-white/5 last:border-none ${isActive ? "bg-[#6754FC]/30 text-white" : "hover:bg-white/5 text-gray-200"
                      }`}
                  >
                    <img
                      src={
                        item.poster_path
                          ? `https://image.tmdb.org/t/p/w92${item.poster_path}`
                          : "https://via.placeholder.com/46x69?text=N/A"
                      }
                      alt={title}
                      className="w-9 h-12 sm:w-10 sm:h-14 object-cover rounded-md shrink-0 border border-white/10"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium truncate">{title}</p>
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-1 text-xs text-gray-400">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${item.media_type === "tv"
                              ? "bg-purple-500/20 text-purple-300"
                              : "bg-blue-500/20 text-blue-300"
                            }`}
                        >
                          {item.media_type === "tv" ? "TV Series" : "Movie"}
                        </span>
                        {year && <span>{year}</span>}
                        {item.vote_average > 0 && (
                          <span className="text-amber-400">
                            ⭐ {item.vote_average.toFixed(1)}
                          </span>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </form>

        {/* Action Buttons */}
        <div className="flex items-center gap-1 sm:gap-2 lg:gap-4 shrink-0">
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => {
              toast.dismiss();
              toast("No new notifications yet");
            }}
            className="p-2 rounded-xl hover:bg-[#252D45] text-gray-200 hover:text-white cursor-pointer active:scale-95 transition-colors"
          >
            <Bell size={20} />
          </button>

          <button
            type="button"
            aria-label="Account"
            onClick={() => {
              toast.dismiss();
              toast("User login coming soon");
            }}
            className="p-2 rounded-xl hover:bg-[#252D45] text-gray-200 hover:text-white cursor-pointer active:scale-95 transition-colors"
          >
            <User size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;