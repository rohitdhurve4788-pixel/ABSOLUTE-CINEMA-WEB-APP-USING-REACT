import logo from "../logo.jpg";
import { ChevronLeft, ArrowRight, ChevronRight, X } from "lucide-react";
import sublogo from "../sub-logo.jpg";
import { createContext, useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const SidebarContext = createContext({
  collapsed: false,
  onCloseMobile: () => { },
});

const Sidebar = ({ children, mobileOpen = false, onCloseMobile = () => { } }) => {
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("collapsed")) ?? false;
    } catch {
      return false;
    }
  });
  const navigate = useNavigate();

  useEffect(() => {
    try {
      localStorage.setItem("collapsed", JSON.stringify(collapsed));
    } catch {
      // ignore storage quota errors
    }
  }, [collapsed]);

  // Close mobile drawer on Escape key and lock background scroll while open
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onCloseMobile();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen, onCloseMobile]);

  // Close mobile drawer automatically if viewport widens to desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleChange = (e) => {
      if (e.matches && mobileOpen) {
        onCloseMobile();
      }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [mobileOpen, onCloseMobile]);

  // On mobile drawer, always show expanded sidebar regardless of desktop collapse state
  const isCompact = collapsed && !mobileOpen;

  return (
    <SidebarContext.Provider value={{ collapsed: isCompact, onCloseMobile }}>
      {/* Mobile / Tablet Backdrop */}
      <div
        onClick={onCloseMobile}
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
          }`}
      />

      <aside
        aria-label="Sidebar navigation"
        className={`
          fixed inset-y-0 left-0 z-50 h-dvh w-72 max-w-[85vw] shrink-0
          transform transition-all duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0 shadow-2xl shadow-black/60" : "-translate-x-full"}
          lg:sticky lg:top-0 lg:z-20 lg:h-screen lg:max-w-none lg:translate-x-0 lg:shadow-none
          ${collapsed ? "lg:w-20" : "lg:w-64 xl:w-72"}
        `}
      >
        <nav className="h-full flex flex-col bg-[#151C30] text-white border-r border-white/10 overflow-hidden">
          {/* Header */}
          <div
            className={`shrink-0 p-3 flex items-center ${isCompact ? "flex-col gap-2.5 justify-center" : "justify-between gap-2"
              }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Link
                to="/"
                onClick={onCloseMobile}
                className="shrink-0 block rounded-md overflow-hidden"
                aria-label="Absolute Cinema Home"
              >
                <img
                  className="w-10 h-10 lg:w-11 lg:h-11 object-cover"
                  src={logo}
                  alt="Absolute Cinema Logo"
                />
              </Link>

              {!isCompact && (
                <div className="min-w-0 leading-none">
                  <h1 className="text-lg xl:text-xl font-black tracking-[1px] text-white leading-tight truncate">
                    ABSOLUTE
                  </h1>
                  <h1 className="text-lg xl:text-xl font-black tracking-[1px] text-[#A78BFA] leading-tight truncate">
                    CINEMA.
                  </h1>
                  <span className="block text-[9px] tracking-[2.5px] text-gray-400 mt-1 truncate">
                    YOUR MOVIE UNIVERSE
                  </span>
                </div>
              )}
            </div>

            {/* Desktop Collapse Toggle */}
            <button
              type="button"
              onClick={() => setCollapsed((curr) => !curr)}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden lg:inline-flex shrink-0 items-center justify-center p-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-[#252D45] cursor-pointer active:scale-95 transition-colors"
            >
              {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>

            {/* Mobile Close Button */}
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="lg:hidden inline-flex shrink-0 items-center justify-center p-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-[#252D45] cursor-pointer active:scale-95 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Scrollable Body (Nav Items + Promo Card) so short viewports never clip */}
          <div className="sidebar-scroll flex-1 min-h-0 overflow-y-auto overflow-x-hidden flex flex-col">
            {/* Sidebar Items */}
            <div className="flex-1 p-3 border-t border-white/10">{children}</div>

            {/* Promo Card */}
            <div className="shrink-0 p-3 border-t border-white/10">
              <div
                className={`
                  relative overflow-hidden flex flex-col items-center
                  bg-gradient-to-br from-[#21183D] to-[#302052]
                  rounded-2xl border border-purple-400/15
                  transition-all duration-300
                  ${isCompact ? "p-2 gap-2.5" : "p-4"}
                `}
              >
                {/* Decorative Glow */}
                <div className="pointer-events-none absolute -top-10 -right-10 w-24 h-24 bg-purple-500/20 blur-2xl rounded-full" />

                {/* Logo */}
                <img
                  className={`
                    relative rounded-xl object-cover
                    border border-purple-300/30 shadow-lg
                    transition-all duration-300
                    ${isCompact ? "w-9 h-9" : "w-12 h-12 xl:w-14 xl:h-14 mb-2.5"}
                  `}
                  src={sublogo}
                  alt="Absolute Cinema Club"
                />

                {/* Expanded Content */}
                {!isCompact && (
                  <>
                    <span className="text-[10px] tracking-[3px] font-bold text-[#A78BFA] mb-2">
                      CINEMA CLUB
                    </span>

                    <h2 className="text-white text-base xl:text-lg font-bold leading-tight text-center">
                      Find Your Next
                      <span className="block text-[#A78BFA]">Favourite Movie.</span>
                    </h2>

                    <p className="text-xs text-gray-300/80 mt-2 mb-3.5 text-center">
                      Explore stories worth watching.
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        onCloseMobile();
                        navigate("/moviedetial");
                      }}
                      className="active:scale-95 group w-full flex items-center justify-center gap-2 bg-[#976DF9] hover:bg-[#A78BFA] text-white text-sm font-semibold py-2.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 cursor-pointer"
                    >
                      Explore Movies
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>
                  </>
                )}

                {/* Collapsed Content */}
                {isCompact && (
                  <button
                    type="button"
                    onClick={() => {
                      onCloseMobile();
                      navigate("/moviedetial");
                    }}
                    title="Explore Movies"
                    aria-label="Explore Movies"
                    className="relative flex items-center justify-center w-9 h-9 bg-[#976DF9] hover:bg-[#A78BFA] text-white rounded-xl transition-all duration-300 hover:scale-105 cursor-pointer"
                  >
                    <ArrowRight size={18} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </nav>
      </aside>
    </SidebarContext.Provider>
  );
};

export function SidebarItem({ icon, text, active }) {
  const { collapsed, onCloseMobile } = useContext(SidebarContext);

  return (
    <li
      onClick={onCloseMobile}
      title={collapsed ? text : undefined}
      className={`
        relative flex items-center py-2.5 my-1
        font-medium rounded-lg cursor-pointer
        transition-all duration-200 ease-in-out
        active:scale-95
        ${collapsed ? "justify-center px-2" : "px-3 gap-3"}
        ${active
          ? "bg-[#8B5CF6] text-white shadow-md shadow-purple-500/20"
          : "text-gray-300 hover:bg-[#252D45] hover:text-white"
        }
      `}
    >
      <span className="shrink-0">{icon}</span>
      {!collapsed && <span className="whitespace-nowrap truncate">{text}</span>}
    </li>
  );
}

export default Sidebar;