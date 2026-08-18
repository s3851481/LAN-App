"use client";
import { FormEvent, useState } from "react";

const games = [
  { title: "Counter-Strike 2", genre: "Tactical FPS", players: "5v5", votes: 9, min: 8, accent: "#ecff66" },
  { title: "Age of Empires II", genre: "Strategy", players: "2–8", votes: 7, min: 4, accent: "#76e7d1" },
  { title: "Rocket League", genre: "Sports", players: "3v3", votes: 5, min: 6, accent: "#f49ac2" },
  { title: "Golf With Your Friends", genre: "Party", players: "Up to 12", votes: 3, min: 10, accent: "#aab7ff" },
];

export default function Home() {
  const [signedIn, setSignedIn] = useState(false);
  const [name, setName] = useState("");
  const [attending, setAttending] = useState(true);
  const [selected, setSelected] = useState<string[]>(["Counter-Strike 2"]);
  const [error, setError] = useState("");

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!name.trim() || form.get("password") !== "lanparty") {
      setError("Try the event password: lanparty");
      return;
    }
    setError(""); setSignedIn(true);
  }

  if (!signedIn) return <main className="login-shell">
    <section className="login-copy"><div className="brand"><span>LP</span> Local Protocol</div><div><div className="eyebrow">LAN NIGHT // ROUND 08</div><h1>Plug in.<br/>Party up.</h1><p>One place to rally the crew, pick the games, and get everyone into the lobby.</p></div><div className="event-strip"><div><small>Next session</small><strong>Saturday · 6:00 PM</strong></div><div><small>Currently in</small><strong>12 players</strong></div></div></section>
    <section className="login-panel"><form onSubmit={login}><div className="status-pill"><i/> Lobby open</div><h2>Join the lobby</h2><p>Enter your player name and the shared event password.</p><label>Player name<input autoFocus value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. PacketLoss"/></label><label>Event password<input name="password" type="password" placeholder="••••••••"/></label>{error&&<div className="error">{error}</div>}<button className="primary" type="submit">Enter lobby <span>→</span></button><small className="hint">Demo password: <b>lanparty</b></small></form></section>
  </main>;

  const attendeeCount = attending ? 12 : 11;
  return <main className="app-shell">
    <header><div className="brand"><span>LP</span> Local Protocol</div><div className="user"><span>{name.slice(0,2).toUpperCase()}</span><div><small>Signed in as</small><strong>{name}</strong></div><button onClick={()=>setSignedIn(false)}>Log out</button></div></header>
    <section className="hero"><div><div className="eyebrow">UPCOMING EVENT</div><h1>Saturday LAN Night</h1><p>24 August · Doors at 5:30 PM · Games from 6:00 PM</p></div><button className={attending?"attendance active":"attendance"} onClick={()=>setAttending(!attending)}><i/>{attending?"I'm attending":"Count me in"}</button></section>
    <section className="stats"><div><small>PLAYERS LOCKED IN</small><strong>{attendeeCount}<em>/16</em></strong><span className="meter"><i style={{width:`${attendeeCount/16*100}%`}}/></span></div><div><small>TOP PICK</small><strong>CS2</strong><span>9 votes</span></div><div><small>STARTING IN</small><strong>4 days</strong><span>Bring a cable!</span></div></section>
    <section className="games-section"><div className="section-heading"><div><div className="eyebrow">GAME POLL</div><h2>What should we play?</h2></div><p>Pick as many as you’re keen for. Games unlock when enough players are attending.</p></div><div className="game-grid">{games.map((game,index)=>{const available=attendeeCount>=game.min;const voted=selected.includes(game.title);return <article className={`game-card ${!available?"locked":""}`} key={game.title} style={{"--accent":game.accent} as React.CSSProperties}><div className="rank">0{index+1}</div><div className="game-tag">{game.genre}</div><h3>{game.title}</h3><p>{game.players} · Needs {game.min}+ players</p><div className="vote-row"><strong>{game.votes+(voted?1:0)} <small>votes</small></strong><button disabled={!available} className={voted?"voted":""} onClick={()=>setSelected(voted?selected.filter(x=>x!==game.title):[...selected,game.title])}>{!available?`Unlocks at ${game.min}`:voted?"Voted ✓":"Vote"}</button></div></article>})}</div></section>
    <footer><span><i/> Lobby status: ready</span><span>Organized by Mike · Brisbane</span></footer>
  </main>;
}

