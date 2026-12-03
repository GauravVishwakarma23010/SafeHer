import { useEffect, useState } from "react";
import {
  ShieldCheck,
  LayoutDashboard,
  Users,
  MapPin,
  Clock3,
  Settings,
  Bell,
  Menu,
  X,
  Phone,
  Navigation,
  ShieldAlert,
  CheckCircle2,
  CircleHelp,
  Heart,
  ArrowUpRight,
  UserRound,
  Hospital,
Building2,
Shield,
MapPinned,
HandHeart,
ClipboardList,
Check,
LayoutGrid,
Activity,
UserCog,
UsersRound,
} from "lucide-react";
import "./index.css";

const initialContacts = [
  { id: 1, name: "Emergency Contact 1", relation: "Family", phone: "+91 98765 43210" },
  { id: 2, name: "Emergency Contact 2", relation: "Friend", phone: "+91 98765 12345" },
];

const initialActivities = [
  { id: 1, title: "Safety dashboard opened", detail: "You're ready to use your safety tools.", time: "Just now" },
  { id: 2, title: "Emergency contacts", detail: "Manage your trusted contacts.", time: "Available" },
];

const safePlaces = [
  {
    id: 1,
    name: "Community Hospital",
    category: "Hospital",
    description: "Healthcare and medical assistance.",
    area: "Sample location",
    icon: Hospital,
  },
  {
    id: 2,
    name: "Central Police Station",
    category: "Police Station",
    description: "Police assistance and public safety.",
    area: "Sample location",
    icon: Shield,
  },
  {
    id: 3,
    name: "Women Support Centre",
    category: "Women’s Help Centre",
    description: "Support and guidance for women.",
    area: "Sample location",
    icon: Building2,
  },
  {
    id: 4,
    name: "Community Public Space",
    category: "Safe Public Place",
    description: "Illustrative public-space resource.",
    area: "Sample location",
    icon: MapPinned,
  },
];
const initialVolunteerRequests = [
  {
    id: 1,
    name: "Anonymous User",
    type: "Safety Assistance",
    location: "Sample Location 1",
    time: "10:30 AM",
    status: "Pending",
  },
  {
    id: 2,
    name: "Priya Sharma",
    type: "Travel Assistance",
    location: "Sample Location 2",
    time: "11:15 AM",
    status: "Pending",
  },
  {
    id: 3,
    name: "Anonymous User",
    type: "Emergency Guidance",
    location: "Sample Location 3",
    time: "12:00 PM",
    status: "Pending",
  },
];

const adminStats = [
  {
    title: "Registered Users",
    value: "128",
    description: "Sample platform users",
    icon: UsersRound,
  },
  {
    title: "Volunteers",
    value: "24",
    description: "Sample volunteer accounts",
    icon: HandHeart,
  },
  {
    title: "Support Requests",
    value: "36",
    description: "Sample requests",
    icon: ClipboardList,
  },
  {
    title: "Demo Activities",
    value: "52",
    description: "Illustrative activity count",
    icon: Activity,
  },
];

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Emergency Contacts", icon: Users },
  { label: "My Location", icon: MapPin },
  { label: "Safe Places", icon: MapPinned },
  { label: "Volunteer Dashboard", icon: HandHeart },
  { label: "Admin Dashboard", icon: UserCog },
  { label: "Alert History", icon: Clock3 },
  { label: "Settings", icon: Settings },
  { label: "My Profile", icon: UserRound },
];

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showSOSConfirm, setShowSOSConfirm] = useState(false);
  const [demoAlert, setDemoAlert] = useState(false);
  const [location, setLocation] = useState(null);
  const [locationError, setLocationError] = useState("");
  const [safePlaceFilter, setSafePlaceFilter] = useState("All");
  const [volunteerRequests, setVolunteerRequests] = useState(initialVolunteerRequests);
  const [currentRole, setCurrentRole] = useState("User");
  const roleNavigation = navigation.filter(({ label }) => {
  if (currentRole === "User") {
    return [
      "Dashboard",
      "Emergency Contacts",
      "My Location",
      "Safe Places",
      "Alert History",
      "Settings",
      "My Profile",
    ].includes(label);
  }

  if (currentRole === "Volunteer") {
    return [
      "Volunteer Dashboard",
      "My Profile",
      "Settings",
    ].includes(label);
  }

  if (currentRole === "Admin") {
    return [
      "Admin Dashboard",
      "My Profile",
      "Settings",
    ].includes(label);
  }

  return false;
});
  const [contacts, setContacts] = useState(() => {
    
  try {
    const savedContacts = localStorage.getItem("safeher-contacts");
    return savedContacts ? JSON.parse(savedContacts) : initialContacts;
  } catch {
    return initialContacts;
  }
});
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactRelation, setContactRelation] = useState("Family");
  const [activities, setActivities] = useState(initialActivities);
  const [showDemoOnly, setShowDemoOnly] = useState(false);
  const [activitySearch, setActivitySearch] = useState("");

  // Settings state: these Hooks must stay inside the App component.
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    () => localStorage.getItem("safeher-notifications") !== "false"
  );
  const [locationSharingEnabled, setLocationSharingEnabled] = useState(
    () => localStorage.getItem("safeher-location-sharing") !== "false"
  );
  const [settingsMessage, setSettingsMessage] = useState("");
