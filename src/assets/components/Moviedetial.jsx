import React, { useEffect, useState, useContext } from 'react'
import axios from 'axios'
import { Play, Plus } from 'lucide-react'
import { useParams, useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Favouritecontext from './Favouritecontext'


const Moviedetial = () => {
  const navigate = useNavigate();
  const { id } = useParams()  
  const location = useLocation()
  const mediatype = location.pathname.startsWith('/tv/') ? 'tv' : 'movie'
  const [notfound, setnotfound] = useState(false)
  const [loading, setloading] = useState(false)
  const [moviedata, setmoviedata] = useState([])
  const [actors, setactors] = useState({ cast: [] })



  const { favouritedata, togglefavourite } = useContext(Favouritecontext)

  const base = Array.isArray(moviedata) ? moviedata[0] : moviedata;
  const item = base?.detail || base;
  const type = item?.media_type || (item?.name && !item?.title ? "tv" : "movie")

  const isfavourite = Boolean(
    item?.id &&
    favouritedata.some(
      (m) => m.id === item.id && (m.media_type || "movie") === type
    )
  );

  const handletoglefavou = () => {
    if (!item?.id) return;
    togglefavourite({ ...item, media_type: type });

  };
  // const getmovies = async (name) => {
  // setloading(true)
  //   try {
  //      const search = await axios.get("https://api.themoviedb.org/3/search/multi", {
  //     params: {
  //       api_key: import.meta.env.VITE_TMDB_API_KEY,
  //       query: name,
  //     },
  //   });
  //   const matchs=search.data.results?.find(
  //     (item)=>item.media_type ==='movie'|| item.media_type==='tv'
  //   )

  // if(!matchs?.id){
  //     setmoviedata([]);
  //   setactors({ cast: [] });
  //   setnotfound(true);
  //   return 
  // }
  // setnotfound(false);

  //   const movieid = matchs.id;

  // if (!movieid) {
  //   setmoviedata([]);
  //   setactors({ cast: [] });
  //   setnotfound(true);
  //    setloading(false)
  //   return;
  // }
  // setnotfound(false);


  // const endpoint = matchs.media_type === "tv" ? "tv" : "movie"
  // const responce = await axios.get(`https://api.themoviedb.org/3/${endpoint}/${movieid}`, {
  //     params: {
  //       api_key: import.meta.env.VITE_TMDB_API_KEY,
  //       append_to_response: "credits,videos"

  //     },
  //   });
  // setmoviedata([responce.data]);
  // setactors(responce.data.credits );
  //  setloading(false)
  //   } catch (error) {
  //     console.error('Error fetching data',error);
  //     setmoviedata([]);
  //   setactors({ cast: [] });
  //   setnotfound(true);
  //      setloading(false)
  //   }



  // };






  // hour mintes director writers music movie youtube trailler  Logic
  const creator = moviedata[0]?.created_by?.map((c) => c.name).join(', ')

  const directors = moviedata[0]?.credits?.crew
    ?.filter((c) => c.job === "Director")
    .map((c) => c.name)
    .join(' , ') || creator

  const writers = moviedata[0]?.credits?.crew
    ?.filter((c) => c.job === "Writing" || c.job === "Screenplay" || c.job === 'story')
    .map((c) => c.name)
    .join(' ,  ') || creator


  const music = moviedata[0]?.credits?.crew?.find(
    (c) => c.job === "Original Music Composer"
  )?.name;


  const trailler = moviedata[0]?.videos?.results?.find(
    (v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser") || []
  )
  const opentrailer = () => {
    if (!trailler?.key) return
    console.log("clicked", trailler);
    console.log('click')
    window.open(`https://www.youtube.com/watch?v=${trailler?.key}`, "_blank");
  };


  useEffect(() => {
    if (!id) return

    const fetchhdetial = async () => {
      setmoviedata([])
      setactors({ cast: [] })
      setnotfound(false)
      setloading(true)

      try {
        const ress = await axios.get(`https://api.themoviedb.org/3/${mediatype}/${id}`,
          {
            params: {
              api_key: import.meta.env.VITE_TMDB_API_KEY,
              append_to_response: "credits,videos"
            }
          }
        )
        const credits = ress.data.credits || { cast: [], crew: [] };
        setmoviedata([ress.data]);
        setactors(credits);
        setmoviedata([ress.data])
        document.title = `${ress.data.title || ress.data.name} | Absolute Cinema`;

      } catch (error) {
        console.log('detial fetching error', error);
        setnotfound(true)
      } setloading(false)
    }
    fetchhdetial()
  }, [id, mediatype])




  if (notfound) {
    return (
      <div className="min-h-[calc(100vh-120px)] px-4 flex flex-col items-center justify-center text-white text-center">
        <h1 className="text-2xl sm:text-3xl font-bold">Movie Not Found!</h1>
        <p className="text-sm sm:text-base text-gray-400 mt-3">
          Sorry, we couldn&apos;t find the movie you&apos;re looking for.
        </p>
      </div>
    );
  }
  if (loading) {
    return (
      <div className="min-h-[calc(100vh-120px)] px-4 flex items-center justify-center text-white text-center">
        <p className="text-base sm:text-lg font-medium text-gray-300">
          Loading movie details...
        </p>
      </div>
    );
  }
  if (!moviedata.length) {
    return (
      <div className="min-h-[calc(100vh-120px)] px-4 flex items-center justify-center text-gray-400 text-center">
        Search for a movie or TV show.
      </div>
    );
  }

  return (
    <div className="p-3 sm:p-5 lg:p-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex mb-3 sm:mb-4 items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-[#232041] border border-white/15 text-sm text-gray-200 hover:bg-white/10 hover:text-white transition cursor-pointer active:scale-95"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      {/* HERO SECTION */}
      {moviedata.map((movie) => (
        <section
          key={movie.id}
          className="relative flex flex-col justify-end w-full min-h-[380px] sm:min-h-[400px] lg:min-h-[440px] pt-14 sm:pt-20 rounded-xl sm:rounded-2xl overflow-hidden bg-[#353343]"
        >
          {/* Background */}
          <img
            src={
              movie.backdrop_path
                ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
                : `https://image.tmdb.org/t/p/w1280${movie.poster_path}`
            }
            alt={movie.title || movie.name || "Movie banner"}
            className="absolute inset-0 w-full h-full object-cover object-top opacity-90"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0b1a] via-[#0d0b1a]/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0b1a]/70 to-transparent" />

          {/* Hero Content (in normal flow so tall titles never clip on mobile) */}
          <div className="relative z-10 p-4 sm:p-6 lg:p-8 flex flex-col sm:flex-row items-start sm:items-end gap-4 sm:gap-6">
            {/* Poster */}
            <div className="relative shrink-0 w-24 sm:w-32 md:w-36 lg:w-40 aspect-[2/3] rounded-xl overflow-hidden border border-white/20 shadow-2xl bg-[#211F35]">
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : "https://via.placeholder.com/500x750?text=No+Poster"
                }
                alt={movie.title || movie.name || "Movie poster"}
                className="w-full h-full object-cover object-top"
              />

              <span className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 bg-black/80 text-amber-400 text-[11px] sm:text-xs px-2 py-0.5 sm:py-1 rounded-full">
                ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
              </span>
            </div>

            {/* Movie Info */}
            <div className="text-white min-w-0 w-full pb-1">
              <h1 className="text-xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-tight break-words">
                {movie.original_title || movie.original_name || movie.name || "N/A"}
              </h1>

              {movie.tagline && (
                <p className="text-xs sm:text-sm text-slate-300 mt-2">
                  {movie.tagline}
                </p>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 sm:gap-3 mt-4 sm:mt-5">
                <button
                  type="button"
                  onClick={opentrailer}
                  disabled={!trailler?.key}
                  className="bg-[#6754FC] hover:bg-[#7969ff] disabled:opacity-50 disabled:cursor-not-allowed transition active:scale-95 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg flex items-center gap-2 text-xs sm:text-sm font-medium cursor-pointer"
                >
                  <Play size={16} />
                  Watch Trailer
                </button>

                <button
                  type="button"
                  onClick={handletoglefavou}
                  className="bg-white/10 hover:bg-white/20 transition active:scale-95 border border-white/20 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg flex items-center gap-2 text-xs sm:text-sm cursor-pointer"
                >
                  <Plus size={16} />
                  {isfavourite ? "Remove from favourite" : "Add to Favourite"}
                </button>
              </div>

              {/* Ratings */}
              <div className="flex flex-wrap items-center gap-5 sm:gap-8 mt-4 sm:mt-5">
                <div>
                  <p className="text-sm sm:text-base font-semibold text-white">
                    ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}{" "}
                    <span className="text-xs text-gray-400">/10</span>
                  </p>
                  <p className="text-xs text-gray-400">{movie.vote_count} votes</p>
                </div>

                <div>
                  <p className="text-sm sm:text-base font-semibold text-white">
                    {(movie.release_date || movie.first_air_date || "").slice(0, 4) ||
                      "N/A"}
                  </p>
                  <p className="text-xs text-gray-400">Release Year</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* MAIN DETAILS */}
      <section className="grid grid-cols-1 xl:grid-cols-[0.95fr_1.4fr] gap-6 sm:gap-8 lg:gap-10 py-5 sm:py-6 lg:py-8 px-1 sm:px-2 text-white">
        {/* LEFT SIDE - SYNOPSIS */}
        {moviedata.map((movie) => {
          const totalminute = movie.runtime || movie.episode_run_time?.[0] || 0;
          const hour = Math.floor(totalminute / 60);
          const minute = totalminute % 60;
          return (
            <div key={movie.id} className="min-w-0 flex flex-col gap-4 sm:gap-5">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold">
                  Synopsis / Storyline
                </h2>

                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mt-3 text-xs text-gray-400">
                  <span className="bg-gray-700/70 px-2 py-1 rounded-md text-white uppercase">
                    {mediatype}
                  </span>
                  <span>{totalminute ? `${hour}h ${minute}m` : "N/A"}</span>
                  <span>
                    {(movie.release_date || movie.first_air_date || "").slice(0, 4) ||
                      "N/A"}
                  </span>
                  <span>
                    {movie.genres?.slice(0, 2).map((g) => g.name).join(", ") || "N/A"}
                  </span>
                </div>
              </div>

              <p className="text-sm leading-7 text-gray-300">{movie.overview}</p>

              {/* CREW INFORMATION */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 sm:gap-y-5 pt-4 border-t border-white/10">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Director</p>
                  <p className="text-sm font-medium">{directors || "N/A"}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-400 mb-1">Writers</p>
                  <p className="text-sm font-medium">{writers || "N/A"}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-400 mb-1">Music</p>
                  <p className="text-sm font-medium">{music || "N/A"}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-400 mb-1">Language</p>
                  <p className="text-sm font-medium">
                    {movie.spoken_languages
                      ?.slice(0, 3)
                      .map((l) => l.english_name)
                      .filter(Boolean)
                      .join(", ") || "N/A"}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {/* RIGHT SIDE - CAST & CREW */}
        <div className="min-w-0">
          <h2 className="text-lg sm:text-xl font-semibold mb-4">
            Top Cast &amp; Crew
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {actors.cast?.slice(0, 10).map((per) => (
              <div
                key={per.id}
                className="flex items-center gap-3 bg-[#1b1a30] border border-white/10 rounded-xl p-2.5 min-w-0"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-full overflow-hidden bg-[#252D45] flex items-center justify-center text-xs font-bold text-gray-300">
                  {per.profile_path ? (
                    <img
                      className="w-full h-full object-cover"
                      src={`https://image.tmdb.org/t/p/w185${per.profile_path}`}
                      alt={per.name}
                    />
                  ) : (
                    <span>{per.name?.slice(0, 2).toUpperCase()}</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-semibold truncate">
                    {per.name}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">
                    {per.character}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

}
export default Moviedetial  