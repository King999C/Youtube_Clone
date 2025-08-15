import { useEffect, useState } from "react";
import { Bell, CircleUser, Menu, Mic, Search, Video } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useMutation } from "@tanstack/react-query";
import { findBycategory, findBySearch, handleAuth } from "../api/mock.js";
import { updateVideos } from "../redux/videosSlice.js";
import { setUser } from "../redux/userSlice.js";
import "./Header.css";

const navIcons = [
  { id: 1, label: "Home", img: "https://img.icons8.com/ios-glyphs/30/FFFFFF/home.png", path: "/" },
  { id: 2, label: "Shorts", img: "https://img.icons8.com/ios-filled/50/FFFFFF/video-clip.png", path: "/shorts" },
  { id: 3, label: "Subscriptions", img: "https://img.icons8.com/ios-glyphs/30/FFFFFF/video-playlist.png", path: "/subscriptions" },
  { id: 4, label: "You", img: "https://img.icons8.com/ios/50/FFFFFF/user-male-circle--v1.png", path: "/profile" },
];

export default function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = useSelector((state) => state.user.userInfo);

  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [searchField, setSearchField] = useState({ search: "" });

  const { mutate: runSearch } = useMutation({
    mutationFn: (query) => findBySearch({ search: query }),
    onSuccess: (response) => dispatch(updateVideos(response)),
    onError: (error) => console.error("Search failed:", error),
  });

  useEffect(() => {
    (async () => {
      const res = await handleAuth();
      dispatch(setUser(res));
    })();
  }, [dispatch]);

  const onInputChange = (e) => {
    setSearchField({ ...searchField, [e.target.name]: e.target.value });
  };

  const onSearchClick = () => {
    if (searchField.search.trim()) runSearch(searchField.search);
  };

  return (
    <>
      <header className="header">
        {/* Left Section */}
        <div className="header-left">
          <button
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="menu-button"
          >
            <Menu size={24} />
          </button>
          <span
            className="logo"
            onClick={() => navigate("/")}
          >
            <img 
              src="/icons8-youtube-shorts-50.png" 
                  alt="YouTube Logo" 
                  className="logo-image"
                />
             <span className="logo-red">YouTube</span>
          </span>
        </div>

        {/* Search Bar */}
        <div className="header-search">
          <div className="search-box">
            <input
              type="text"
              name="search"
              value={searchField.search}
              onChange={onInputChange}
              placeholder="Search"
              className="search-input"
            />
            <button onClick={onSearchClick} className="search-btn">
              <Search size={20} />
            </button>
          </div>
          <button className="mic-btn">
            <Mic size={20} />
          </button>
        </div>

        {/* Right Section */}
        <div className="header-right">
          {currentUser?.success ? <UserMenu /> : <SignInButton />}
        </div>
      </header>

      {/* Category Filter & Sidebar */}
      {location.pathname === "/" && <CategoryFilter />}
      <Sidebar expanded={isSidebarOpen} closeMenu={() => setSidebarOpen(false)} />
    </>
  );
}

/* ---------- Category Filter ---------- */
function CategoryFilter() {
  const dispatch = useDispatch();
  const videoList = useSelector((state) => state.youtubeSlice.videosList);

  const [tabs, setTabs] = useState([]);
  const [selectedTab, setSelectedTab] = useState("all");

  const { mutate: fetchByCategory } = useMutation({
    mutationFn: (cat) => findBycategory({ category: cat }),
    onSuccess: (res) => dispatch(updateVideos(res.data)),
  });

  useEffect(() => {
    fetchByCategory("all");
  }, []);

  useEffect(() => {
    if (tabs.length === 0 && videoList.length > 0) {
      const categories = [...new Set(videoList.map(v => v.category).filter(Boolean))];
      setTabs(["all", ...categories]);
    }
  }, [videoList]);

  return (
    <nav className="category-filter">
      <ul className="category-list">
        {tabs.map((tab) => (
          <li
            key={tab}
            onClick={() => {
              setSelectedTab(tab);
              fetchByCategory(tab);
            }}
            className={`category-item ${selectedTab === tab ? "active" : ""}`}
          >
            {tab}
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ---------- Sidebar ---------- */
function Sidebar({ expanded, closeMenu }) {
  return (
    <aside className={`sidebar ${expanded ? "expanded" : ""}`}>
      <nav className="sidebar-nav">
        {navIcons.map((icon) => (
          <SidebarItem key={icon.id} expanded={expanded} data={icon} />
        ))}
      </nav>
      <button onClick={closeMenu} className="sidebar-close">
        ✕
      </button>
    </aside>
  );
}

function SidebarItem({ expanded, data }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(data.path)}
      className={`sidebar-item ${expanded ? "expanded" : ""}`}
    >
      <img src={data.img} alt={data.label} className="sidebar-icon" />
      <span className="sidebar-label">{data.label}</span>
    </div>
  );
}

/* ---------- Auth Buttons ---------- */
function SignInButton() {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate("/signin")}
      className="signin-btn"
    >
      <CircleUser size={20} />
      <span>Sign in</span>
    </button>
  );
}

function UserMenu() {
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear("authToken");
    window.location.reload();
  };

  return (
    <div className="user-menu">
      <span className="user-icon">
        <Video size={30} />
      </span>
      <span className="user-icon">
        <Bell size={28} />
      </span>
      <img
        onClick={() => setDropdownVisible(!dropdownVisible)}
        src="https://img.icons8.com/?size=100&id=bOXN3AZhMCek&format=png&color=000000"
        alt="User Avatar"
        className="user-avatar"
      />

      <div className={`user-dropdown ${dropdownVisible ? "show" : ""}`}>
        <p className="dropdown-name">Guest</p>
        <p className="dropdown-email">guest@example.com</p>
        <div className="dropdown-actions">
          <button onClick={logout} className="dropdown-btn">Logout</button>
          <button onClick={() => navigate("/profile")} className="dropdown-btn">Profile</button>
        </div>
      </div>
    </div>
  );
}