const [profile, setProfile] = useState(() => {
  try {
    const savedProfile = localStorage.getItem("safeher-profile");

    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          fullName: "",
          email: "",
          phone: "",
          medicalInfo: "",
          homeAddress: "",
        };
  } catch {
    return {
      fullName: "",
      email: "",
      phone: "",
      medicalInfo: "",
      homeAddress: "",
    };
  }
});
  useEffect(() => {
    localStorage.setItem("safeher-notifications", String(notificationsEnabled));
  }, [notificationsEnabled]);

  useEffect(() => {
    localStorage.setItem("safeher-location-sharing", String(locationSharingEnabled));
  }, [locationSharingEnabled]);

  useEffect(() => {
  localStorage.setItem("safeher-contacts", JSON.stringify(contacts));
}, [contacts]);
useEffect(() => {
  localStorage.setItem("safeher-profile", JSON.stringify(profile));
}, [profile]);

  function addActivity(title, detail) {
  setActivities((previous) => [
    {
      id: Date.now(),
      title,
      detail,
      time: new Date().toLocaleString(),
    },
    ...previous,
  ]);
}
const filteredActivities = activities.filter((activity) => {
  const matchesDemo =
    !showDemoOnly || activity.title.toLowerCase().includes("demo");

  const searchText = activitySearch.toLowerCase().trim();
  const matchesSearch =
    activity.title.toLowerCase().includes(searchText) ||
    activity.detail.toLowerCase().includes(searchText);

  return matchesDemo && matchesSearch;
});

  function getLocation() {
    setLocationError("");

    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        setLocation(coords);
        addActivity("Location accessed", "Your coordinates were retrieved in this browser.");
      },
      () => {
        setLocationError(
          "Location permission was denied or your location is unavailable."
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  function shareLocation() {
    if (!locationSharingEnabled) {
      window.alert("Please enable Location sharing in Settings first.");
      return;
    }

    if (!location) {
      getLocation();
      return;
    }

    const url = `https://www.google.com/maps?q=${location.latitude},${location.longitude}`;

    if (navigator.share) {
      navigator.share({
        title: "My location",
        text: "My current location",
        url,
      }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url)
        .then(() => window.alert("Map link copied to clipboard."))
        .catch(() => window.alert(url));
    } else {
      window.alert(url);
    }
  }

  function confirmDemoAlert() {
    setDemoAlert(true);
    setShowSOSConfirm(false);
    addActivity(
      "SOS demo activated",
      "Demo only — no emergency services or contacts were notified."
    );
  }

  function addContact(event) {
    event.preventDefault();

    const normalizedPhone = contactPhone.replace(/[\s()-]/g, "");

    if (!contactName.trim() || !/^\+?\d{10,15}$/.test(normalizedPhone)) {
      window.alert("Enter a contact name and a valid phone number.");
      return;
    }

    setContacts((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: contactName.trim(),
        phone: contactPhone.trim(),
        relation: contactRelation,
      },
    ]);

    addActivity("Contact added", `${contactName.trim()} was added to this demo.`);
    setContactName("");
    setContactPhone("");
    setContactRelation("Family");
    setShowContactForm(false);
  }

  function removeContact(id) {
  const contact = contacts.find((item) => item.id === id);

  if (!contact) return;

  const confirmed = window.confirm(
    `Are you sure you want to remove ${contact.name}?`
  );

  if (!confirmed) return;

  setContacts((previous) =>
    previous.filter((item) => item.id !== id)
  );

  addActivity(
    "Contact removed",
    `${contact.name} was removed from your trusted contacts.`
  );
}

  function navigateTo(page) {
    setActivePage(page);
    setSidebarOpen(false);
  }

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
  <div className="brand-icon">
    <ShieldCheck size={25} />
  </div>

  <div>
    <h2>SafeHer</h2>
    <span>SAFETY & SUPPORT</span>
  </div>
</div>

<button
  className="mobile-close icon-button"
  onClick={() => setSidebarOpen(false)}
  aria-label="Close menu"
>
  <X size={20} />
</button>

        <div className="nav-caption">MENU</div>
        <nav className="navigation" aria-label="Main navigation">
          {roleNavigation.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-item ${activePage === label ? "nav-active" : ""}`}
              onClick={() => navigateTo(label)}
            >
              <Icon size={19} />
              <span>{label}</span>
              {label === "Alert History" && demoAlert && (
                <span className="nav-dot" />
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-help">
          <div className="help-icon"><Heart size={20} /></div>
          <h3>Your safety matters.</h3>
          <p>Keep trusted contacts updated and your safety information ready.</p>
          <button onClick={() => navigateTo("Emergency Contacts")}>
            Manage contacts <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="sidebar-footer">
          <span className="status-dot" /> Frontend demo mode
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
         {!sidebarOpen && (
  <button
    className="menu-toggle icon-button"
    onClick={() => setSidebarOpen(true)}
    aria-label="Open sidebar"
  >
    <Menu size={22} />
  </button>
)}

          <div className="breadcrumb">SafeHer <span>/</span> {activePage}</div>

          <div className="topbar-right">
            <span className="secure-label"><ShieldCheck size={16} /> Your safety space</span>
            <button
              className="notification-button icon-button"
              aria-label="View notifications"
              onClick={() => navigateTo("Alert History")}
            >
              <Bell size={19} />
              {demoAlert && <span className="notification-dot" />}
            </button>
            <select
  className="role-selector"
  value={currentRole}
 onChange={(e) => {
  const selectedRole = e.target.value;
  setCurrentRole(selectedRole);

  setActivePage(
    selectedRole === "User"
      ? "Dashboard"
      : selectedRole === "Volunteer"
        ? "Volunteer Dashboard"
        : "Admin Dashboard"
  );
}}
  aria-label="Select demo role"
>
  <option value="User">User</option>
  <option value="Volunteer">Volunteer</option>
  <option value="Admin">Admin</option>
</select>
           <button
  className="avatar"
  onClick={() => navigateTo("My Profile")}
  aria-label="Open my profile"
>
  {profile.fullName
    ? profile.fullName.charAt(0).toUpperCase()
    : "U"}
</button>
          </div>
        </header>

        <div className="page-content">
          {activePage === "Dashboard" && (
            <>
              <section className="welcome-row">
                <div>
                  <div className="eyebrow"><ShieldCheck size={15} /> PERSONAL SAFETY DASHBOARD</div>
                  <h1>
  Welcome, {currentRole}! <span>Your safety, your priority.</span>
</h1>
                  <p className="page-subtitle">
                    Access your safety tools and trusted contacts in one place.
                  </p>
                </div>
                <div className="today-chip"><Heart size={15} /> Stay safe, stay connected</div>
              </section>

              {demoAlert && (
                <div className="demo-banner">
                  <CircleHelp size={20} />
                  <div>
                    <strong>Demo alert activated</strong>
                    <p>This is a local demonstration only. No real alert was sent.</p>
                  </div>
                  <button onClick={() => setDemoAlert(false)} aria-label="Dismiss demo alert">
                    <X size={18} />
                  </button>
                </div>
              )}

              <section className="hero-grid">
                <div className="sos-panel">
                  <div className="sos-panel-top">
                    <div className="sos-symbol"><ShieldAlert size={22} /></div>
                    <span className="emergency-tag">EMERGENCY ASSISTANCE</span>
                  </div>
                  <h2>Need help right now?</h2>
                  <p>
                    Use the SOS demo to preview the emergency flow.
                    Real alerts require a configured backend.
                  </p>
                  <button className="sos-button" onClick={() => setShowSOSConfirm(true)}>
                    <ShieldAlert size={21} /> Activate SOS demo
                  </button>
                  <div className="sos-footnote">
                    <ShieldCheck size={15} /> Demo only · No emergency call will be placed
                  </div>
                </div>

                <div className="location-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="section-kicker">LOCATION SERVICES</span>
                      <h3>Your location</h3>
                    </div>
                    <div className="location-icon"><MapPin size={20} /></div>
                  </div>
                  <p className="muted">
                    Request your device location to prepare a map link.
                  </p>

                  <div className="location-preview">
                    <div className="map-grid" />
                    <div className="map-pin"><MapPin size={22} /></div>
                    <span>
                      {location ? "Location available" : "Location not requested"}
                    </span>
                  </div>

                  {location && (
                    <div className="coordinates">
                      {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
                    </div>
                  )}

                  {locationError && <p className="inline-error">{locationError}</p>}

                  <div className="location-actions">
                    <button className="primary-button" onClick={getLocation}>
                      <Navigation size={16} /> Get my location
                    </button>
                    <button className="secondary-button" onClick={shareLocation}>
                      Share location
                    </button>
                  </div>
                  <p className="privacy-note">Your browser will ask for permission first.</p>
                </div>
              </section>

              <section className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon pink"><Users size={20} /></div>
                  <div><span>Trusted contacts</span><strong>{contacts.length}</strong></div>
                  <button aria-label="Manage contacts" onClick={() => navigateTo("Emergency Contacts")}><ArrowUpRight size={17} /></button>
                </div>
                <div className="stat-card">
                  <div className="stat-icon blue"><MapPin size={20} /></div>
                  <div><span>Location access</span><strong>{location ? "Available" : "Not active"}</strong></div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon purple"><Clock3 size={20} /></div>
                  <div><span>Demo activities</span><strong>{activities.length}</strong></div>
                  <button aria-label="View activity history" onClick={() => navigateTo("Alert History")}><ArrowUpRight size={17} /></button>
                </div>
              </section>

              <section className="bottom-grid">
                <div className="content-card">
                  <div className="card-heading">
                    <div><span className="section-kicker">YOUR SUPPORT NETWORK</span><h3>Trusted contacts</h3></div>
                    <button className="text-button" onClick={() => navigateTo("Emergency Contacts")}>View all <ArrowUpRight size={15} /></button>
                  </div>
                  <div className="contact-list">
                    {contacts.slice(0, 3).map((contact) => (
                      <div className="contact-row" key={contact.id}>
                        <div className="contact-avatar"><Users size={18} /></div>
                        <div className="contact-info"><strong>{contact.name}</strong><span>{contact.relation}</span></div>
                        <a className="call-button" href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} aria-label={`Call ${contact.name}`}><Phone size={16} /></a>
                      </div>
                    ))}
                    {contacts.length === 0 && <p className="muted">Add a trusted contact to get started.</p>}
                  </div>
                </div>

                <div className="content-card activity-card">
                  <div className="card-heading">
                    <div><span className="section-kicker">RECENT UPDATES</span><h3>Activity overview</h3></div>
                    <Clock3 size={19} className="heading-muted" />
                  </div>
                  <div className="activity-list">
                    {activities.slice(0, 3).map((activity) => (
                      <div className="activity-row" key={activity.id}>
                        <div className="activity-check"><CheckCircle2 size={17} /></div>
                        <div className="activity-info"><strong>{activity.title}</strong><p>{activity.detail}</p></div>
                        <span className="activity-time">{activity.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}

{activePage === "My Profile" && (
  <section className="standalone-page">
    <div className="eyebrow">
      <UserRound size={15} /> PERSONAL INFORMATION
    </div>

    <h1>My safety profile</h1>
    <p className="page-subtitle">
      Keep your personal information ready when you need assistance.
    </p>

    <form
      className="contact-form content-card"
      onSubmit={(event) => {
        event.preventDefault();
        addActivity(
          "Safety profile updated",
          "Your profile details were saved in this browser."
        );
        window.alert("Your profile has been saved!");
      }}
    >
      <h3>Personal details</h3>

      <label>
        Full name
        <input
          type="text"
          required
          value={profile.fullName}
          onChange={(event) =>
            setProfile({ ...profile, fullName: event.target.value })
          }
          placeholder="Enter your full name"
        />
      </label>

      <label>
        Email address
        <input
          type="email"
          required
          value={profile.email}
          onChange={(event) =>
            setProfile({ ...profile, email: event.target.value })
          }
          placeholder="Enter your email"
        />
      </label>

      <label>
        Phone number
        <input
          type="tel"
          required
          value={profile.phone}
          onChange={(event) =>
            setProfile({ ...profile, phone: event.target.value })
          }
          placeholder="+91 98765 43210"
        />
      </label>

      <label>
        Medical information (optional)
        <textarea
          value={profile.medicalInfo}
          onChange={(event) =>
            setProfile({ ...profile, medicalInfo: event.target.value })
          }
          placeholder="Allergies or important medical information"
          rows={3}
        />
      </label>

      <label>
        Home address (optional)
        <textarea
          value={profile.homeAddress}
          onChange={(event) =>
            setProfile({ ...profile, homeAddress: event.target.value })
          }
          placeholder="Enter your home address"
          rows={3}
        />
      </label>

      <button className="primary-button" type="submit">
        <CheckCircle2 size={17} /> Save profile
      </button>

      <p className="privacy-note">
        Profile information is stored locally in this browser.
        It is not uploaded to a server.
      </p>
    </form>
  </section>
)}

          {activePage === "Emergency Contacts" && (
            <section className="standalone-page">
              <div className="eyebrow"><Users size={15} /> YOUR SUPPORT NETWORK</div>
              <div className="page-title-row">
                <div><h1>Emergency contacts</h1><p className="page-subtitle">Manage the people you trust.</p></div>
                <button className="primary-button" onClick={() => setShowContactForm(!showContactForm)}>
                  {showContactForm ? <X size={17} /> : <Users size={17} />}
                  {showContactForm ? "Cancel" : "Add contact"}
                </button>
              </div>

              {showContactForm && (
                <form className="contact-form content-card" onSubmit={addContact}>
                  <h3>Add a trusted contact</h3>
                  <label>Full name<input required value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Enter contact name" /></label>
                  <label>Phone number<input required type="tel" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} placeholder="+91 98765 43210" /></label>
                  <label>Relationship<select value={contactRelation} onChange={(e) => setContactRelation(e.target.value)}><option>Family</option><option>Friend</option><option>Colleague</option><option>Other</option></select></label>
                  <button className="primary-button" type="submit">Save contact</button>
                </form>
              )}

              <div className="contacts-grid">
                {contacts.map((contact) => (
                  <article className="content-card contact-card" key={contact.id}>
                    <div className="contact-card-top">
                      <div className="contact-avatar large"><Users size={22} /></div>
                      <span className="trusted-pill"><CheckCircle2 size={14} /> Trusted contact</span>
                    </div>
                    <h3>{contact.name}</h3>
                    <p className="muted">{contact.relation}</p>
                    <div className="phone-line"><Phone size={16} /> {contact.phone}</div>
                    <div className="contact-card-actions">
                      <a className="primary-button" href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}><Phone size={16} /> Call</a>
                      <button className="secondary-button" onClick={() => removeContact(contact.id)}>Remove</button>
                    </div>
                  </article>
                ))}
                {contacts.length === 0 && <p className="muted">No contacts saved yet. Add a trusted contact to begin.</p>}
              </div>
              <p className="privacy-note">
  Demo note: contacts are saved in this browser only. They are not synced to a server.
</p>
            </section>
          )}

          {activePage === "My Location" && (
            <section className="standalone-page">
              <div className="eyebrow"><MapPin size={15} /> LOCATION SERVICES</div>
              <h1>My location</h1>
              <p className="page-subtitle">Retrieve and share your current device location.</p>
              <div className="content-card location-page-card">
                <div className="location-large-icon"><MapPin size={30} /></div>
                <h3>{location ? "Location retrieved" : "Your location is not active"}</h3>
                <p className="muted">Location access only works after you grant browser permission.</p>
                {location && <p className="coordinates">{location.latitude}, {location.longitude}</p>}
                {locationError && <p className="inline-error">{locationError}</p>}
                <div className="location-actions">
                  <button className="primary-button" onClick={getLocation}><Navigation size={16} /> Get my location</button>
                  <button className="secondary-button" onClick={shareLocation}>Share location</button>
                </div>
              </div>
            </section>
          )}

          {activePage === "Safe Places" && (
  <section className="content-section">
    <div className="section-heading">
      <div>
        <h2>Nearby Safe Places</h2>
        <p>Find helpful places and support resources.</p>
      </div>
    </div>

    <div className="filter-buttons">
      {["All", "Hospital", "Police Station", "Women’s Help Centre", "Safe Public Place"].map((filter) => (
        <button
          key={filter}
          className={safePlaceFilter === filter ? "active" : ""}
          onClick={() => setSafePlaceFilter(filter)}
        >
          {filter}
        </button>
      ))}
    </div>

    <div className="safe-places-grid">
      {safePlaces
        .filter((place) =>
          safePlaceFilter === "All" || place.category === safePlaceFilter
        )
        .map((place) => {
          const Icon = place.icon;

          return (
            <div className="safe-place-card" key={place.id}>
              <div className="safe-place-icon">
                <Icon size={24} />
              </div>

              <h3>{place.name}</h3>
              <span>{place.category}</span>
              <p>{place.description}</p>
              <small>{place.area} · Sample data</small>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.category)}`}
                target="_blank"
                rel="noreferrer"
              >
                Search on Google Maps ↗
              </a>
            </div>
          );
        })}
    </div>

    <p className="demo-notice">
      These are illustrative sample resources, not verified nearby locations.
      Google Maps results depend on your location and available map data.
    </p>
  </section>
)}

