import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [screen, setScreen] = useState("landing");
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loginInput, setLoginInput] = useState("");
  const [password, setPassword] = useState("");
  const [reviews, setReviews] = useState({});
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showTrailerModal, setShowTrailerModal] = useState(false);
  const [trailerUrl, setTrailerUrl] = useState("");
  const [showAuthOptions, setShowAuthOptions] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([
    { id: 1, name: "admin", role: "admin" },
    { id: 2, name: "guest", role: "user" },
  ]);
  const [customMovies, setCustomMovies] = useState([]);
  const [flaggedReviews, setFlaggedReviews] = useState({});
  const [adminFilter, setAdminFilter] = useState("all");

  useEffect(() => {
    if (screen !== "landing") return;

    const timer = window.setTimeout(() => {
      setScreen("auth");
    }, 1600);

    return () => window.clearTimeout(timer);
  }, [screen]);

  const categories = [
    { name: "Action", emoji: "💥" },
    { name: "Comedy", emoji: "😂" },
    { name: "Drama", emoji: "🎭" },
    { name: "Horror", emoji: "👻" },
    { name: "Sci-Fi", emoji: "🚀" },
    { name: "Romance", emoji: "💕" },
    { name: "Thriller", emoji: "😨" },
    { name: "Animation", emoji: "🎨" },
    { name: "Adventure", emoji: "🏆" },
    { name: "Fantasy", emoji: "🧙" },
  ];

  const searchMovies = async () => {
    if (!query.trim()) return;
    const res = await fetch(`https://www.omdbapi.com/?apikey=4fe0f3a9&s=${query}`);
    const data = await res.json();
    setMovies(data.Search || []);
  };

  const searchByCategory = async (category) => {
    setSelectedCategory(category);
    const res = await fetch(`https://www.omdbapi.com/?apikey=4fe0f3a9&s=${category}&type=movie`);
    const data = await res.json();
    setMovies(data.Search || []);
    setQuery(category);
  };

  const getMovieDetails = async (id) => {
    const res = await fetch(`https://www.omdbapi.com/?apikey=4fe0f3a9&i=${id}`);
    const data = await res.json();
    setSelectedMovie(data);
    setScreen("details");
  };

  const addReview = () => {
    if (!selectedMovie || !reviewText.trim() || rating === 0) return;

    const movieId = selectedMovie.imdbID;
    const newReview = {
      text: reviewText,
      rating,
      createdBy: currentUser?.name || "guest",
      createdAt: new Date().toISOString(),
    };

    setReviews((prev) => ({
      ...prev,
      [movieId]: [...(prev[movieId] || []), newReview],
    }));

    setReviewText("");
    setRating(0);
  };

  const deleteReview = (movieId, index) => {
    setReviews((prev) => {
      const movieReviews = [...(prev[movieId] || [])];
      movieReviews.splice(index, 1);
      return { ...prev, [movieId]: movieReviews };
    });
  };

  const addMovie = (title, year, poster) => {
    if (!title.trim()) return;
    setCustomMovies((prev) => [
      ...prev,
      {
        imdbID: `custom-${Date.now()}`,
        Title: title,
        Year: year || "N/A",
        Poster: poster || "https://via.placeholder.com/150x220?text=No+Image",
        custom: true,
      },
    ]);
  };

  const promoteUser = (id) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role: "admin" } : u)));
  };

  const demoteUser = (id) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role: "user" } : u)));
  };

  const removeUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    if (currentUser?.id === id) {
      setCurrentUser(null);
      setIsAdmin(false);
      setScreen("auth");
    }
  };

  const openTrailer = () => {
    if (!selectedMovie?.Title) return;

    const searchQuery = `${selectedMovie.Title} official trailer`;
    const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`;
    const youtubeEmbedUrl = `https://www.youtube.com/embed?autoplay=1&listType=search&list=${encodeURIComponent(searchQuery)}`;

    const openedWindow = window.open(youtubeSearchUrl, "_blank", "noopener,noreferrer");
    setTrailerUrl(youtubeEmbedUrl);

    if (!openedWindow) {
      setShowTrailerModal(true);
      return;
    }

    setShowTrailerModal(false);
  };

  const primaryButtonStyle = {
    padding: "12px 30px",
    fontSize: "16px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #FF6B6B, #FF8E72)",
    color: "white",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(255, 107, 107, 0.4)",
  };

  const secondaryButtonStyle = {
    padding: "10px 20px",
    fontSize: "14px",
    fontWeight: "600",
    border: "2px solid #FFD93D",
    borderRadius: "6px",
    background: "transparent",
    color: "#FFD93D",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 2px 8px rgba(255, 217, 61, 0.3)",
  };

  const enterButtonStyle = {
    padding: "15px 40px",
    fontSize: "18px",
    fontWeight: "700",
    fontFamily: '"Cormorant Garamond", "Georgia", serif',
    textTransform: "uppercase",
    border: "none",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #8A2BE2, #D66BFF)",
    color: "white",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 8px 20px rgba(138, 43, 226, 0.35)",
    letterSpacing: "2px",
  };

  const submitButtonStyle = {
    padding: "12px 25px",
    fontSize: "16px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #4CAF50, #45a049)",
    color: "white",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(76, 175, 80, 0.4)",
  };

  const backButtonStyle = {
    padding: "10px 20px",
    fontSize: "14px",
    border: "2px solid #68D8D6",
    borderRadius: "6px",
    background: "transparent",
    color: "#68D8D6",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 2px 8px rgba(104, 216, 214, 0.3)",
  };

  const trailerButtonStyle = {
    padding: "12px 30px",
    fontSize: "16px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #FF0000, #CC0000)",
    color: "white",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(255, 0, 0, 0.4)",
  };

  if (screen === "landing") {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(to right, #000000, #434343)",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h1 className="cool-title">🎬 MovieVerse</h1>
      </div>
    );
  }

  if (screen === "auth") {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(to right, #000000, #434343)",
          color: "white",
          textAlign: "center",
          paddingTop: "100px",
          paddingInline: "20px",
        }}
      >
        <h2 className="welcome-heading" style={{ fontSize: "32px", marginBottom: "10px", color: "white" }}>
          Welcome
        </h2>
        <p style={{ fontSize: "18px", marginBottom: "30px", opacity: "0.9" }}>
          Discover & Review Movies
        </p>

        <button onClick={() => setShowAuthOptions(true)} style={enterButtonStyle}>
          ✨ Enter MovieVerse ✨
        </button>

        {showAuthOptions && (
          <div style={{ display: "flex", gap: "20px", justifyContent: "center", marginTop: "35px", flexWrap: "wrap" }}>
            <button onClick={() => setScreen("home")} style={primaryButtonStyle}>
              👤 Continue as Guest
            </button>
            <button onClick={() => setScreen("login")} style={secondaryButtonStyle}>
              🔐 Login
            </button>
          </div>
        )}
      </div>
    );
  }

  if (screen === "login") {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(to right, #000000, #434343)",
          color: "white",
          textAlign: "center",
          paddingTop: "100px",
        }}
      >
        <h2 style={{ fontSize: "32px", marginBottom: "40px", color: "white" }}>🔒 Login to MovieVerse</h2>
        <input
          type="text"
          placeholder="Enter Email or Phone"
          value={loginInput}
          onChange={(e) => setLoginInput(e.target.value)}
          style={{
            display: "block",
            margin: "15px auto",
            padding: "12px 15px",
            width: "300px",
            borderRadius: "8px",
            border: "2px solid #FFD93D",
            fontSize: "16px",
            background: "#1a1a1a",
            color: "white",
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            display: "block",
            margin: "15px auto",
            padding: "12px 15px",
            width: "300px",
            borderRadius: "8px",
            border: "2px solid #FFD93D",
            fontSize: "16px",
            background: "#1a1a1a",
            color: "white",
          }}
        />
        <div style={{ marginTop: "30px", display: "flex", gap: "15px", justifyContent: "center" }}>
          <button
            onClick={() => {
              if (loginInput === "" || password === "") {
                alert("Please fill all fields");
                return;
              }

              const foundUser = users.find((u) => u.name.toLowerCase() === loginInput.toLowerCase());
              if (loginInput.toLowerCase() === "admin" && password === "admin") {
                setCurrentUser({ id: 1, name: "admin", role: "admin" });
                setIsAdmin(true);
                setScreen("admin");
                alert("Admin login successful");
              } else if (foundUser) {
                setCurrentUser(foundUser);
                setIsAdmin(foundUser.role === "admin");
                setScreen(foundUser.role === "admin" ? "admin" : "home");
                alert(`Welcome back ${foundUser.name}`);
              } else {
                const newUser = { id: Date.now(), name: loginInput, role: "user" };
                setUsers((prev) => [...prev, newUser]);
                setCurrentUser(newUser);
                setIsAdmin(false);
                setScreen("home");
                alert(`Welcome ${newUser.name}`);
              }
            }}
            style={submitButtonStyle}
          >
            ✅ Login
          </button>
          <button onClick={() => setScreen("auth")} style={backButtonStyle}>
            ⬅️ Back
          </button>
        </div>
      </div>
    );
  }

  if (screen === "home") {
    const allMovies = [...customMovies, ...movies];

    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(to right, #000000, #434343)",
          color: "white",
          padding: "20px",
        }}
      >
        <button
          onClick={() => {
            setScreen("landing");
            setShowAuthOptions(false);
            setIsAdmin(false);
            setCurrentUser(null);
          }}
          style={{ ...backButtonStyle, marginBottom: "20px" }}
        >
          🚪 Logout
        </button>
        {isAdmin && (
          <button onClick={() => setScreen("admin")} style={{ ...primaryButtonStyle, marginLeft: "15px" }}>
            🛠️ Admin Dashboard
          </button>
        )}

        <h2 style={{ fontSize: "32px", marginBottom: "30px", color: "white" }}>🎬 Browse Categories</h2>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginBottom: "40px" }}>
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => searchByCategory(cat.name)}
              style={{
                padding: "12px 20px",
                fontSize: "15px",
                fontWeight: "600",
                border: selectedCategory === cat.name ? "3px solid #FFFFFF" : "2px solid #FFD93D",
                borderRadius: "25px",
                background: selectedCategory === cat.name ? "rgba(255, 217, 61, 0.2)" : "transparent",
                color: "#FFD93D",
                cursor: "pointer",
              }}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
        </div>

        <h2 style={{ fontSize: "32px", marginBottom: "20px", color: "white" }}>🎥 Search Movies</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "30px", flexWrap: "wrap" }}>
          <input
            placeholder="Type movie name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setSelectedCategory(null)}
            style={{
              padding: "12px 15px",
              width: "300px",
              borderRadius: "8px",
              border: "2px solid #FFD93D",
              fontSize: "16px",
              background: "#1a1a1a",
              color: "white",
            }}
          />
          <button
            onClick={() => {
              setSelectedCategory(null);
              searchMovies();
            }}
            style={primaryButtonStyle}
          >
            🔍 Search
          </button>
        </div>

        {selectedCategory && (
          <div style={{ marginBottom: "20px", fontSize: "18px", color: "#FFD93D", fontWeight: "bold" }}>
            📂 Showing {selectedCategory} movies
          </div>
        )}

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", marginTop: "20px" }}>
          {allMovies.map((m) => (
            <div
              key={m.imdbID}
              onClick={() => getMovieDetails(m.imdbID)}
              style={{
                cursor: "pointer",
                margin: "15px",
                textAlign: "center",
                border: "2px solid #FFD93D",
                borderRadius: "12px",
                padding: "15px",
                boxShadow: "0 4px 10px rgba(255, 217, 61, 0.3)",
              }}
            >
              {m.Poster && m.Poster !== "N/A" && (
                <img src={m.Poster} width="120" alt={m.Title} style={{ borderRadius: "8px" }} />
              )}
              <p style={{ marginTop: "10px", maxWidth: "150px", fontSize: "14px", fontWeight: "600", color: "white" }}>
                {m.Title}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (screen === "admin") {
    const allReviews = Object.entries(reviews).flatMap(([movieId, movieReviews]) => {
      const movieTitle = [...customMovies, ...movies].find((m) => m.imdbID === movieId)?.Title || "Unknown";
      return movieReviews.map((r, index) => ({ movieId, movieTitle, index, ...r }));
    });

    const isFlagged = (movieId, index) => flaggedReviews[`${movieId}-${index}`] || false;
    const toggleFlag = (movieId, index) => {
      setFlaggedReviews((prev) => ({
        ...prev,
        [`${movieId}-${index}`]: !prev[`${movieId}-${index}`],
      }));
    };

    const filteredReviews = allReviews.filter((rev) => {
      if (adminFilter === "flagged") return isFlagged(rev.movieId, rev.index);
      if (adminFilter === "clean") return !isFlagged(rev.movieId, rev.index);
      return true;
    });

    const stats = {
      totalReviews: allReviews.length,
      flaggedCount: allReviews.filter((r) => isFlagged(r.movieId, r.index)).length,
      totalMovies: [...customMovies, ...movies].length,
      totalUsers: users.length,
    };

    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(to right, #000000, #434343)",
          color: "white",
          padding: "20px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", gap: "12px", flexWrap: "wrap" }}>
          <h1 className="cool-title" style={{ margin: 0, fontSize: "2.5rem" }}>🛠️ Admin Dashboard</h1>
          <button onClick={() => setScreen("home")} style={backButtonStyle}>
            ⬅️ Back to Home
          </button>
        </div>

        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px", marginBottom: "30px" }}>
          <div style={{ background: "rgba(255,217,61,0.1)", border: "2px solid #FFD93D", borderRadius: "10px", padding: "15px", textAlign: "center" }}>
            <p style={{ margin: 0, fontSize: "14px", color: "#FFD93D" }}>📊 Total Reviews</p>
            <p style={{ margin: "10px 0 0 0", fontSize: "28px", fontWeight: "bold", color: "white" }}>{stats.totalReviews}</p>
          </div>
          <div style={{ background: "rgba(255,0,0,0.1)", border: "2px solid #FF6B6B", borderRadius: "10px", padding: "15px", textAlign: "center" }}>
            <p style={{ margin: 0, fontSize: "14px", color: "#FF6B6B" }}>🚩 Flagged Reviews</p>
            <p style={{ margin: "10px 0 0 0", fontSize: "28px", fontWeight: "bold", color: "white" }}>{stats.flaggedCount}</p>
          </div>
          <div style={{ background: "rgba(76,175,80,0.1)", border: "2px solid #4CAF50", borderRadius: "10px", padding: "15px", textAlign: "center" }}>
            <p style={{ margin: 0, fontSize: "14px", color: "#4CAF50" }}>🎬 Total Movies</p>
            <p style={{ margin: "10px 0 0 0", fontSize: "28px", fontWeight: "bold", color: "white" }}>{stats.totalMovies}</p>
          </div>
          <div style={{ background: "rgba(102,126,234,0.1)", border: "2px solid #667eea", borderRadius: "10px", padding: "15px", textAlign: "center" }}>
            <p style={{ margin: 0, fontSize: "14px", color: "#667eea" }}>👥 Total Users</p>
            <p style={{ margin: "10px 0 0 0", fontSize: "28px", fontWeight: "bold", color: "white" }}>{stats.totalUsers}</p>
          </div>
        </section>

        <section style={{ marginBottom: "30px", padding: "20px", border: "2px solid #FFD93D", borderRadius: "12px", background: "rgba(255,217,61,0.05)" }}>
          <h3 style={{ fontSize: "24px", marginBottom: "15px", marginTop: 0, color: "#FFD93D" }}>🎬 Add New Movie</h3>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <input id="admin-title" placeholder="Title" style={{ padding: "10px", borderRadius: "8px", border: "1px solid #FFD93D", width: "200px", fontSize: "14px", background: "#1a1a1a", color: "white" }} />
            <input id="admin-year" placeholder="Year" style={{ padding: "10px", borderRadius: "8px", border: "1px solid #FFD93D", width: "120px", fontSize: "14px", background: "#1a1a1a", color: "white" }} />
            <input id="admin-poster" placeholder="Poster URL" style={{ padding: "10px", borderRadius: "8px", border: "1px solid #FFD93D", width: "280px", fontSize: "14px", background: "#1a1a1a", color: "white" }} />
            <button
              onClick={() => {
                const title = document.getElementById("admin-title").value;
                const year = document.getElementById("admin-year").value;
                const poster = document.getElementById("admin-poster").value;
                if (!title.trim()) {
                  alert("Title required");
                  return;
                }
                addMovie(title, year, poster);
                document.getElementById("admin-title").value = "";
                document.getElementById("admin-year").value = "";
                document.getElementById("admin-poster").value = "";
                alert("✅ Movie added successfully!");
              }}
              style={submitButtonStyle}
            >
              ➕ Add Movie
            </button>
          </div>
        </section>

        <section style={{ marginBottom: "30px", padding: "20px", border: "2px solid #667eea", borderRadius: "12px", background: "rgba(102,126,234,0.05)" }}>
          <h3 style={{ fontSize: "24px", marginBottom: "15px", marginTop: 0, color: "#667eea" }}>👥 Manage Users ({users.length})</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "15px" }}>
            {users.map((user) => (
              <div key={user.id} style={{ background: "rgba(102,126,234,0.1)", borderRadius: "10px", padding: "15px", border: "2px solid rgba(102,126,234,0.3)" }}>
                <p style={{ margin: "0 0 10px 0", fontSize: "16px", fontWeight: "bold", color: "white" }}>👤 {user.name}</p>
                <p style={{ margin: "0 0 12px 0", fontSize: "13px", color: "#667eea" }}>
                  Role: <b>{user.role.toUpperCase()}</b>
                </p>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <button onClick={() => promoteUser(user.id)} style={{ ...secondaryButtonStyle, flex: 1, minWidth: "70px", padding: "8px 10px", fontSize: "13px" }}>
                    📈 Promote
                  </button>
                  <button onClick={() => demoteUser(user.id)} style={{ ...secondaryButtonStyle, flex: 1, minWidth: "70px", padding: "8px 10px", fontSize: "13px" }}>
                    📉 Demote
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Remove ${user.name}?`)) {
                        removeUser(user.id);
                      }
                    }}
                    style={{ ...backButtonStyle, flex: 1, minWidth: "70px", padding: "8px 10px", fontSize: "13px" }}
                  >
                    🗑️ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ padding: "20px", border: "2px solid #FF6B6B", borderRadius: "12px", background: "rgba(255,107,107,0.05)" }}>
          <h3 style={{ fontSize: "24px", marginBottom: "15px", marginTop: 0, color: "#FF6B6B" }}>🗑️ Review Moderation ({filteredReviews.length})</h3>

          <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button onClick={() => setAdminFilter("all")} style={{ ...secondaryButtonStyle, background: adminFilter === "all" ? "rgba(255,217,61,0.3)" : "transparent", borderColor: adminFilter === "all" ? "#FFFFFF" : "#FFD93D" }}>
              📋 All ({allReviews.length})
            </button>
            <button onClick={() => setAdminFilter("flagged")} style={{ ...secondaryButtonStyle, borderColor: adminFilter === "flagged" ? "#FFFFFF" : "#FF6B6B", color: "#FF6B6B" }}>
              🚩 Flagged ({stats.flaggedCount})
            </button>
            <button onClick={() => setAdminFilter("clean")} style={{ ...secondaryButtonStyle, borderColor: adminFilter === "clean" ? "#FFFFFF" : "#4CAF50", color: "#4CAF50" }}>
              ✅ Clean ({allReviews.length - stats.flaggedCount})
            </button>
          </div>

          <div style={{ maxHeight: "600px", overflowY: "auto" }}>
            {filteredReviews.length === 0 ? (
              <p style={{ textAlign: "center", padding: "30px", color: "#999" }}>
                {adminFilter === "all" ? "No reviews yet." : `No ${adminFilter} reviews.`}
              </p>
            ) : (
              filteredReviews.map((rev) => (
                <div
                  key={`${rev.movieId}-${rev.index}`}
                  style={{
                    background: isFlagged(rev.movieId, rev.index) ? "rgba(255,107,107,0.1)" : "rgba(255,217,61,0.05)",
                    borderLeft: isFlagged(rev.movieId, rev.index) ? "4px solid #FF6B6B" : "4px solid #FFD93D",
                    borderRadius: "8px",
                    padding: "15px",
                    marginBottom: "12px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "10px", gap: "10px", flexWrap: "wrap" }}>
                    <div>
                      <p style={{ margin: "0 0 5px 0", fontSize: "15px", fontWeight: "bold", color: "#FFD93D" }}>🎬 {rev.movieTitle}</p>
                      <p style={{ margin: "0 0 5px 0", fontSize: "13px", color: "#999" }}>
                        👤 {rev.createdBy} • ⭐ {rev.rating}/5
                      </p>
                    </div>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      <button onClick={() => toggleFlag(rev.movieId, rev.index)} style={{ ...secondaryButtonStyle, borderColor: "#FF6B6B", color: "#FF6B6B" }}>
                        {isFlagged(rev.movieId, rev.index) ? "🚩 Flagged" : "🚩 Flag"}
                      </button>
                      <button onClick={() => deleteReview(rev.movieId, rev.index)} style={backButtonStyle}>
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: "14px", lineHeight: "1.5", color: "#ddd" }}>
                    "{rev.text}"
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    );
  }

  if (screen === "details" && selectedMovie) {
    const movieReviews = reviews[selectedMovie.imdbID] || [];
    const avg =
      movieReviews.length > 0
        ? (movieReviews.reduce((a, b) => a + b.rating, 0) / movieReviews.length).toFixed(1)
        : 0;

    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(to right, #000000, #434343)",
          color: "white",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <button onClick={() => setScreen("home")} style={{ ...backButtonStyle, marginBottom: "20px" }}>
          ⬅️ Back to Movies
        </button>

        <h1 style={{ fontSize: "40px", marginBottom: "10px", textShadow: "0 4px 20px rgba(0,0,0,0.7)", color: "white" }}>
          {selectedMovie.Title}
        </h1>
        <h3 style={{ fontSize: "24px", color: "#FFD93D" }}>⭐ Average Rating: {avg}/5</h3>

        {selectedMovie.Poster && selectedMovie.Poster !== "N/A" && (
          <img src={selectedMovie.Poster} width="200" alt={selectedMovie.Title} style={{ borderRadius: "12px", marginTop: "20px", boxShadow: "0 8px 30px rgba(0,0,0,0.5)" }} />
        )}

        <div style={{ marginTop: "20px", marginBottom: "30px" }}>
          <button onClick={openTrailer} style={trailerButtonStyle}>
            ▶️ Watch Trailer
          </button>
        </div>

        {showTrailerModal && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.88)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1000,
              padding: "20px",
            }}
          >
            <div
              style={{
                background: "linear-gradient(to right, #000000, #434343)",
                color: "white",
                padding: "20px",
                borderRadius: "15px",
                maxWidth: "960px",
                width: "100%",
                border: "3px solid #FFD93D",
                boxShadow: "0 0 40px rgba(255, 217, 61, 0.25)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "16px",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <h2 style={{ margin: 0, color: "#FFD93D" }}>🎬 {selectedMovie.Title} - Trailer</h2>
                <button onClick={() => setShowTrailerModal(false)} style={backButtonStyle}>
                  ✕ Close
                </button>
              </div>

              <div
                style={{
                  position: "relative",
                  width: "100%",
                  paddingTop: "56.25%",
                  borderRadius: "12px",
                  overflow: "hidden",
                  background: "#000",
                  marginBottom: "16px",
                }}
              >
                <iframe
                  src={trailerUrl}
                  title={`${selectedMovie.Title} trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    border: "none",
                  }}
                />
              </div>

              <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
                <button
                  onClick={() => window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(`${selectedMovie.Title} official trailer`)}`, "_blank", "noopener,noreferrer")}
                  style={primaryButtonStyle}
                >
                  🔗 Open on YouTube
                </button>
              </div>
            </div>
          </div>
        )}

        <div style={{ maxWidth: "700px", margin: "30px auto", textAlign: "left", background: "rgba(255,255,255,0.05)", padding: "20px", borderRadius: "12px", border: "1px solid rgba(255,217,61,0.3)" }}>
          {selectedMovie.Director && <p><b>🎬 Director:</b> {selectedMovie.Director}</p>}
          {selectedMovie.Actors && <p><b>👥 Actors:</b> {selectedMovie.Actors}</p>}
          {selectedMovie.Genre && <p><b>🎭 Genre:</b> {selectedMovie.Genre}</p>}
          {selectedMovie.Released && <p><b>📅 Release:</b> {selectedMovie.Released}</p>}
          {selectedMovie.Plot && <p><b>📖 Plot:</b> {selectedMovie.Plot}</p>}
        </div>

        <h3 style={{ marginTop: "40px", fontSize: "28px", color: "white" }}>✍️ Add Your Review</h3>
        <textarea
          placeholder="Share your thoughts about this movie..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          style={{
            width: "80%",
            maxWidth: "600px",
            padding: "15px",
            borderRadius: "8px",
            minHeight: "100px",
            marginBottom: "15px",
            fontSize: "15px",
            border: "2px solid #FFD93D",
            background: "#1a1a1a",
            color: "white",
            fontFamily: "Arial, sans-serif",
            boxSizing: "border-box",
          }}
        />

        <div style={{ marginBottom: "25px" }}>
          <p style={{ fontSize: "16px", marginBottom: "10px", color: "white" }}>Select Your Rating:</p>
          <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => setRating(star)}
                style={{ fontSize: "45px", cursor: "pointer", color: star <= rating ? "#FFD93D" : "#555" }}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        <button onClick={addReview} style={submitButtonStyle}>
          📤 Submit Review
        </button>

        <h3 style={{ marginTop: "40px", fontSize: "28px", color: "white" }}>💬 All Reviews ({movieReviews.length})</h3>
        {movieReviews.length === 0 ? (
          <p style={{ fontSize: "18px", opacity: "0.7", marginTop: "20px" }}>
            🎯 No reviews yet. Be the first to share your thoughts!
          </p>
        ) : (
          movieReviews.map((r, index) => (
            <div
              key={index}
              style={{
                border: "2px solid #FFD93D",
                borderRadius: "12px",
                margin: "15px auto",
                padding: "20px",
                maxWidth: "700px",
                textAlign: "left",
                background: "rgba(255,217,61,0.05)",
              }}
            >
              <p style={{ fontSize: "18px", marginBottom: "8px", color: "#FFD93D" }}>
                <b>⭐ Rating:</b> {r.rating}/5
              </p>
              <p style={{ fontSize: "15px", lineHeight: "1.6", color: "white" }}>
                "{r.text}"
              </p>
              {isAdmin && (
                <button onClick={() => deleteReview(selectedMovie.imdbID, index)} style={{ ...backButtonStyle, marginTop: "10px" }}>
                  🗑️ Delete Review
                </button>
              )}
            </div>
          ))
        )}
      </div>
    );
  }

  return null;
}
