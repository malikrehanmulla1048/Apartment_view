import { useCallback, useEffect, useState } from "react";
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation
} from "react-router-dom";
import { getCurrentUser, logout as clearSession } from "./auth";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { fetchAllData, insertRecord, updateRecord } from "./dataService";
import Login from "./pages/Login";
import Register from "./pages/Register";

function ProtectedRoute({ user, children, allowedRoles }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function Dashboard({ residents, requests, notices, bookings }) {
  const pending = requests.filter(r => r.status === "Pending").length;

  return (
    <div className="page">
      <h1>Apartment Dashboard</h1>
      <p>Welcome to your community management portal.</p>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Residents</h3>
          <h1>{residents.length}</h1>
        </div>

        <div className="stat-card">
          <h3>Maintenance Requests</h3>
          <h1>{requests.length}</h1>
        </div>

        <div className="stat-card">
          <h3>Pending Complaints</h3>
          <h1>{pending}</h1>
        </div>

        <div className="stat-card">
          <h3>Facility Bookings</h3>
          <h1>{bookings.length}</h1>
        </div>
      </div>

      <section className="showcase-grid" aria-label="Community showcase">
        <div className="showcase-card">
          <img
            src="/housing-exterior.jpg"
            alt="Sunset Vista Apartment Residences"
            loading="lazy"
          />
          <div className="showcase-overlay">
            <span className="showcase-tag">Residences</span>
            <h3>Modern Living</h3>
          </div>
        </div>

        <div className="showcase-card">
          <img
            src="/housing-pool.jpg"
            alt="Apartment Swimming Pool Deck"
            loading="lazy"
          />
          <div className="showcase-overlay">
            <span className="showcase-tag">Amenities</span>
            <h3>Swimming Pool</h3>
          </div>
        </div>
      </section>

      <section className="panel">
        <h2>Latest Notices</h2>
        {notices.slice(0, 3).map(n => (
          <div className="notice-item" key={n.id}>
            <h3>{n.title}</h3>
            <p>{n.message}</p>
          </div>
        ))}
        {notices.length === 0 && <p>No notices available.</p>}
        <Link to="/notices">View all notices →</Link>
      </section>
    </div>
  );
}

function Residents({ residents, refresh }) {
  const [feedback, setFeedback] = useState(null);

  async function addResident(e) {
    e.preventDefault();
    setFeedback(null);

    const form = new FormData(e.target);

    const { error } = await insertRecord("residents", {
      name: String(form.get("name") || "").trim(),
      apartment_no: String(form.get("apartment_no") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      email: String(form.get("email") || "").trim()
    });

    if (error) {
      setFeedback({ type: "error", text: error });
      return;
    }

    setFeedback({ type: "success", text: "Resident added successfully!" });
    e.target.reset();
    refresh();
  }

  return (
    <div className="page">
      <h1>Resident Management</h1>

      <div className="panel">
        <h2>Add New Resident</h2>

        <form onSubmit={addResident} className="form">
          <input name="name" placeholder="Resident Name" required />
          <input name="apartment_no" placeholder="Apartment Number" required />
          <input name="phone" placeholder="Phone Number" required />
          <input name="email" type="email" placeholder="Email Address" required />
          {feedback && (
            <p className={feedback.type === "error" ? "error-message" : "success-message"}>
              {feedback.text}
            </p>
          )}
          <button type="submit">Add Resident</button>
        </form>
      </div>

      <div className="panel">
        <h2>Registered Residents</h2>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Apartment</th>
                <th>Phone</th>
                <th>Email</th>
              </tr>
            </thead>

            <tbody>
              {residents.map(r => (
                <tr key={r.id}>
                  <td>{r.name}</td>
                  <td>{r.apartment_no}</td>
                  <td>{r.phone}</td>
                  <td>{r.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {residents.length === 0 && <p>No residents registered yet.</p>}
      </div>
    </div>
  );
}

function Maintenance({ user, requests, refresh }) {
  const [feedback, setFeedback] = useState(null);

  async function submitRequest(e) {
    e.preventDefault();
    setFeedback(null);

    const form = new FormData(e.target);

    const { error } = await insertRecord("maintenance_requests", {
      resident_name: String(form.get("resident_name") || "").trim(),
      apartment_no: String(form.get("apartment_no") || "").trim(),
      title: String(form.get("title") || "").trim(),
      description: String(form.get("description") || "").trim(),
      status: "Pending"
    });

    if (error) {
      setFeedback({ type: "error", text: error });
      return;
    }

    setFeedback({ type: "success", text: "Maintenance request submitted!" });
    e.target.reset();
    refresh();
  }

  async function updateStatus(id, status) {
    const { error } = await updateRecord("maintenance_requests", id, { status });

    if (error) {
      setFeedback({ type: "error", text: error });
      return;
    }

    refresh();
  }

  return (
    <div className="page">
      <h1>Maintenance Requests</h1>

      <div className="panel">
        <h2>Submit a Complaint</h2>

        <form onSubmit={submitRequest} className="form">
          <input
            name="resident_name"
            placeholder="Your Name"
            defaultValue={user?.name || ""}
            required
          />
          <input name="apartment_no" placeholder="Apartment Number" required />
          <input name="title" placeholder="Complaint Title" required />
          <textarea name="description" placeholder="Describe your issue" required />
          {feedback && (
            <p className={feedback.type === "error" ? "error-message" : "success-message"}>
              {feedback.text}
            </p>
          )}
          <button type="submit">Submit Request</button>
        </form>
      </div>

      <div className="panel">
        <h2>All Maintenance Requests</h2>

        {requests.map(r => (
          <div className="request-card" key={r.id}>
            <h3>{r.title}</h3>
            <p>{r.description}</p>
            <p><strong>Resident:</strong> {r.resident_name}</p>
            <p><strong>Apartment:</strong> {r.apartment_no}</p>

            {user?.role === "admin" ? (
              <div>
                <label htmlFor={`status-${r.id}`}>Status: </label>
                <select
                  id={`status-${r.id}`}
                  value={r.status || "Pending"}
                  onChange={e => updateStatus(r.id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
            ) : (
              <p>
                <strong>Status:</strong>{" "}
                <span className="status-badge">{r.status || "Pending"}</span>
              </p>
            )}
          </div>
        ))}

        {requests.length === 0 && <p>No maintenance requests yet.</p>}
      </div>
    </div>
  );
}

function Notices({ user, notices, refresh }) {
  const [feedback, setFeedback] = useState(null);

  async function addNotice(e) {
    e.preventDefault();
    setFeedback(null);

    const form = new FormData(e.target);

    const { error } = await insertRecord("notices", {
      title: String(form.get("title") || "").trim(),
      message: String(form.get("message") || "").trim()
    });

    if (error) {
      setFeedback({ type: "error", text: error });
      return;
    }

    setFeedback({ type: "success", text: "Notice published!" });
    e.target.reset();
    refresh();
  }

  return (
    <div className="page">
      <h1>Community Notices</h1>

      {user?.role === "admin" && (
        <div className="panel">
          <h2>Publish a Notice</h2>

          <form onSubmit={addNotice} className="form">
            <input name="title" placeholder="Notice Title" required />
            <textarea name="message" placeholder="Write your announcement" required />
            {feedback && (
              <p className={feedback.type === "error" ? "error-message" : "success-message"}>
                {feedback.text}
              </p>
            )}
            <button type="submit">Publish Notice</button>
          </form>
        </div>
      )}

      <div className="notice-grid">
        {notices.map(n => (
          <div className="panel" key={n.id}>
            <h2>{n.title}</h2>
            <p>{n.message}</p>
            {n.created_at && (
              <small>{new Date(n.created_at).toLocaleString()}</small>
            )}
          </div>
        ))}

        {notices.length === 0 && <p>No notices published yet.</p>}
      </div>
    </div>
  );
}

function Facilities({ user, bookings, refresh }) {
  const [today] = useState(() => new Date().toLocaleDateString("en-CA"));
  const [feedback, setFeedback] = useState(null);

  async function bookFacility(e) {
    e.preventDefault();
    setFeedback(null);

    const form = new FormData(e.target);

    const { error } = await insertRecord("facility_bookings", {
      resident_name: String(form.get("resident_name") || "").trim(),
      apartment_no: String(form.get("apartment_no") || "").trim(),
      facility: form.get("facility"),
      booking_date: form.get("booking_date"),
      time_slot: form.get("time_slot")
    });

    if (error) {
      setFeedback({ type: "error", text: error });
      return;
    }

    setFeedback({ type: "success", text: "Facility booked successfully!" });
    e.target.reset();
    refresh();
  }

  return (
    <div className="page">
      <h1>Facility Booking</h1>

      <section className="showcase-grid" aria-label="Facility highlights">
        <div className="showcase-card">
          <img
            src="/housing-pool.jpg"
            alt="Resort Swimming Pool"
            loading="lazy"
          />
          <div className="showcase-overlay">
            <span className="showcase-tag">Poolside</span>
            <h3>Swimming Pool</h3>
          </div>
        </div>

        <div className="showcase-card">
          <img
            src="/housing-exterior.jpg"
            alt="Clubhouse & Courtyard"
            loading="lazy"
          />
          <div className="showcase-overlay">
            <span className="showcase-tag">Community</span>
            <h3>Clubhouse &amp; Grounds</h3>
          </div>
        </div>
      </section>

      <div className="panel">
        <h2>Book a Community Facility</h2>

        <form onSubmit={bookFacility} className="form">
          <input
            name="resident_name"
            placeholder="Your Name"
            defaultValue={user?.name || ""}
            required
          />
          <input name="apartment_no" placeholder="Apartment Number" required />

          <select name="facility" required defaultValue="">
            <option value="" disabled>Select Facility</option>
            <option value="Clubhouse">Clubhouse</option>
            <option value="Gym">Gym</option>
            <option value="Swimming Pool">Swimming Pool</option>
            <option value="Party Hall">Party Hall</option>
            <option value="Badminton Court">Badminton Court</option>
          </select>

          <input
            name="booking_date"
            type="date"
            min={today}
            required
          />

          <select name="time_slot" required defaultValue="">
            <option value="" disabled>Select Time Slot</option>
            <option>Morning (6 AM - 10 AM)</option>
            <option>Afternoon (12 PM - 4 PM)</option>
            <option>Evening (5 PM - 9 PM)</option>
          </select>

          {feedback && (
            <p className={feedback.type === "error" ? "error-message" : "success-message"}>
              {feedback.text}
            </p>
          )}

          <button type="submit">Confirm Booking</button>
        </form>
      </div>

      <div className="panel">
        <h2>Facility Bookings</h2>

        {bookings.map(b => (
          <div className="request-card" key={b.id}>
            <h3>{b.facility}</h3>
            <p><strong>Resident:</strong> {b.resident_name}</p>
            <p><strong>Apartment:</strong> {b.apartment_no}</p>
            <p><strong>Date:</strong> {b.booking_date}</p>
            <p><strong>Time:</strong> {b.time_slot}</p>
          </div>
        ))}

        {bookings.length === 0 && <p>No facility bookings yet.</p>}
      </div>
    </div>
  );
}

function AppContent({
  user,
  residents,
  requests,
  notices,
  bookings,
  storageMode,
  storageNotice,
  bannerDismissed,
  onDismissBanner,
  onLogin,
  onLogout,
  refresh
}) {
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  function handleToggleSidebar() {
    if (window.innerWidth <= 860) {
      setMobileSidebarOpen(prev => !prev);
    } else {
      setSidebarCollapsed(prev => !prev);
    }
  }

  return (
    <div className="app-shell">
      <Navbar
        user={user}
        sidebarOpen={mobileSidebarOpen || !sidebarCollapsed}
        onToggleSidebar={handleToggleSidebar}
      />

      <div className={`workspace-layout ${user ? "has-sidebar" : ""} ${sidebarCollapsed ? "sidebar-collapsed" : ""}`}>
        <Sidebar
          user={user}
          collapsed={sidebarCollapsed}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          onLogout={onLogout}
        />

        <div className="content-area">
          {user && storageMode === "local" && !bannerDismissed && (
            <div className="storage-banner" role="status">
              <span>
                Running in local browser storage mode ({storageNotice || "Supabase unavailable"}).
                Run <code>supabase-setup.sql</code> in your Supabase SQL Editor to sync with Supabase.
              </span>
              <button
                type="button"
                className="banner-close"
                onClick={onDismissBanner}
                aria-label="Dismiss notice"
              >
                ×
              </button>
            </div>
          )}

          <main className="main-content" key={location.pathname}>
            <div className="page-transition">
              <Routes location={location}>
                {/* Public pages */}
                <Route
                  path="/login"
                  element={<Login user={user} onLogin={onLogin} />}
                />
                <Route path="/register" element={<Register user={user} />} />

                {/* Dashboard - Admin and Resident */}
                <Route
                  path="/"
                  element={
                    <ProtectedRoute user={user}>
                      <Dashboard
                        residents={residents}
                        requests={requests}
                        notices={notices}
                        bookings={bookings}
                      />
                    </ProtectedRoute>
                  }
                />

                {/* Admin only */}
                <Route
                  path="/residents"
                  element={
                    <ProtectedRoute user={user} allowedRoles={["admin"]}>
                      <Residents residents={residents} refresh={refresh} />
                    </ProtectedRoute>
                  }
                />

                {/* Admin and Resident (publishing is Admin only) */}
                <Route
                  path="/notices"
                  element={
                    <ProtectedRoute user={user}>
                      <Notices user={user} notices={notices} refresh={refresh} />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/maintenance"
                  element={
                    <ProtectedRoute user={user}>
                      <Maintenance user={user} requests={requests} refresh={refresh} />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/facilities"
                  element={
                    <ProtectedRoute user={user}>
                      <Facilities user={user} bookings={bookings} refresh={refresh} />
                    </ProtectedRoute>
                  }
                />

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </main>

          <Footer user={user} />
        </div>
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(() => getCurrentUser());
  const [residents, setResidents] = useState([]);
  const [requests, setRequests] = useState([]);
  const [notices, setNotices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(() => Boolean(getCurrentUser()));
  const [storageMode, setStorageMode] = useState("supabase");
  const [storageNotice, setStorageNotice] = useState(null);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const applyData = useCallback(result => {
    setResidents(result.residents);
    setRequests(result.requests);
    setNotices(result.notices);
    setBookings(result.bookings);
    setStorageMode(result.mode);
    setStorageNotice(result.notice);
    setLoading(false);
  }, []);

  const refresh = useCallback(async () => {
    const result = await fetchAllData();
    applyData(result);
  }, [applyData]);

  useEffect(() => {
    if (!user) {
      return undefined;
    }

    let cancelled = false;
    fetchAllData().then(result => {
      if (!cancelled) {
        applyData(result);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [user, applyData]);

  function handleLogin(loggedInUser) {
    setLoading(true);
    setUser(loggedInUser);
  }

  function handleLogout() {
    clearSession();
    setUser(null);
    setResidents([]);
    setRequests([]);
    setNotices([]);
    setBookings([]);
    setLoading(false);
  }

  if (user && loading) {
    return <h2 className="loading">Loading ApartmentHub...</h2>;
  }

  return (
    <BrowserRouter>
      <AppContent
        user={user}
        residents={residents}
        requests={requests}
        notices={notices}
        bookings={bookings}
        storageMode={storageMode}
        storageNotice={storageNotice}
        bannerDismissed={bannerDismissed}
        onDismissBanner={() => setBannerDismissed(true)}
        onLogin={handleLogin}
        onLogout={handleLogout}
        refresh={refresh}
      />
    </BrowserRouter>
  );
}

export default App;
