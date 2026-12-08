import { useState } from "react";
import heroArt from "./assets/storyverse-hero.png";

type IconName =
  | "home" | "search" | "library" | "gift" | "user" | "bell" | "play"
  | "pause" | "chevron" | "heart" | "download" | "clock" | "headphones"
  | "lock" | "star" | "history" | "settings" | "help" | "users" | "moon"
  | "back" | "more" | "rewind" | "forward" | "list" | "wallet" | "fire";

function Icon({ name, size = 22, fill = false }: { name: IconName; size?: number; fill?: boolean }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    library: <><path d="M4 5v16M9 5v16M14 5l6-1v16l-6 1Z" /></>,
    gift: <><rect x="3" y="8" width="18" height="13" rx="2" /><path d="M12 8v13M3 12h18M12 8H8.5a2.5 2.5 0 1 1 2.1-3.85L12 8Zm0 0h3.5a2.5 2.5 0 1 0-2.1-3.85L12 8Z" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    play: <path d="m9 6 9 6-9 6Z" />,
    pause: <><path d="M9 7v10M15 7v10" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    download: <><path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    headphones: <><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1Zm16 0h-3v6h2a1 1 0 0 0 1-1Z" /></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z" />,
    history: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5M12 7v5l4 2" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19 13.5v-3l-2-.7-.6-1.4.9-1.9-2.1-2.1-1.9.9-1.4-.6L11.2 3h-3l-.7 2-1.4.6-1.9-.9-2.1 2.1.9 1.9-.6 1.4-2 .7v3l2 .7.6 1.4-.9 1.9 2.1 2.1 1.9-.9 1.4.6.7 2h3l.7-2 1.4-.6 1.9.9 2.1-2.1-.9-1.9.6-1.4Z" transform="translate(1.4 -.4) scale(.88)" /></>,
    help: <><circle cx="12" cy="12" r="9" /><path d="M9.6 9a2.5 2.5 0 1 1 3.2 2.4c-.8.3-.8 1.1-.8 1.6M12 17h.01" /></>,
    users: <><circle cx="9" cy="8" r="3" /><path d="M3 19a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5" /></>,
    moon: <path d="M20 15.2A8.5 8.5 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2Z" />,
    back: <path d="m15 18-6-6 6-6" />,
    more: <><circle cx="5" cy="12" r="1" fill="currentColor" /><circle cx="12" cy="12" r="1" fill="currentColor" /><circle cx="19" cy="12" r="1" fill="currentColor" /></>,
    rewind: <><path d="M9 7 4 12l5 5M5 12h7a6 6 0 1 1-5 9" /><text x="10.5" y="15.5" fontSize="7" stroke="none" fill="currentColor">15</text></>,
    forward: <><path d="m15 7 5 5-5 5m4-5h-7a6 6 0 1 0 5 9" /><text x="6.5" y="15.5" fontSize="7" stroke="none" fill="currentColor">15</text></>,
    list: <><path d="M9 6h12M9 12h12M9 18h12" /><circle cx="4" cy="6" r="1" fill="currentColor" /><circle cx="4" cy="12" r="1" fill="currentColor" /><circle cx="4" cy="18" r="1" fill="currentColor" /></>,
    wallet: <><path d="M3 6h16a2 2 0 0 1 2 2v11H5a2 2 0 0 1-2-2Z" /><path d="M3 7V5a2 2 0 0 1 2-2h12v4M16 11h5v4h-5a2 2 0 0 1 0-4Z" /></>,
    fire: <path d="M13 2c1 4-2 5-2 8 0 1.5 1 2.5 2 2.5 2 0 3-2.5 2-5 4 3 5 6 4 9a7 7 0 0 1-14 0c0-4 3-7 6-10 0 3 2 3 2 5" />,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const shows = [
  { title: "Midnight Hearts", genre: "Romance", img: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=85", tag: "NEW" },
  { title: "The Hidden Heir", genre: "Drama", img: "https://images.unsplash.com/photo-1505663912202-ac22d4cb3707?auto=format&fit=crop&w=500&q=85", tag: "TOP 10" },
  { title: "Echoes of Maya", genre: "Mystery", img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=85", tag: "" },
  { title: "City of Dreams", genre: "Thriller", img: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=500&q=85", tag: "TRENDING" },
];

const nav = [
  { key: "home", label: "Home", icon: "home" },
  { key: "explore", label: "Explore", icon: "search" },
  { key: "library", label: "Library", icon: "library" },
  { key: "rewards", label: "Rewards", icon: "gift" },
  { key: "profile", label: "Profile", icon: "user" },
] as const;

function Header({ greeting = true }: { greeting?: boolean }) {
  return <header className="top-header">
    <div>{greeting ? <><p className="eyebrow">GOOD EVENING</p><h1>Discover your next story</h1></> : <div className="brand"><span>S</span>StoryVerse</div>}</div>
    <button className="icon-btn notification"><Icon name="bell" size={20} /><i /></button>
  </header>;
}

function ShowCard({ show, onPlay }: { show: typeof shows[number]; onPlay: () => void }) {
  return <button className="show-card" onClick={onPlay}>
    <div className="show-art"><img src={show.img} alt="" />{show.tag && <span>{show.tag}</span>}<b><Icon name="play" size={14} fill /></b></div>
    <strong>{show.title}</strong><small>{show.genre} · Audio series</small>
  </button>;
}

function Home({ onPlay }: { onPlay: () => void }) {
  return <div className="page">
    <Header />
    <section className="hero" style={{ backgroundImage: `url(${heroArt})` }}>
      <div className="hero-scrim" />
      <div className="hero-copy">
        <span className="premium-pill">STORYVERSE ORIGINAL</span>
        <h2>The Last<br />Kingdom</h2>
        <p>A warrior. A prophecy. A kingdom on the edge of darkness.</p>
        <div className="meta"><span>Fantasy</span><i /> <span>42 Episodes</span><i /> <span className="rating"><Icon name="star" size={12} fill /> 4.9</span></div>
        <div className="hero-actions"><button className="primary" onClick={onPlay}><Icon name="play" size={18} fill /> Play now</button><button className="round-btn"><Icon name="heart" /></button></div>
      </div>
    </section>
    <SectionTitle title="Continue listening" />
    <button className="continue-card" onClick={onPlay}>
      <img src={shows[0].img} alt="" /><div><small>EPISODE 12</small><strong>Midnight Hearts</strong><p>Secrets at Dawn</p><div className="thin-progress"><i /></div><span>18 min left</span></div><b><Icon name="play" size={16} fill /></b>
    </button>
    <SectionTitle title="Trending now" action="See all" />
    <div className="horizontal">{shows.map((show) => <ShowCard key={show.title} show={show} onPlay={onPlay} />)}</div>
    <SectionTitle title="Top 10 in your language" action="See all" />
    <div className="rank-list">{shows.slice(0, 3).map((show, index) => <button key={show.title} onClick={onPlay}><em>{index + 1}</em><img src={show.img} alt="" /><div><strong>{show.title}</strong><span>{show.genre} · {20 + index * 11} episodes</span></div><Icon name="chevron" size={18} /></button>)}</div>
  </div>;
}

function SectionTitle({ title, action }: { title: string; action?: string }) {
  return <div className="section-title"><h3>{title}</h3>{action && <button>{action} <Icon name="chevron" size={14} /></button>}</div>;
}

function Explore({ onPlay }: { onPlay: () => void }) {
  const [query, setQuery] = useState("");
  const genres = ["All", "Romance", "Thriller", "Fantasy", "Mystery", "Drama"];
  const [genre, setGenre] = useState("All");
  const filtered = shows.filter(s => (genre === "All" || s.genre === genre) && s.title.toLowerCase().includes(query.toLowerCase()));
  return <div className="page">
    <Header greeting={false} />
    <h2 className="page-title">Explore</h2>
    <label className="searchbox"><Icon name="search" size={19} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Shows, stories, narrators..." /></label>
    <div className="chips">{genres.map(g => <button key={g} className={genre === g ? "active" : ""} onClick={() => setGenre(g)}>{g}</button>)}</div>
    <div className="feature-strip"><span>EXPLORE BY MOOD</span><h3>Stories for late nights</h3><p>Slow burns, hidden truths and unforgettable voices.</p></div>
    <SectionTitle title={query ? "Search results" : "Popular this week"} action="Filters" />
    <div className="grid">{filtered.map(show => <ShowCard key={show.title} show={show} onPlay={onPlay} />)}</div>
    {!filtered.length && <div className="empty"><Icon name="search" size={36} /><h3>No stories found</h3><p>Try another title or genre.</p></div>}
  </div>;
}

function Library({ onPlay }: { onPlay: () => void }) {
  const [tab, setTab] = useState("Favorites");
  return <div className="page">
    <Header greeting={false} /><h2 className="page-title">My Library</h2>
    <div className="tabs">{["Favorites", "Following", "Downloads"].map(t => <button className={tab === t ? "active" : ""} onClick={() => setTab(t)} key={t}>{t}</button>)}</div>
    <div className="download-banner"><div><Icon name="download" /><span><strong>Offline listening</strong><small>3 episodes · 186 MB</small></span></div><Icon name="chevron" /></div>
    <SectionTitle title={tab} />
    <div className="library-list">{shows.slice(0, 3).map((show, i) => <button onClick={onPlay} key={show.title}><img src={show.img} alt="" /><div><strong>{show.title}</strong><span>{show.genre} · {i + 1} season</span><small>{i === 0 ? "2 new episodes" : "Saved to your library"}</small></div><Icon name="more" /></button>)}</div>
    <SectionTitle title="Recently played" action="History" />
    <div className="horizontal compact">{shows.slice(1).map(show => <ShowCard key={show.title} show={show} onPlay={onPlay} />)}</div>
  </div>;
}

function Rewards() {
  const [claimed, setClaimed] = useState(false);
  return <div className="page">
    <Header greeting={false} /><h2 className="page-title">Rewards</h2>
    <section className="coin-card"><div><span>YOUR BALANCE</span><h2><b>◉</b> {claimed ? "1,390" : "1,350"}</h2><p>StoryCoins</p></div><button><Icon name="wallet" size={18} /> Wallet</button></section>
    <section className="checkin"><div className="checkin-head"><div><span>DAILY CHECK-IN</span><h3>{claimed ? "Reward collected!" : "Keep your streak alive"}</h3></div><b><Icon name="fire" size={17} fill /> 6 days</b></div>
      <div className="days">{[10, 15, 20, 25, 30, 40, 100].map((coin, i) => <div className={i < (claimed ? 7 : 6) ? "done" : ""} key={coin}><span>{i < 6 ? "✓" : "◉"}</span><strong>+{coin}</strong><small>D{i + 1}</small></div>)}</div>
      <button className="claim" disabled={claimed} onClick={() => setClaimed(true)}>{claimed ? "Collected today" : "Claim 40 coins"}</button>
    </section>
    <SectionTitle title="Earn more coins" />
    <div className="earn-list">
      <Reward icon="play" title="Watch & earn" text="Watch a short video" value="+20" color="pink" />
      <Reward icon="users" title="Invite friends" text="Get rewarded for each friend" value="+250" color="purple" />
      <Reward icon="headphones" title="Listen for 30 minutes" text="12 minutes remaining" value="+30" color="blue" />
    </div>
  </div>;
}

function Reward({ icon, title, text, value, color }: { icon: IconName; title: string; text: string; value: string; color: string }) {
  return <button><i className={color}><Icon name={icon} /></i><span><strong>{title}</strong><small>{text}</small></span><b>{value}</b><Icon name="chevron" size={16} /></button>;
}

function Profile() {
  return <div className="page">
    <Header greeting={false} />
    <section className="profile-head"><div className="avatar">AM</div><div><h2>Amelia Morgan</h2><p>Story lover since 2024</p><span>PREMIUM LISTENER</span></div><button><Icon name="settings" size={19} /></button></section>
    <section className="stats"><div><strong>26</strong><span>Following</span></div><div><strong>142h</strong><span>Listened</span></div><div><strong>18</strong><span>Reviews</span></div></section>
    <div className="premium-card"><span><Icon name="star" size={17} fill /> STORYVERSE PREMIUM</span><h3>Every story. No limits.</h3><p>Ad-free listening, offline downloads and exclusive originals.</p><button>Explore plans</button></div>
    <SectionTitle title="Your preferences" />
    <div className="settings-list">
      <Setting icon="user" title="Account & profile" />
      <Setting icon="bell" title="Notifications" note="Personalized" />
      <Setting icon="headphones" title="Audio preferences" />
      <Setting icon="moon" title="Parental controls" />
      <Setting icon="users" title="Community & reviews" />
      <Setting icon="help" title="Help & support" />
    </div>
    <p className="tagline">Every Story Has a Voice.</p>
  </div>;
}

function Setting({ icon, title, note }: { icon: IconName; title: string; note?: string }) {
  return <button><i><Icon name={icon} size={19} /></i><span>{title}</span>{note && <small>{note}</small>}<Icon name="chevron" size={17} /></button>;
}

function Player({ open, playing, onToggle, onClose }: { open: boolean; playing: boolean; onToggle: () => void; onClose: () => void }) {
  if (!open) return null;
  return <div className="player-overlay">
    <div className="player-glow" style={{ backgroundImage: `url(${heroArt})` }} />
    <div className="player-content">
      <div className="player-top"><button onClick={onClose}><Icon name="back" /></button><div><span>NOW PLAYING</span><strong>The Last Kingdom</strong></div><button><Icon name="more" /></button></div>
      <div className="player-art"><img src={heroArt} alt="The Last Kingdom" /></div>
      <div className="track-info"><div><span>EPISODE 01</span><h2>The Forgotten Oath</h2><p>Narrated by Emilia Rowe</p></div><button><Icon name="heart" fill /></button></div>
      <div className="seek"><div><i /></div><span>12:48</span><span>38:21</span></div>
      <div className="player-controls"><button><Icon name="rewind" size={27} /></button><button className="main-play" onClick={onToggle}><Icon name={playing ? "pause" : "play"} size={30} fill={!playing} /></button><button><Icon name="forward" size={27} /></button></div>
      <div className="player-tools"><button><b>1×</b><span>Speed</span></button><button><Icon name="moon" /><span>Sleep</span></button><button><Icon name="list" /><span>Queue</span></button><button><Icon name="download" /><span>Download</span></button></div>
      <div className="up-next"><span>UP NEXT</span><strong>Episode 02 · Ashes of the Crown</strong><p>42 min</p></div>
    </div>
  </div>;
}

export default function App() {
  const [active, setActive] = useState("home");
  const [playerOpen, setPlayerOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const play = () => { setPlayerOpen(true); setPlaying(true); };
  const screens: Record<string, React.ReactNode> = { home: <Home onPlay={play} />, explore: <Explore onPlay={play} />, library: <Library onPlay={play} />, rewards: <Rewards />, profile: <Profile /> };
  return <div className="app-shell">
    <main>{screens[active]}</main>
    {playing && !playerOpen && <div className="mini-player" role="button" tabIndex={0} onClick={() => setPlayerOpen(true)} onKeyDown={(e) => e.key === "Enter" && setPlayerOpen(true)}><img src={heroArt} alt="" /><div><strong>The Forgotten Oath</strong><span>The Last Kingdom · E1</span><i><em /></i></div><button aria-label={playing ? "Pause" : "Play"} onClick={(e) => { e.stopPropagation(); setPlaying(!playing); }}><Icon name={playing ? "pause" : "play"} size={19} fill={!playing} /></button></div>}
    <nav className="bottom-nav">{nav.map(item => <button key={item.key} className={active === item.key ? "active" : ""} onClick={() => setActive(item.key)}><Icon name={item.icon} size={21} fill={active === item.key && item.key === "home"} /><span>{item.label}</span></button>)}</nav>
    <Player open={playerOpen} playing={playing} onToggle={() => setPlaying(!playing)} onClose={() => setPlayerOpen(false)} />
  </div>;
}
