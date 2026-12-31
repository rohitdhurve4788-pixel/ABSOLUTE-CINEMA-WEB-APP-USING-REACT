
import { useState } from "react";
import Moviedetial from "./assets/components/Moviedetial";
import Navbar from "./assets/components/Navbar";
import Scroller from "./assets/components/Scroller";
import { Link, useLocation, Routes, Route } from "react-router-dom";
import Sidebar, { SidebarItem } from "./assets/components/Sidebar";
import { Home, Heart } from "lucide-react";
import Favourites from "./assets/components/Favourites";

const App = () => {
  const { pathname } = useLocation();
  const [, setmoviename] = useState("");
  // Track which route opened the drawer so navigating away automatically closes it
  const [mobileMenuPath, setMobileMenuPath] = useState(null);
  const mobileMenuOpen = mobileMenuPath === pathname;

  return (
    <div className="flex min-h-screen w-full bg-[#0B1020] overflow-x-clip">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuPath(null)}
      >
        <ul className="space-y-1">
          <Link to="/">
            <SidebarItem
              icon={<Home size={20} />}
              text="Home"
              active={pathname === "/"}
            />
          </Link>
          <Link to="/favourites">
            <SidebarItem
              icon={<Heart size={20} />}
              text="Favourites"
              active={pathname === "/favourites"}
            />
          </Link>
        </ul>
      </Sidebar>

      <div className="flex-1 min-w-0 flex flex-col">
        <Navbar
          setmoviename={setmoviename}
          onOpenMobileMenu={() => setMobileMenuPath(pathname)}
        />
        <main className="flex-1 min-w-0">
          <Routes>
            <Route path="/" element={<Scroller />} />
            <Route path="/favourites" element={<Favourites />} />
            <Route path="/movie/:id" element={<Moviedetial />} />
            <Route path="/moviedetial" element={<Moviedetial />} />
            <Route path="/tv/:id" element={<Moviedetial />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;