import React, { useState, useEffect } from "react";

const API_BASE = `${import.meta.env.VITE_API_URL}/api/users`;
console.log("API_BASE =", API_BASE);

export default function CrudUsers() {
  const [page, setPage] = useState("landing");
  const [message, setMessage] = useState("");
  const [users, setUsers] = useState([]);
  const [currentFeature, setCurrentFeature] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [signupData, setSignupData] = useState({
    username: "",
    email: "",
    password: "",
    role: "STUDENT",
  });

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
    role: "STUDENT",
  });

  const [editingUser, setEditingUser] = useState(null);
  const [editData, setEditData] = useState({
    username: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  async function fetchUsers() {
    try {
      const res = await fetch(API_BASE);
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleSignup(e) {
    e.preventDefault();
    
    // Validation
    if (!signupData.username.trim()) {
      setMessage("Error: Username is required");
      return;
    }
    if (!signupData.email.trim()) {
      setMessage("Error: Email is required");
      return;
    }
    if (!signupData.password.trim()) {
      setMessage("Error: Password is required");
      return;
    }
    if (signupData.password.length < 3) {
      setMessage("Error: Password must be at least 3 characters");
      return;
    }
    
    try {
      const res = await fetch(`${API_BASE}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupData),
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || "Signup failed");
      }

      setMessage("Signup successful! Please login.");
      setSignupData({ username: "", email: "", password: "", role: "STUDENT" });
      setPage("login");
    } catch (err) {
      setMessage("Signup error: " + err.message);
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    
    // Validation
    if (!loginData.username.trim()) {
      setMessage("Error: Username is required");
      return;
    }
    if (!loginData.password.trim()) {
      setMessage("Error: Password is required");
      return;
    }
    
    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      const text = await res.text();
      if (text !== "Login successful!") throw new Error(text || "Invalid credentials");

      setMessage("Login successful!");
      setPage("home");
      setCurrentFeature("home");
      fetchUsers();
    } catch (err) {
      setMessage("Login error: " + err.message);
    }
  }

  async function handleUpdate(e) {
    e.preventDefault();
    const id = editingUser.id;

    await fetch(`${API_BASE}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editData),
    });

    setEditingUser(null);
    fetchUsers();
  }

  async function handleDelete(id) {
    await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
    fetchUsers();
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    handleLogin(e);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    handleSignup(e);
  };

  const handleUpdateSubmit = (e) => {
    e.preventDefault();
    handleUpdate(e);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Landing */}
      {page === "landing" && (
        <div className="min-h-screen py-8 px-3 sm:px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-800 mb-3 sm:mb-4">
                Career Advisor
              </h1>
              <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-8 sm:mb-12">
                Your intelligent career companion
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <button
                  onClick={() => setPage("login")}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:bg-indigo-700 transition-all duration-300 text-sm sm:text-base"
                >
                  Login
                </button>

                <button
                  onClick={() => setPage("signup")}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-indigo-600 font-semibold rounded-lg shadow-md border-2 border-indigo-600 hover:bg-indigo-50 transition-all duration-300 text-sm sm:text-base"
                >
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Messages */}
      {message && page !== "landing" && (
        <div className="fixed top-4 left-4 right-4 max-w-2xl mx-auto bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-3 sm:p-4 rounded-lg shadow-md z-40 text-sm sm:text-base">
          {message}
        </div>
      )}

      {/* Login */}
      {page === "login" && (
        <div className="min-h-screen py-6 sm:py-8 md:py-12 px-3 sm:px-4">
          <div className="max-w-sm mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center">
                Login
              </h2>

              <div className="flex justify-center mb-6">
                <div className="inline-flex bg-gray-200 rounded-lg p-1 gap-1 flex-wrap justify-center">
                  {['STUDENT','MENTOR','ADMIN'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setLoginData({ ...loginData, role: r })}
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg focus:outline-none font-medium transition-colors text-sm sm:text-base
                        ${loginData.role === r ? 'bg-white text-purple-600 shadow' : 'text-gray-600'}`}
                    >
                      {r.charAt(0) + r.slice(1).toLowerCase()}
                    </button>
                  ))}
                </div>
              </div>

              <form className="space-y-4 sm:space-y-6" onSubmit={handleLoginSubmit}>
                <input
                  type="text"
                  placeholder="Username or Email"
                  value={loginData.username}
                  onChange={(e) =>
                    setLoginData({ ...loginData, username: e.target.value })
                  }
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 text-sm sm:text-base"
                  required
                />

                <input
                  type="password"
                  placeholder="Password"
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({ ...loginData, password: e.target.value })
                  }
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 text-sm sm:text-base"
                  required
                />

                <button className="w-full py-2 sm:py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors text-sm sm:text-base">
                  Login
                </button>
              </form>

              <button
                onClick={() => setPage("signup")}
                className="mt-4 w-full text-indigo-600 underline text-sm sm:text-base hover:text-indigo-700"
              >
                Create Account
              </button>

              <button
                onClick={() => setPage("landing")}
                className="mt-2 w-full text-gray-600 underline text-sm sm:text-base hover:text-gray-700"
              >
                ← Back
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Signup */}
      {page === "signup" && (
        <div className="min-h-screen py-6 sm:py-8 md:py-12 px-3 sm:px-4">
          <div className="max-w-sm mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center">
                Sign Up
              </h2>

              <div className="flex justify-center mb-6">
                <div className="inline-flex bg-gray-200 rounded-lg p-1 gap-1 flex-wrap justify-center">
                  {['STUDENT','MENTOR','ADMIN'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setSignupData({ ...signupData, role: r })}
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg focus:outline-none font-medium transition-colors text-sm sm:text-base
                        ${signupData.role === r ? 'bg-white text-purple-600 shadow' : 'text-gray-600'}`}
                    >
                      {r.charAt(0) + r.slice(1).toLowerCase()}
                    </button>
                  ))}
                </div>
              </div>

              <form className="space-y-4 sm:space-y-6" onSubmit={handleSignupSubmit}>
                <input
                  type="text"
                  placeholder="Username"
                  value={signupData.username}
                  onChange={(e) =>
                    setSignupData({ ...signupData, username: e.target.value })
                  }
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 text-sm sm:text-base"
                  required
                />

                <input
                  type="email"
                  placeholder="Email"
                  value={signupData.email}
                  onChange={(e) =>
                    setSignupData({ ...signupData, email: e.target.value })
                  }
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 text-sm sm:text-base"
                  required
                />

                <input
                  type="password"
                  placeholder="Password"
                  value={signupData.password}
                  onChange={(e) =>
                    setSignupData({ ...signupData, password: e.target.value })
                  }
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 text-sm sm:text-base"
                  required
                />

                <button className="w-full py-2 sm:py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors text-sm sm:text-base">
                  Sign Up
                </button>
              </form>

              <button
                onClick={() => setPage("login")}
                className="mt-4 w-full text-indigo-600 underline text-sm sm:text-base hover:text-indigo-700"
              >
                Already have an account?
              </button>

              <button
                onClick={() => setPage("landing")}
                className="mt-2 w-full text-gray-600 underline text-sm sm:text-base hover:text-gray-700"
              >
                ← Back
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Home Page with Navbar */}
      {page === "home" && (
        <div className="min-h-screen flex flex-col">
          <nav className="sticky top-0 z-50 bg-white shadow-lg">
            <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 flex justify-between items-center">
              <h1 className="text-lg sm:text-xl md:text-2xl font-extrabold text-indigo-600 truncate">Career Advisor</h1>

              <div className="hidden lg:flex gap-2 items-center">
                {['Home', 'AI Twin', 'Career Path', 'Mentor', 'Resources', 'Quiz', 'Roadmap', 'Jobs'].map((item) => (
                  <button
                    key={item}
                    onClick={() => setCurrentFeature(item === 'Home' ? 'home' : item.toLowerCase().replace(' ', '-'))}
                    className={`px-3 py-2 rounded-lg font-medium transition-all duration-300 text-sm ${
                      (item === 'Home' && currentFeature === 'home') || 
                      currentFeature === item.toLowerCase().replace(' ', '-')
                        ? 'bg-indigo-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {item}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setPage("landing");
                    setMessage("");
                  }}
                  className="px-3 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-all duration-300 text-sm"
                >
                  Logout
                </button>
              </div>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden text-gray-700 text-2xl"
              >
                ☰
              </button>
            </div>

            {mobileMenuOpen && (
              <div className="lg:hidden bg-gray-100 p-3 sm:p-4 space-y-2">
                {['Home', 'AI Twin', 'Career Path', 'Mentor', 'Resources', 'Quiz', 'Roadmap', 'Jobs'].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setCurrentFeature(item === 'Home' ? 'home' : item.toLowerCase().replace(' ', '-'));
                      setMobileMenuOpen(false);
                    }}
                    className={`block w-full text-left px-3 sm:px-4 py-2 rounded-lg font-medium transition-all text-sm ${
                      (item === 'Home' && currentFeature === 'home') || 
                      currentFeature === item.toLowerCase().replace(' ', '-')
                        ? 'bg-indigo-600 text-white'
                        : 'text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {item}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setPage("landing");
                    setMessage("");
                  }}
                  className="block w-full text-left px-3 sm:px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-all text-sm"
                >
                  Logout
                </button>
              </div>
            )}
          </nav>

          {currentFeature === "home" && (
            <div className="flex-1 py-6 sm:py-8 md:py-12 px-3 sm:px-4">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-800 mb-6 sm:mb-8 md:mb-12 text-center">
                  Discover Your Career Path
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                  {[
                    { title: 'AI Twin', desc: 'Meet your AI-powered career twin' },
                    { title: 'Career Path', desc: 'Explore personalized career paths' },
                    { title: 'Mentor Connect', desc: 'Connect with industry mentors' },
                    { title: 'Quiz', desc: 'Discover your strengths & interests' },
                    { title: 'Roadmap', desc: 'Plan your career roadmap' },
                    { title: 'Jobs', desc: 'Browse industry job opportunities' }
                  ].map((feature) => (
                    <div
                      key={feature.title}
                      onClick={() => setCurrentFeature(feature.title.toLowerCase().replace(' ', '-'))}
                      className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
                    >
                      <h3 className="text-lg sm:text-xl font-extrabold text-indigo-600 mb-2 sm:mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 text-sm sm:text-base">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentFeature === "ai-twin" && (
            <div className="flex-1 py-6 sm:py-8 md:py-12 px-3 sm:px-4">
              <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-4 sm:mb-6">AI Twin</h2>
                <p className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed">
                  Your AI-powered career twin analyzes your skills, interests, and goals to provide personalized career recommendations and guidance.
                </p>
                <div className="bg-indigo-50 rounded-lg p-4 sm:p-6">
                  <p className="text-indigo-900 text-sm sm:text-base">AI Twin is ready to assist you with career planning and development.</p>
                </div>
              </div>
            </div>
          )}

          {currentFeature === "career-path" && (
            <div className="flex-1 py-6 sm:py-8 md:py-12 px-3 sm:px-4">
              <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-4 sm:mb-6">Career Path Analyzer</h2>
                <p className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed">
                  Discover multiple career paths based on your profile and explore different options in your field of interest.
                </p>
                <div className="bg-purple-50 rounded-lg p-4 sm:p-6">
                  <p className="text-purple-900 text-sm sm:text-base">Analyze career opportunities and growth trajectories.</p>
                </div>
              </div>
            </div>
          )}

          {currentFeature === "mentor" && (
            <div className="flex-1 py-6 sm:py-8 md:py-12 px-3 sm:px-4">
              <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-4 sm:mb-6">Mentor Connect</h2>
                <p className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed">
                  Connect with experienced mentors from various industries and get guidance for your career development.
                </p>
                <div className="bg-green-50 rounded-lg p-4 sm:p-6">
                  <p className="text-green-900 text-sm sm:text-base">Browse available mentors and schedule sessions.</p>
                </div>
              </div>
            </div>
          )}

          {currentFeature === "resources" && (
            <div className="flex-1 py-6 sm:py-8 md:py-12 px-3 sm:px-4">
              <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-4 sm:mb-6">Resources</h2>
                <p className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed">
                  Access curated learning resources, articles, and tools to enhance your professional skills.
                </p>
                <div className="bg-cyan-50 rounded-lg p-4 sm:p-6">
                  <p className="text-cyan-900 text-sm sm:text-base">Explore articles, tutorials, and learning materials.</p>
                </div>
              </div>
            </div>
          )}

          {currentFeature === "quiz" && (
            <div className="flex-1 py-6 sm:py-8 md:py-12 px-3 sm:px-4">
              <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-4 sm:mb-6">Career Quiz</h2>
                <p className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed">
                  Take our interactive quiz to discover your strengths, interests, and ideal career matches.
                </p>
                <div className="bg-orange-50 rounded-lg p-4 sm:p-6">
                  <p className="text-orange-900 text-sm sm:text-base">Start the quiz to get personalized results.</p>
                </div>
              </div>
            </div>
          )}

          {currentFeature === "roadmap" && (
            <div className="flex-1 py-6 sm:py-8 md:py-12 px-3 sm:px-4">
              <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-4 sm:mb-6">Career Roadmap</h2>
                <p className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed">
                  Create and manage your personalized career roadmap with milestones, goals, and action items.
                </p>
                <div className="bg-pink-50 rounded-lg p-4 sm:p-6">
                  <p className="text-pink-900 text-sm sm:text-base">Plan your career progression with clear milestones.</p>
                </div>
              </div>
            </div>
          )}

          {currentFeature === "jobs" && (
            <div className="flex-1 py-6 sm:py-8 md:py-12 px-3 sm:px-4">
              <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-4 sm:mb-6">Job Opportunities</h2>
                <p className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed">
                  Browse job listings matched to your profile and apply to opportunities that align with your career goals.
                </p>
                <div className="bg-yellow-50 rounded-lg p-4 sm:p-6">
                  <p className="text-yellow-900 text-sm sm:text-base">Find and apply for jobs that match your skills.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Dashboard - kept for reference but not used after login */}
      {page === "dashboard" && (
        <div className="min-h-screen py-8 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold">All Users</h2>
                <button
                  onClick={() => {
                    setPage("landing");
                    setMessage("");
                  }}
                  className="px-6 py-2 bg-gray-600 text-white rounded-lg"
                >
                  Logout
                </button>
              </div>

              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="px-4 py-2">ID</th>
                    <th className="px-4 py-2">Username</th>
                    <th className="px-4 py-2">Email</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2">{u.id}</td>
                      <td className="px-4 py-2">{u.username}</td>
                      <td className="px-4 py-2">{u.email}</td>
                      <td className="px-4 py-2">
                        <button
                          onClick={() => {
                            setEditingUser(u);
                            setEditData({
                              username: u.username,
                              email: u.email,
                              password: "",
                            });
                          }}
                          className="px-3 py-1 bg-blue-500 text-white rounded mr-2"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(u.id)}
                          className="px-3 py-1 bg-red-500 text-white rounded"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {editingUser && (
                <div className="mt-8 p-6 bg-gray-100 rounded-lg">
                  <h3 className="text-xl font-bold mb-4">Edit User</h3>
                  <form className="space-y-4" onSubmit={handleUpdateSubmit}>
                    <input
                      type="text"
                      value={editData.username}
                      onChange={(e) =>
                        setEditData({ ...editData, username: e.target.value })
                      }
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                    <input
                      type="email"
                      value={editData.email}
                      onChange={(e) =>
                        setEditData({ ...editData, email: e.target.value })
                      }
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                    <input
                      type="password"
                      placeholder="New Password"
                      value={editData.password}
                      onChange={(e) =>
                        setEditData({ ...editData, password: e.target.value })
                      }
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                    <button className="w-full py-2 bg-green-600 text-white rounded-lg">
                      Save Changes
                    </button>
                    <button
                      onClick={() => setEditingUser(null)}
                      type="button"
                      className="w-full py-2 bg-gray-600 text-white rounded-lg mt-2"
                    >
                      Cancel
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