{activePage === "Volunteer Dashboard" && (
  <section className="content-section">
    <div className="section-heading">
      <div>
        <h2>Volunteer Dashboard</h2>
        <p>Manage and review sample support requests.</p>
      </div>
    </div>

    <div className="volunteer-welcome">
      <div>
        <h3>Welcome, Volunteer!</h3>
        <p>Your support can make a difference.</p>
      </div>
      <HandHeart size={38} />
    </div>

    <div className="volunteer-stats">
      <div className="volunteer-stat-card">
        <ClipboardList size={24} />
        <h3>{volunteerRequests.length}</h3>
        <p>Total Requests</p>
      </div>

      <div className="volunteer-stat-card">
        <Clock3 size={24} />
        <h3>
          {volunteerRequests.filter((r) => r.status === "Pending").length}
        </h3>
        <p>Pending</p>
      </div>

      <div className="volunteer-stat-card">
        <Check size={24} />
        <h3>
          {volunteerRequests.filter((r) => r.status === "Accepted").length}
        </h3>
        <p>Accepted</p>
      </div>
    </div>

    <div className="volunteer-requests">
      <h3>Support Requests</h3>

      {volunteerRequests.map((request) => (
        <div className="volunteer-request-card" key={request.id}>
          <div className="request-details">
            <h4>{request.name}</h4>
            <span>{request.type}</span>
            <p>
              <MapPin size={14} /> {request.location}
            </p>
            <small>{request.time}</small>
          </div>

          <div className="request-actions">
            <span className={`request-status ${request.status.toLowerCase()}`}>
              {request.status}
            </span>

            {request.status === "Pending" && (
              <div className="request-buttons">
                <button
                  onClick={() =>
                    setVolunteerRequests((previous) =>
                      previous.map((item) =>
                        item.id === request.id
                          ? { ...item, status: "Accepted" }
                          : item
                      )
                    )
                  }
                >
                  Accept
                </button>

                <button
                  onClick={() =>
                    setVolunteerRequests((previous) =>
                      previous.map((item) =>
                        item.id === request.id
                          ? { ...item, status: "Declined" }
                          : item
                      )
                    )
                  }
                >
                  Decline
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>

    <p className="demo-notice">
      Frontend demonstration only. All requests are fictional sample data.
      Accepting or declining a request does not notify or connect with anyone.
    </p>
  </section>
)}

{activePage === "Admin Dashboard" && (
  <section className="content-section">
    <div className="section-heading">
      <div>
        <h2>Admin Dashboard</h2>
        <p>Overview of the SafeHer platform.</p>
      </div>
    </div>

    <div className="volunteer-welcome">
      <div>
        <h3>Welcome, Administrator!</h3>
        <p>Monitor the platform overview and demo activity.</p>
      </div>
      <UserCog size={38} />
    </div>

    <div className="admin-stats-grid">
      {adminStats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div className="admin-stat-card" key={stat.title}>
            <div className="admin-stat-icon">
              <Icon size={24} />
            </div>
            <h3>{stat.value}</h3>
            <p>{stat.title}</p>
            <small>{stat.description}</small>
          </div>
        );
      })}
    </div>

    <div className="admin-activity-section">
      <h3>Recent Platform Activity</h3>

      <div className="admin-activity-card">
        <Activity size={20} />
        <div>
          <h4>Sample user registration</h4>
          <p>A demo user account was registered.</p>
        </div>
        <span>Demo</span>
      </div>

      <div className="admin-activity-card">
        <HandHeart size={20} />
        <div>
          <h4>Volunteer joined the platform</h4>
          <p>A sample volunteer account was added.</p>
        </div>
        <span>Demo</span>
      </div>

      <div className="admin-activity-card">
        <ClipboardList size={20} />
        <div>
          <h4>Support request created</h4>
          <p>A sample support request was added.</p>
        </div>
        <span>Demo</span>
      </div>
    </div>

    <div className="admin-system-status">
      <div>
        <CheckCircle2 size={22} />
        <h3>Frontend System Status</h3>
      </div>
      <p>SafeHer frontend prototype is running.</p>
      <span>Demo mode active</span>
    </div>

    <p className="demo-notice">
      All statistics and activities shown here are fictional sample data.
      This frontend prototype is not connected to a real admin system or database.
    </p>
  </section>
)}

          {activePage === "Alert History" && (
            <section className="standalone-page">
              <div className="history-controls">
  <input
    type="search"
    className="activity-search"
    placeholder="Search alerts or activities..."
    value={activitySearch}
    onChange={(event) => setActivitySearch(event.target.value)}
  />

  <label className="demo-filter">
    <input
      type="checkbox"
      checked={showDemoOnly}
      onChange={(event) => setShowDemoOnly(event.target.checked)}
    />
    Show demo alerts only
  </label>
</div>
              <div className="eyebrow"><Clock3 size={15} /> ACTIVITY LOG</div>
              <h1>Alert history</h1>
              <p className="page-subtitle">Review actions performed during this demo session.</p>
              <div className="content-card history-list">
                {filteredActivities.length === 0 ? (
  <p className="muted">No activities match your search.</p>
) : (
  filteredActivities.map((activity) => (
    <div className="history-row" key={activity.id}>
      <div className="activity-check">
        <CheckCircle2 size={18} />
      </div>
      <div>
        <strong>{activity.title}</strong>
        <small>{activity.time}</small>
        <p className="muted">{activity.detail}</p>
      </div>
    </div>
  ))
)}
              </div>
              <p className="privacy-note">This is a local activity log, not a record of alerts delivered to emergency services.</p>
            </section>
          )}

          {activePage === "Settings" && (
            <section className="standalone-page">
              <div className="eyebrow">
                <Settings size={15} /> PREFERENCES
              </div>

              <h1>Settings</h1>
              <p className="page-subtitle">
                Customize your SafeHer demo preferences.
              </p>

              <div className="content-card settings-card">
                <div className="settings-card-header">
  <div>
    <h3>General preferences</h3>
    <p>Manage your safety and privacy options.</p>
  </div>
  <span className="settings-saved">
    <CheckCircle2 size={14} /> Saved locally
  </span>
</div>
                <div className="settings-row">
                  <div className="settings-icon">
                    <ShieldCheck size={20} />
                  </div>
                  <div className="settings-description">
                    <strong>Demo mode</strong>
                    <p className="muted">SOS actions are demonstrations only.</p>
                  </div>
                  <span className="settings-badge">Active</span>
                </div>

                <div className="settings-row">
                  <div className="settings-icon">
                    <Bell size={20} />
                  </div>
                  <div className="settings-description">
                    <strong>Notifications preference</strong>
                    <p className="muted">
                      Enable or disable the app's notification preference.
                      This does not enable system notifications.
                    </p>
                  </div>
                  <label className="settings-switch">
                    <input
                      type="checkbox"
                      checked={notificationsEnabled}
                      onChange={(event) => {
                        setNotificationsEnabled(event.target.checked);
                        setSettingsMessage("Notification preference saved.");
                      }}
                    />
                    <span className="settings-slider" />
                  </label>
                </div>

                <div className="settings-row">
                  <div className="settings-icon">
                    <MapPin size={20} />
                  </div>
                  <div className="settings-description">
                    <strong>Location sharing</strong>
                    <p className="muted">
                      Allow the app's location-sharing action when enabled.
                      Your browser will still ask for location permission.
                    </p>
                  </div>
                  <label className="settings-switch">
                    <input
                      type="checkbox"
                      checked={locationSharingEnabled}
                      onChange={(event) => {
                        setLocationSharingEnabled(event.target.checked);
                        setSettingsMessage("Location preference saved.");
                      }}
                    />
                    <span className="settings-slider" />
                  </label>
                </div>

                <div className="settings-row">
                  <div className="settings-icon">
                    <Users size={20} />
                  </div>
                  <div className="settings-description">
                    <strong>Emergency contacts</strong>
                    <p className="muted">
                      Manage your trusted contacts and phone numbers.
                    </p>
                  </div>
                  <button
                    className="secondary-button"
                    onClick={() => navigateTo("Emergency Contacts")}
                  >
                    Manage
                  </button>
                </div>

                {settingsMessage && (
                  <p className="settings-message" role="status">
                    <CheckCircle2 size={16} />
                    {settingsMessage}
                  </p>
                )}
              </div>
            </section>
          )}
        </div>

        <footer className="app-footer">
          <span><ShieldCheck size={15} /> SafeHer · Frontend prototype</span>
          <span>Built with care for personal safety</span>
        </footer>
      </main>

      {showSOSConfirm && (
        <div className="modal-backdrop" role="presentation" onClick={() => setShowSOSConfirm(false)}>
          <section
            className="confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sos-dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-icon"><ShieldAlert size={28} /></div>
            <h2 id="sos-dialog-title">Try the SOS demo?</h2>
            <p>
              This will activate a demonstration state in this website only.
              It will not call emergency services or notify your contacts.
            </p>
            <button className="sos-button modal-confirm" onClick={confirmDemoAlert}>
              Activate demo
            </button>
            <button className="secondary-button modal-cancel" onClick={() => setShowSOSConfirm(false)}>
              Go back
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
