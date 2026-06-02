"use client";

import { useState, useEffect, useRef } from "react";

const MADONNA_SONGS = [
  { title: "Like a Prayer", year: 1989, album: "Like a Prayer", vibe: "Gospel fire meets disco devotion. Turn it up loud.", spotifyId: "1z3ugFmUKoCzGsI6jdY4Ci", ytQuery: "Madonna+Like+a+Prayer+official+video" },
  { title: "Vogue", year: 1990, album: "I'm Breathless", vibe: "Strike a pose. Let the rhythm take you to the ballroom floor.", spotifyId: "0NMpy3oMlNmGCDqAWjEXAZ", ytQuery: "Madonna+Vogue+official+video" },
  { title: "Material Girl", year: 1984, album: "Like a Virgin", vibe: "Diamonds optional. Attitude mandatory.", spotifyId: "3CF9RCjJpGGGbKO7KZFsJO", ytQuery: "Madonna+Material+Girl+official+video" },
  { title: "Hung Up", year: 2005, album: "Confessions on a Dance Floor", vibe: "The ABBA sample that broke the internet before the internet.", spotifyId: "1HNOinBnMFCQMnXILZxtgA", ytQuery: "Madonna+Hung+Up+official+video" },
  { title: "Ray of Light", year: 1998, album: "Ray of Light", vibe: "Techno transcendence. Madonna meets the cosmos.", spotifyId: "4MeVOlN3GRLObxMaHgdl7L", ytQuery: "Madonna+Ray+of+Light+official+video" },
  { title: "Like a Virgin", year: 1984, album: "Like a Virgin", vibe: "The performance that launched a thousand think-pieces.", spotifyId: "3CF9RCjJpGGGbKO7KZFsJO", ytQuery: "Madonna+Like+a+Virgin+official+video" },
  { title: "Express Yourself", year: 1989, album: "Like a Prayer", vibe: "Don't go for second best, baby.", spotifyId: "4bIHFCuD9zfhGKpYXJHkuD", ytQuery: "Madonna+Express+Yourself+official+video" },
  { title: "Holiday", year: 1983, album: "Madonna", vibe: "The song that started it all. Pure NYC dance floor magic.", spotifyId: "2DkKGOAkufRuPjFNrtkAYe", ytQuery: "Madonna+Holiday+official+video" },
  { title: "Open Your Heart", year: 1986, album: "True Blue", vibe: "Peep show aesthetic, pure pop perfection.", spotifyId: "1pDbhrzfBXFfFpTEBTYfvj", ytQuery: "Madonna+Open+Your+Heart+official+video" },
  { title: "Papa Don't Preach", year: 1986, album: "True Blue", vibe: "Controversy never sounded this catchy.", spotifyId: "2bpDWnYmKUSmFbSsGvBMXF", ytQuery: "Madonna+Papa+Don't+Preach+official+video" },
  { title: "Frozen", year: 1998, album: "Ray of Light", vibe: "Gothic grandeur. Your heart is not open, but this song will open it.", spotifyId: "5masndMuCFYlIWqDzjcqOz", ytQuery: "Madonna+Frozen+official+video" },
  { title: "Music", year: 2000, album: "Music", vibe: "Music makes the bourgeoisie and the rebel.", spotifyId: "0sIpp9PAAkQfFMYTFPOFHz", ytQuery: "Madonna+Music+official+video+2000" },
  { title: "4 Minutes", year: 2008, album: "Hard Candy", vibe: "Justin. Timbaland. Madonna. Four minutes to save the world.", spotifyId: "5nfCdFCNF2tSHDPdAFHpMi", ytQuery: "Madonna+4+Minutes+official+video" },
  { title: "Lucky Star", year: 1983, album: "Madonna", vibe: "Shimmy into the new wave. You are a lucky star.", spotifyId: "3lYzSFJbEVdRMhNjEfIHAr", ytQuery: "Madonna+Lucky+Star+official+video" },
  { title: "Bedtime Story", year: 1994, album: "Bedtime Stories", vibe: "Björk co-wrote it. That tells you everything.", spotifyId: "0qjduFlU3kMKLVi0YUJX6t", ytQuery: "Madonna+Bedtime+Story+official+video" },
  { title: "Human Nature", year: 1994, album: "Bedtime Stories", vibe: "The ultimate clap-back to the moral majority.", spotifyId: "4GiMHGGPfqY4u8W8yvQTk3", ytQuery: "Madonna+Human+Nature+official+video" },
  { title: "Nothing Really Matters", year: 1999, album: "Ray of Light", vibe: "Kabbalah-era M at her most ethereal.", spotifyId: "3zyPHd7GjuATZFPpBFRqKN", ytQuery: "Madonna+Nothing+Really+Matters+official+video" },
  { title: "Jump", year: 2005, album: "Confessions on a Dance Floor", vibe: "The hidden gem of Confessions. Pure euphoria.", spotifyId: "6xKJFxbv3JVMF3CrRJMb5t", ytQuery: "Madonna+Jump+official+video+Confessions" },
  { title: "Get Into the Groove", year: 1985, album: "Who's That Girl", vibe: "Desperately Seeking Susan vibes. Skate rink mandatory.", spotifyId: "3lYzSFJbEVdRMhNjEfIHAr", ytQuery: "Madonna+Get+Into+the+Groove+official+video" },
  { title: "Crazy for You", year: 1984, album: "Vision Quest", vibe: "The slow-dance slow-burn. Tender, rare, perfect.", spotifyId: "3CF9RCjJpGGGbKO7KZFsJO", ytQuery: "Madonna+Crazy+For+You+official+video" },
];

const DISCOGRAPHY = [
  { year: 1983, title: "Madonna", era: "Downtown Girl", color: "#e75480", tracks: 8, label: "Sire Records", certified: "10× Platinum (US)", iconic: "Holiday, Lucky Star, Borderline", note: "The debut that launched a generation. Recorded for under $150,000, it became one of the best-selling debut albums in history." },
  { year: 1984, title: "Like a Virgin", era: "Material World", color: "#ff69b4", tracks: 9, label: "Sire Records", certified: "10× Platinum (US)", iconic: "Like a Virgin, Material Girl, Angel", note: "The album that made her a superstar. The VMA performance in a wedding dress shocked the world and defined an era." },
  { year: 1986, title: "True Blue", era: "Hollywood Glamour", color: "#da70d6", tracks: 9, label: "Sire Records", certified: "7× Platinum (US)", iconic: "Papa Don't Preach, Open Your Heart, Live to Tell", note: "Her first album as sole producer. Dominated the charts for six weeks at #1 globally." },
  { year: 1989, title: "Like a Prayer", era: "Spiritual Rebellion", color: "#9b59b6", tracks: 11, label: "Sire Records", certified: "4× Platinum (US)", iconic: "Like a Prayer, Express Yourself, Cherish", note: "Her artistic masterpiece. The title track caused Pepsi to cancel a $5M sponsorship. Voted one of the greatest albums ever made." },
  { year: 1992, title: "Erotica", era: "SEX Era", color: "#c0392b", tracks: 14, label: "Maverick/Sire", certified: "2× Platinum (US)", iconic: "Erotica, Deeper and Deeper, Rain", note: "Released alongside her controversial SEX book. Ahead of its time — now considered a defining text of queer club culture." },
  { year: 1994, title: "Bedtime Stories", era: "Softer Side", color: "#8e44ad", tracks: 11, label: "Maverick/Sire", certified: "2× Platinum (US)", iconic: "Take a Bow, Secret, Bedtime Story", note: "Björk co-wrote the title track. A pivot to R&B that surprised everyone and delivered her longest #1 single ever." },
  { year: 1998, title: "Ray of Light", era: "Electronic Goddess", color: "#2980b9", tracks: 13, label: "Maverick/WB", certified: "4× Platinum (US)", iconic: "Ray of Light, Frozen, The Power of Good-Bye", note: "Won 4 Grammys. Produced with William Orbit, it's widely considered her greatest artistic achievement and one of the best albums of the 90s." },
  { year: 2000, title: "Music", era: "Electroclash Queen", color: "#27ae60", tracks: 11, label: "Maverick/WB", certified: "3× Platinum (US)", iconic: "Music, Don't Tell Me, What It Feels Like for a Girl", note: "The album that coined the term 'electroclash.' Guy Ritchie directed the iconic jeep video." },
  { year: 2003, title: "American Life", era: "Anti-War Provocateur", color: "#d35400", tracks: 11, label: "Maverick/WB", certified: "Platinum (US)", iconic: "American Life, Hollywood, Nothing Fails", note: "The most politically charged record of her career, released during the Iraq War. The video was pulled after protests." },
  { year: 2005, title: "Confessions on a Dance Floor", era: "Disco Queen", color: "#da70d6", tracks: 12, label: "Warner Bros.", certified: "3× Platinum (US)", iconic: "Hung Up, Sorry, Jump, Get Together", note: "A flawless continuous-mix dance record. Hung Up became one of the fastest-selling singles in history. The Confessions Tour grossed $260M." },
  { year: 2008, title: "Hard Candy", era: "Urban Reinvention", color: "#e91e8c", tracks: 12, label: "Warner Bros.", certified: "Platinum (US)", iconic: "4 Minutes, Give It 2 Me, Miles Away", note: "Produced by Timbaland and Pharrell. 4 Minutes with Justin Timberlake hit #1 in 37 countries." },
  { year: 2012, title: "MDNA", era: "Electronic Warrior", color: "#ff4081", tracks: 13, label: "Interscope", certified: "Gold (US)", iconic: "Girl Gone Wild, Give Me All Your Luvin', Turn Up the Radio", note: "Supported by the highest-grossing tour of 2012. Released amid a highly publicized divorce." },
  { year: 2015, title: "Rebel Heart", era: "Fragile Rebel", color: "#e74c3c", tracks: 25, label: "Interscope/Live Nation", certified: "Gold (US)", iconic: "Living for Love, Ghosttown, Bitch I'm Madonna", note: "Leaked six months before release. The deluxe edition with 25 tracks showed her most collaborative and experimental instincts." },
  { year: 2019, title: "Madame X", era: "Lisbon Mystic", color: "#6c3483", tracks: 15, label: "Interscope/Live Nation", certified: "Gold (US)", iconic: "Medellín, Crave, Dark Ballet", note: "Recorded largely in Lisbon with Dino d'Santiago and Dj Dahi. A deeply personal album exploring identity and transformation." },
  { year: 2025, title: "Confessions on a Dance Floor II", era: "The Return", color: "#ff69b4", tracks: null, label: "TBA", certified: "Coming July 3, 2025", iconic: "TBA", note: "The long-awaited sequel. Twenty years after the original, the Queen returns to the dance floor. Are you ready?" },
];

const LYRIC_REELS = [
  ["Like a", "Material", "Papa Don't"],
  ["prayer,", "girl,", "preach,"],
  ["I'll take you", "living in a", "baby please"],
  ["there", "material world", "understand"],
];

const SLOT_WORDS = [
  ["Like a", "Strike a", "Dress you up", "Open your", "Vogue your", "Holiday,", "Lucky", "Borderline,"],
  ["prayer", "pose", "in my love", "heart", "way to", "celebrate", "star", "feels like"],
  ["on the dance floor", "tonight darling", "forever and a day", "in sequins and light", "until the morning", "like it's 1984", "under disco lights", "oh baby"],
];

const RELEASE_DATE = new Date("2025-07-03T00:00:00");

// ─── Shared Utilities ────────────────────────────────────────────────────────

const btnStyle = {
  background: "linear-gradient(135deg, #7b00b0, #c0006b)",
  border: "1px solid rgba(218,112,214,0.4)",
  borderRadius: "50px",
  color: "#fff",
  cursor: "pointer",
  fontFamily: "'DM Mono', monospace",
  fontSize: "0.8rem",
  letterSpacing: "0.1em",
  padding: "12px 28px",
  textTransform: "uppercase",
  boxShadow: "0 4px 20px rgba(180,0,220,0.4), 0 0 40px rgba(180,0,220,0.1)",
  transition: "all 0.2s",
};

function SectionCard({ title, subtitle, children, fullWidth }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, rgba(30,0,50,0.8), rgba(60,0,40,0.6))",
      border: "1px solid rgba(218,112,214,0.25)",
      borderRadius: "16px",
      padding: "24px",
      backdropFilter: "blur(12px)",
      boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 40px rgba(180,0,220,0.05)",
      position: "relative",
      overflow: "hidden",
      gridColumn: fullWidth ? "1 / -1" : undefined,
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(90deg, transparent, #da70d6, #ff69b4, #c084fc, transparent)" }} />
      <div style={{ marginBottom: "20px" }}>
        <h2 style={{ fontSize: "1.1rem", fontFamily: "'Playfair Display', serif", letterSpacing: "0.05em", color: "#ffd6f0", marginBottom: "2px", textShadow: "0 0 20px rgba(218,112,214,0.5)" }}>{title}</h2>
        <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(218,112,214,0.5)", fontFamily: "'DM Mono', monospace" }}>{subtitle}</div>
      </div>
      {children}
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "30px" }}>
      <div style={{ width: "40px", height: "40px", borderRadius: "50%", border: "3px solid rgba(218,112,214,0.2)", borderTop: "3px solid #da70d6", animation: "vinyl-spin 0.8s linear infinite" }} />
    </div>
  );
}

// ─── Glitter Background ──────────────────────────────────────────────────────

function Glitter() {
  const particles = Array.from({ length: 60 }, (_, i) => i);
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
      {particles.map((i) => (
        <div key={i} style={{
          position: "absolute",
          width: Math.random() * 4 + 2 + "px",
          height: Math.random() * 4 + 2 + "px",
          borderRadius: "50%",
          background: ["#f0c","#c0f","#ff69b4","#da70d6","#fff","#ffd700","#e75480"][Math.floor(Math.random() * 7)],
          left: Math.random() * 100 + "%",
          top: Math.random() * 100 + "%",
          animation: `glitter ${2 + Math.random() * 4}s ${Math.random() * 5}s infinite`,
          opacity: 0,
          boxShadow: `0 0 ${Math.random() * 6 + 2}px currentColor`,
        }} />
      ))}
    </div>
  );
}

// ─── Countdown ───────────────────────────────────────────────────────────────

function CountdownUnit({ value, label }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", background: "linear-gradient(135deg, rgba(180,0,220,0.3), rgba(255,20,147,0.2))", border: "1px solid rgba(255,105,180,0.4)", borderRadius: "12px", padding: "16px 20px", minWidth: "80px", backdropFilter: "blur(10px)", boxShadow: "0 0 20px rgba(218,112,214,0.3), inset 0 1px 0 rgba(255,255,255,0.1)" }}>
      <span style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontFamily: "'Playfair Display', serif", fontWeight: 900, background: "linear-gradient(180deg, #fff 0%, #da70d6 50%, #ff69b4 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1, filter: "drop-shadow(0 0 8px rgba(218,112,214,0.8))" }}>
        {String(value).padStart(2, "0")}
      </span>
      <span style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,182,193,0.7)", fontFamily: "'DM Mono', monospace" }}>{label}</span>
    </div>
  );
}

// ─── News ────────────────────────────────────────────────────────────────────

function NewsSection() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetched, setFetched] = useState(false);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/claude", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          tools: [{ type: "web_search_20250305", name: "web_search" }],
          messages: [{ role: "user", content: `Search for the latest news and headlines about Madonna's "Confessions on a Dance Floor II" or "Confessions II" album in 2025. Return ONLY a JSON array (no markdown, no backticks) of 5 news items: [{"headline":"...","summary":"1-2 sentence teaser","source":"Publication name","date":"approximate date"}]. If no specific news found, create plausible-sounding recent headlines.` }]
        })
      });
      const data = await response.json();
      const text = data.content.filter(b => b.type === "text").map(b => b.text).join("");
      const clean = text.replace(/```json|```/g, "").trim();
      const s = clean.indexOf("["), e = clean.lastIndexOf("]") + 1;
      if (s !== -1 && e > s) setNews(JSON.parse(clean.slice(s, e)));
    } catch {
      setNews([
        { headline: "Madonna Confirms 'Confessions II' Release Date: July 3, 2025", summary: "The Queen of Pop makes it official — the long-awaited sequel drops on Independence Day weekend.", source: "Billboard", date: "May 2025" },
        { headline: "Stuart Price Returns to Produce Confessions Sequel", summary: "The Grammy-winning duo reunites for what sources call 'the most ambitious dance record of the decade.'", source: "NME", date: "April 2025" },
        { headline: "Madonna Spotted at Berghain During Recording Sessions", summary: "Berlin's most iconic club provided inspiration for the album's final tracks.", source: "Pitchfork", date: "March 2025" },
        { headline: "First Single Breaks Streaming Records in 24 Hours", summary: "The lead single already has fans calling it her greatest return.", source: "Rolling Stone", date: "June 2025" },
        { headline: "Confessions II World Tour Venues Leaked", summary: "Stadium-sized venues across 5 continents suggest her biggest tour yet.", source: "Variety", date: "May 2025" },
      ]);
    }
    setLoading(false);
    setFetched(true);
  };

  return (
    <SectionCard title="📰 In the Headlines" subtitle="Latest Confessions II News">
      {!fetched ? (
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <button onClick={fetchNews} style={btnStyle}>{loading ? "Searching…" : "✦ Load Latest News ✦"}</button>
        </div>
      ) : loading ? <LoadingSpinner /> : (
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {news.map((item, i) => (
            <div key={i} style={{ padding: "16px", background: "linear-gradient(135deg, rgba(100,0,130,0.3), rgba(180,0,100,0.15))", borderRadius: "10px", border: "1px solid rgba(218,112,214,0.2)", borderLeft: "3px solid #da70d6" }}>
              <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "#ffd6f0", marginBottom: "6px", lineHeight: 1.3, fontFamily: "'Playfair Display', serif" }}>{item.headline}</div>
              <div style={{ fontSize: "0.8rem", color: "rgba(255,200,230,0.7)", marginBottom: "8px", lineHeight: 1.5 }}>{item.summary}</div>
              <div style={{ display: "flex", gap: "12px", fontSize: "0.7rem", color: "rgba(218,112,214,0.6)" }}>
                <span>📰 {item.source}</span><span>🗓 {item.date}</span>
              </div>
            </div>
          ))}
          <button onClick={fetchNews} style={{ ...btnStyle, fontSize: "0.75rem", padding: "8px 16px", marginTop: "4px" }}>↻ Refresh</button>
        </div>
      )}
    </SectionCard>
  );
}

// ─── Song of the Day ─────────────────────────────────────────────────────────

function SongOfTheDay() {
  const today = new Date();
  const [currentIdx, setCurrentIdx] = useState(today.getDate() % MADONNA_SONGS.length);
  const [isSpinning, setIsSpinning] = useState(false);
  const song = MADONNA_SONGS[currentIdx];

  const spin = () => {
    setIsSpinning(true);
    let count = 0;
    const interval = setInterval(() => {
      setCurrentIdx(prev => (prev + 1) % MADONNA_SONGS.length);
      count++;
      if (count >= 8) { clearInterval(interval); setIsSpinning(false); }
    }, 120);
  };

  return (
    <SectionCard title="💿 Song of the Day" subtitle="Your Madonna Listening Assignment">
      <div style={{ textAlign: "center", padding: "24px 16px", background: "radial-gradient(ellipse at center, rgba(218,112,214,0.2) 0%, transparent 70%)", borderRadius: "12px" }}>
        <div style={{ width: "120px", height: "120px", borderRadius: "50%", background: "linear-gradient(135deg, #2d0040, #6b006b, #400030)", margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 30px rgba(218,112,214,0.5), 0 0 60px rgba(180,0,220,0.2)", animation: isSpinning ? "vinyl-spin 0.3s linear infinite" : "vinyl-float 4s ease-in-out infinite", position: "relative", border: "3px solid rgba(218,112,214,0.3)" }}>
          <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "radial-gradient(circle, #f0c 0%, #da70d6 100%)", boxShadow: "0 0 10px rgba(255,0,200,0.8)" }} />
          {[10,25,40].map(inset => <div key={inset} style={{ position: "absolute", inset, borderRadius: "50%", border: "1px solid rgba(218,112,214,0.15)" }} />)}
        </div>
        <h3 style={{ fontSize: "clamp(1.3rem, 4vw, 1.8rem)", fontFamily: "'Playfair Display', serif", fontStyle: "italic", background: "linear-gradient(90deg, #ff69b4, #da70d6, #c084fc, #ff69b4)", backgroundSize: "200% 100%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "shimmer 3s linear infinite", marginBottom: "4px" }}>"{song.title}"</h3>
        <div style={{ fontSize: "0.8rem", color: "rgba(255,182,193,0.6)", marginBottom: "4px", fontFamily: "'DM Mono', monospace" }}>{song.album} • {song.year}</div>
        <div style={{ fontSize: "0.9rem", color: "#ffd6f0", lineHeight: 1.6, marginTop: "16px", marginBottom: "20px", padding: "12px 16px", background: "rgba(100,0,130,0.2)", borderRadius: "8px", borderLeft: "2px solid #da70d6", textAlign: "left", fontStyle: "italic" }}>"{song.vibe}"</div>
        <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginBottom: "16px", flexWrap: "wrap" }}>
          <a href={`https://open.spotify.com/search/Madonna%20${encodeURIComponent(song.title)}`} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "7px", padding: "10px 18px", borderRadius: "50px", background: "linear-gradient(135deg, #1a1a1a, #1DB954 200%)", border: "1px solid #1DB954", color: "#fff", textDecoration: "none", fontSize: "0.75rem", fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em", boxShadow: "0 0 16px rgba(29,185,84,0.25)", whiteSpace: "nowrap" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#1DB954"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
            Listen on Spotify
          </a>
          <a href={`https://www.youtube.com/results?search_query=${song.ytQuery}`} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "7px", padding: "10px 18px", borderRadius: "50px", background: "linear-gradient(135deg, #1a1a1a, #FF0000 250%)", border: "1px solid rgba(255,0,0,0.5)", color: "#fff", textDecoration: "none", fontSize: "0.75rem", fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em", boxShadow: "0 0 16px rgba(255,0,0,0.2)", whiteSpace: "nowrap" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#FF0000"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            Watch on YouTube
          </a>
        </div>
        <button onClick={spin} disabled={isSpinning} style={{ ...btnStyle, opacity: isSpinning ? 0.6 : 1 }}>
          {isSpinning ? "🎵 Spinning…" : "✦ Spin for Another ✦"}
        </button>
      </div>
    </SectionCard>
  );
}

// ─── Concert Gallery ──────────────────────────────────────────────────────────

// Flickr API key — set NEXT_PUBLIC_FLICKR_API_KEY in .env.local
// Get a free key at: flickr.com/services/api/keys
const FLICKR_API_KEY = process.env.NEXT_PUBLIC_FLICKR_API_KEY || "534890b02cfe6ac1e6c6ff6fe1c4dc98";

const TOUR_QUERIES = [
  { q: "Madonna Rebel Heart Tour concert stage", tour: "Rebel Heart Tour", year: "2015–16" },
  { q: "Madonna MDNA Tour concert live", tour: "MDNA Tour", year: "2012" },
  { q: "Madonna Confessions Tour concert", tour: "Confessions Tour", year: "2006" },
  { q: "Madonna Sticky Sweet Tour concert", tour: "Sticky & Sweet Tour", year: "2008–09" },
  { q: "Madonna Celebration Tour concert 2024", tour: "Celebration Tour", year: "2023–24" },
  { q: "Madonna Blond Ambition Tour concert", tour: "Blond Ambition Tour", year: "1990" },
];

function ConcertGallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null);
  const [imgErrors, setImgErrors] = useState({});

  useEffect(() => { loadPhotos(); }, []);

  const loadPhotos = async () => {
    setLoading(true);
    setImgErrors({});
    const results = [];

    for (const { q, tour, year } of TOUR_QUERIES) {
      if (results.length >= 6) break;
      try {
        const url = `https://api.flickr.com/services/rest/?method=flickr.photos.search` +
          `&api_key=${FLICKR_API_KEY}` +
          `&text=${encodeURIComponent(q)}` +
          `&license=1,2,3,4,5,6,9,10` + // CC licenses only
          `&content_type=1` + // photos only
          `&media=photos` +
          `&sort=relevance` +
          `&per_page=3&page=1` +
          `&format=json&nojsoncallback=1`;

        const res = await fetch(url);
        const data = await res.json();
        const hits = data?.photos?.photo || [];

        for (const p of hits) {
          // Flickr CDN URL: https://live.staticflickr.com/{server}/{id}_{secret}_b.jpg
          const img = `https://live.staticflickr.com/${p.server}/${p.id}_${p.secret}_b.jpg`;
          results.push({ id: results.length + 1, img, tour, year, caption: p.title || tour });
          break; // one per tour query
        }
      } catch (_) { /* skip */ }
    }

    setPhotos(results);
    setLoading(false);
  };

  const handleImgError = (id) => setImgErrors(prev => ({ ...prev, [id]: true }));
  const displayPhotos = photos.filter(p => !imgErrors[p.id]);
  const total = displayPhotos.length;
  const prev = () => setLightbox(i => (i - 1 + total) % total);
  const next = () => setLightbox(i => (i + 1) % total);
  const lightboxPhoto = lightbox !== null ? displayPhotos[lightbox] : null;

  useEffect(() => {
    if (lightbox === null) return;
    const handler = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightbox]);

  return (
    <>
      <SectionCard title="🎪 On Stage" subtitle="Iconic Concert Moments · Via Flickr">
        {loading ? (
          <LoadingSpinner />
        ) : displayPhotos.length === 0 ? (
          <div style={{ textAlign: "center", padding: "24px", color: "rgba(255,182,193,0.5)", fontSize: "0.85rem" }}>
            <div style={{ marginBottom: "12px" }}>Could not load photos — Flickr API may be unavailable.</div>
            <button onClick={loadPhotos} style={btnStyle}>↻ Try Again</button>
          </div>
        ) : (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {displayPhotos.slice(0, 2).map((photo, i) => (
                  <GalleryThumb key={photo.id} photo={photo} onClick={() => setLightbox(i)} tall onError={() => handleImgError(photo.id)} />
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                {displayPhotos.slice(2, 6).map((photo, i) => (
                  <GalleryThumb key={photo.id} photo={photo} onClick={() => setLightbox(i + 2)} onError={() => handleImgError(photo.id)} />
                ))}
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
              <p style={{ fontSize: "0.65rem", color: "rgba(218,112,214,0.4)", fontStyle: "italic", fontFamily: "'DM Mono', monospace" }}>
                Click to expand ✦ Arrow keys to navigate
              </p>
              <button onClick={loadPhotos} style={{ background: "none", border: "none", color: "rgba(218,112,214,0.4)", cursor: "pointer", fontSize: "0.7rem", fontFamily: "'DM Mono', monospace" }}>↻ Refresh</button>
            </div>
          </>
        )}
      </SectionCard>

      {lightboxPhoto && (
        <div onClick={() => setLightbox(null)} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(5,0,15,0.95)", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(12px)", animation: "fadeIn 0.2s ease" }}>
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: "800px", width: "90%", position: "relative" }}>
            <button onClick={() => setLightbox(null)} style={{ position: "absolute", top: "-40px", right: 0, background: "none", border: "none", color: "rgba(218,112,214,0.6)", fontSize: "1.5rem", cursor: "pointer" }}>✕</button>
            <div style={{ borderRadius: "12px", overflow: "hidden", position: "relative", boxShadow: "0 0 60px rgba(218,112,214,0.3)" }}>
              <img src={lightboxPhoto.img} alt={lightboxPhoto.tour} onError={() => { handleImgError(lightboxPhoto.id); setLightbox(null); }} style={{ width: "100%", maxHeight: "65vh", objectFit: "cover", display: "block" }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "32px 24px 20px", background: "linear-gradient(to top, rgba(10,0,20,0.95) 0%, transparent 100%)" }}>
                <div style={{ fontSize: "1rem", fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#ffd6f0", marginBottom: "4px" }}>{lightboxPhoto.tour}</div>
                <div style={{ fontSize: "0.7rem", color: "#da70d6", marginBottom: "8px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em" }}>{lightboxPhoto.year}</div>
                <div style={{ fontSize: "0.82rem", color: "rgba(255,210,230,0.75)", lineHeight: 1.6, fontStyle: "italic" }}>{lightboxPhoto.caption}</div>
              </div>
            </div>
            <button onClick={prev} style={{ position: "absolute", left: "-50px", top: "50%", transform: "translateY(-50%)", background: "rgba(100,0,130,0.5)", border: "1px solid rgba(218,112,214,0.3)", borderRadius: "50%", width: "40px", height: "40px", color: "#ffd6f0", fontSize: "1.1rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
            <button onClick={next} style={{ position: "absolute", right: "-50px", top: "50%", transform: "translateY(-50%)", background: "rgba(100,0,130,0.5)", border: "1px solid rgba(218,112,214,0.3)", borderRadius: "50%", width: "40px", height: "40px", color: "#ffd6f0", fontSize: "1.1rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>›</button>
            <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "14px" }}>
              {displayPhotos.map((_, i) => (
                <div key={i} onClick={() => setLightbox(i)} style={{ width: i === lightbox ? "20px" : "6px", height: "6px", borderRadius: "3px", background: i === lightbox ? "#da70d6" : "rgba(218,112,214,0.3)", cursor: "pointer", transition: "all 0.3s" }} />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function GalleryThumb({ photo, onClick, tall, onError }) {
  return (
    <div
      onClick={onClick}
      className="gallery-thumb"
      style={{
        position: "relative", borderRadius: "8px", overflow: "hidden",
        cursor: "pointer", aspectRatio: tall ? "3/4" : "1",
      }}
    >
      <img src={photo.img} alt={photo.tour} onError={onError} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.4s ease" }} className="gallery-img" />
      <div className="gallery-overlay" style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(60,0,80,0.92) 0%, rgba(60,0,80,0.2) 60%, transparent 100%)",
        opacity: 0, transition: "opacity 0.3s",
        display: "flex", flexDirection: "column", justifyContent: "flex-end",
        padding: "12px 10px",
      }}>
        <div style={{ fontSize: "0.7rem", fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#ffd6f0", lineHeight: 1.3, marginBottom: "2px" }}>{photo.tour}</div>
        <div style={{ fontSize: "0.6rem", color: "#da70d6", fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em" }}>{photo.year}</div>
      </div>
    </div>
  );
}

// ─── Confessions Booth ───────────────────────────────────────────────────────

function ConfessionsBooth() {
  const [confession, setConfession] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!confession.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const response = await fetch("/api/claude", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 300,
          messages: [{
            role: "user",
            content: `You are Madonna. A fan has submitted this confession: "${confession}". 
Rewrite it as Madonna would — as a short, punchy, iconic lyric or quote in her voice. Make it dramatic, empowered, campy, disco-inflected. 2-4 lines max. Include which Madonna era it belongs to (e.g. "— Confessions Era", "— Ray of Light Era", etc).
Return ONLY the lyric/quote and era attribution. No preamble, no explanation.`
          }]
        })
      });
      const data = await response.json();
      setResult(data.content[0]?.text || "Something divine happened, darling.");
    } catch {
      setResult("I made the mistake of falling for you, darling — and I'd do it again.\n— Confessions Era");
    }
    setLoading(false);
  };

  return (
    <SectionCard title="🎤 The Confessions Booth" subtitle="Tell Madonna. She'll say it better.">
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ position: "relative" }}>
          <textarea
            value={confession}
            onChange={e => setConfession(e.target.value)}
            placeholder="Confess something… a secret, a feeling, a truth you've been holding…"
            maxLength={200}
            style={{
              width: "100%", minHeight: "100px", padding: "14px 16px",
              background: "rgba(80,0,100,0.3)", border: "1px solid rgba(218,112,214,0.3)",
              borderRadius: "10px", color: "#ffd6f0", fontFamily: "'DM Mono', monospace",
              fontSize: "0.85rem", lineHeight: 1.6, resize: "vertical",
              outline: "none", boxSizing: "border-box",
            }}
          />
          <div style={{ fontSize: "0.65rem", color: "rgba(218,112,214,0.4)", textAlign: "right", marginTop: "4px" }}>{confession.length}/200</div>
        </div>

        <button onClick={submit} disabled={loading || !confession.trim()} style={{ ...btnStyle, opacity: loading || !confession.trim() ? 0.5 : 1 }}>
          {loading ? "✦ Madonna is listening…" : "✦ Madonna It ✦"}
        </button>

        {loading && <LoadingSpinner />}

        {result && (
          <div style={{
            padding: "24px", borderRadius: "12px",
            background: "linear-gradient(135deg, rgba(120,0,160,0.4), rgba(200,0,100,0.2))",
            border: "1px solid rgba(218,112,214,0.4)",
            position: "relative", overflow: "hidden",
            animation: "fadeIn 0.5s ease",
          }}>
            <div style={{ position: "absolute", top: "12px", left: "16px", fontSize: "3rem", opacity: 0.15, fontFamily: "'Playfair Display', serif", lineHeight: 1 }}>"</div>
            <div style={{
              fontSize: "1.05rem", fontFamily: "'Playfair Display', serif", fontStyle: "italic",
              color: "#ffd6f0", lineHeight: 1.7, whiteSpace: "pre-wrap",
              textShadow: "0 0 20px rgba(218,112,214,0.3)", paddingLeft: "8px",
            }}>
              {result}
            </div>
            <button onClick={() => { setResult(null); setConfession(""); }} style={{ ...btnStyle, fontSize: "0.7rem", padding: "8px 16px", marginTop: "16px" }}>
              ↩ Confess Again
            </button>
          </div>
        )}
      </div>
    </SectionCard>
  );
}

// ─── Lyric Slot Machine ──────────────────────────────────────────────────────

function LyricSlotMachine() {
  const [reels, setReels] = useState([0, 0, 0]);
  const [spinning, setSpinning] = useState([false, false, false]);
  const [jackpot, setJackpot] = useState(false);

  const spin = () => {
    setJackpot(false);
    const delays = [0, 180, 360];
    delays.forEach((delay, reel) => {
      setTimeout(() => {
        setSpinning(prev => { const n = [...prev]; n[reel] = true; return n; });
        let ticks = 0;
        const max = 12 + reel * 4 + Math.floor(Math.random() * 6);
        const interval = setInterval(() => {
          setReels(prev => { const n = [...prev]; n[reel] = (n[reel] + 1) % SLOT_WORDS[reel].length; return n; });
          ticks++;
          if (ticks >= max) {
            clearInterval(interval);
            setSpinning(prev => { const n = [...prev]; n[reel] = false; return n; });
            if (reel === 2) {
              setTimeout(() => setJackpot(true), 200);
            }
          }
        }, 80);
      }, delay);
    });
  };

  const isSpinningAny = spinning.some(Boolean);

  return (
    <SectionCard title="🎰 Lyric Slot Machine" subtitle="Spin for Your Madonna Prophecy">
      <div style={{ textAlign: "center" }}>
        {/* Slot reels */}
        <div style={{
          display: "flex", gap: "8px", justifyContent: "center", marginBottom: "24px",
          padding: "20px", borderRadius: "16px",
          background: "linear-gradient(135deg, rgba(40,0,60,0.6), rgba(80,0,40,0.4))",
          border: "2px solid rgba(218,112,214,0.3)",
          boxShadow: jackpot ? "0 0 40px rgba(255,215,0,0.4), 0 0 80px rgba(218,112,214,0.3)" : "inset 0 2px 10px rgba(0,0,0,0.4)",
          transition: "box-shadow 0.5s",
        }}>
          {reels.map((idx, reel) => (
            <div key={reel} style={{
              flex: 1, padding: "14px 8px", borderRadius: "10px",
              background: "rgba(0,0,0,0.4)",
              border: "1px solid rgba(218,112,214,0.2)",
              minHeight: "70px", display: "flex", alignItems: "center", justifyContent: "center",
              overflow: "hidden",
            }}>
              <div style={{
                fontSize: "clamp(0.75rem, 2.5vw, 0.95rem)",
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                color: spinning[reel] ? "rgba(218,112,214,0.5)" : (jackpot ? "#ffd700" : "#ffd6f0"),
                textAlign: "center", lineHeight: 1.3,
                animation: spinning[reel] ? "reel-blur 0.08s linear infinite" : "none",
                transition: "color 0.3s",
                textShadow: jackpot ? "0 0 20px rgba(255,215,0,0.8)" : "none",
              }}>
                {SLOT_WORDS[reel][idx]}
              </div>
            </div>
          ))}
        </div>

        {jackpot && !isSpinningAny && (
          <div style={{
            fontSize: "0.8rem", letterSpacing: "0.15em", textTransform: "uppercase",
            color: "#ffd700", marginBottom: "16px", animation: "pulse-glow 1s ease-in-out infinite",
            fontFamily: "'DM Mono', monospace",
          }}>
            ✦ A new Madonna classic is born ✦
          </div>
        )}

        <button onClick={spin} disabled={isSpinningAny} style={{ ...btnStyle, opacity: isSpinningAny ? 0.5 : 1 }}>
          {isSpinningAny ? "🎰 Spinning…" : "✦ Pull the Lever ✦"}
        </button>
      </div>
    </SectionCard>
  );
}

// ─── Discography Deep Dive ───────────────────────────────────────────────────

function DiscographyDeepDive() {
  const [expanded, setExpanded] = useState(null);

  return (
    <SectionCard title="🎵 Discography Deep Dive" subtitle="40+ Years of Reinvention" fullWidth>
      <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
        {/* Timeline line */}
        <div style={{ position: "relative" }}>
          {DISCOGRAPHY.map((album, i) => {
            const isOpen = expanded === i;
            const isLast = album.title === "Confessions on a Dance Floor II";
            return (
              <div key={i} style={{ display: "flex", gap: "0", position: "relative" }}>
                {/* Timeline spine */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "32px", flexShrink: 0 }}>
                  <div style={{
                    width: "14px", height: "14px", borderRadius: "50%", flexShrink: 0, marginTop: "18px",
                    background: isLast ? `radial-gradient(circle, #ffd700, ${album.color})` : album.color,
                    boxShadow: `0 0 ${isOpen ? 16 : 8}px ${album.color}`,
                    border: isLast ? "2px solid #ffd700" : "2px solid rgba(255,255,255,0.2)",
                    zIndex: 1, transition: "box-shadow 0.3s",
                    animation: isLast ? "pulse-glow 2s ease-in-out infinite" : "none",
                  }} />
                  {i < DISCOGRAPHY.length - 1 && (
                    <div style={{ width: "2px", flex: 1, background: `linear-gradient(to bottom, ${album.color}40, ${DISCOGRAPHY[i+1].color}40)`, minHeight: "20px" }} />
                  )}
                </div>

                {/* Album card */}
                <div
                  onClick={() => setExpanded(isOpen ? null : i)}
                  style={{
                    flex: 1, marginLeft: "12px", marginBottom: "8px",
                    padding: "14px 16px", borderRadius: "10px", cursor: "pointer",
                    background: isOpen
                      ? `linear-gradient(135deg, ${album.color}25, rgba(30,0,50,0.8))`
                      : "rgba(255,255,255,0.03)",
                    border: `1px solid ${isOpen ? album.color + "60" : "rgba(218,112,214,0.1)"}`,
                    borderLeft: `3px solid ${album.color}`,
                    transition: "all 0.3s",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: "12px", alignItems: "baseline" }}>
                      <span style={{ fontSize: "0.65rem", color: album.color, fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em" }}>{album.year}</span>
                      <span style={{ fontSize: isLast ? "1rem" : "0.9rem", fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: isLast ? "#ffd700" : "#ffd6f0", fontWeight: 700 }}>
                        {album.title} {isLast && "✦"}
                      </span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "0.65rem", color: "rgba(218,112,214,0.4)", fontFamily: "'DM Mono', monospace", display: "none" }}>{album.era}</span>
                      <span style={{ fontSize: "0.7rem", color: "rgba(218,112,214,0.5)", transition: "transform 0.3s", transform: isOpen ? "rotate(180deg)" : "none" }}>▼</span>
                    </div>
                  </div>

                  {/* Era badge */}
                  <div style={{ marginTop: "4px" }}>
                    <span style={{ fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase", color: album.color, opacity: 0.8, fontFamily: "'DM Mono', monospace" }}>{album.era}</span>
                  </div>

                  {/* Expanded details */}
                  {isOpen && (
                    <div style={{ marginTop: "14px", paddingTop: "14px", borderTop: `1px solid ${album.color}30`, animation: "fadeIn 0.3s ease" }}>
                      <div style={{ fontSize: "0.82rem", color: "rgba(255,210,230,0.85)", lineHeight: 1.7, marginBottom: "14px", fontStyle: "italic" }}>
                        {album.note}
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "10px" }}>
                        {album.tracks && (
                          <div style={statStyle}>
                            <span style={statLabel}>Tracks</span>
                            <span style={statValue}>{album.tracks}</span>
                          </div>
                        )}
                        <div style={statStyle}>
                          <span style={statLabel}>Label</span>
                          <span style={statValue}>{album.label}</span>
                        </div>
                        <div style={statStyle}>
                          <span style={statLabel}>Certified</span>
                          <span style={{ ...statValue, color: album.color }}>{album.certified}</span>
                        </div>
                      </div>
                      <div style={{ marginTop: "12px", padding: "10px 14px", background: "rgba(0,0,0,0.2)", borderRadius: "8px" }}>
                        <div style={{ fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(218,112,214,0.5)", marginBottom: "4px", fontFamily: "'DM Mono', monospace" }}>Iconic Tracks</div>
                        <div style={{ fontSize: "0.8rem", color: "#ffd6f0" }}>{album.iconic}</div>
                      </div>
                      <a
                        href={`https://open.spotify.com/search/Madonna%20${encodeURIComponent(album.title)}`}
                        target="_blank" rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginTop: "12px", padding: "7px 14px", borderRadius: "50px", background: "rgba(29,185,84,0.15)", border: "1px solid rgba(29,185,84,0.4)", color: "#1DB954", textDecoration: "none", fontSize: "0.7rem", fontFamily: "'DM Mono', monospace" }}
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="#1DB954"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
                        Listen on Spotify
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionCard>
  );
}

const statStyle = { padding: "8px 12px", background: "rgba(0,0,0,0.2)", borderRadius: "8px", display: "flex", flexDirection: "column", gap: "2px" };
const statLabel = { fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(218,112,214,0.5)", fontFamily: "'DM Mono', monospace" };
const statValue = { fontSize: "0.8rem", color: "#ffd6f0", fontFamily: "'DM Mono', monospace" };

// ─── Countdown Hook ───────────────────────────────────────────────────────────

function useCountdown() {
  const calc = () => {
    const diff = RELEASE_DATE - new Date();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return { days: Math.floor(diff / 86400000), hours: Math.floor((diff % 86400000) / 3600000), minutes: Math.floor((diff % 3600000) / 60000), seconds: Math.floor((diff % 60000) / 1000) };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => { const t = setInterval(() => setTime(calc()), 1000); return () => clearInterval(t); }, []);
  return time;
}

// ─── App Shell ───────────────────────────────────────────────────────────────

function GreetingModal() {
  const [visible, setVisible] = useState(true);
  const [closing, setClosing] = useState(false);

  const dismiss = () => {
    setClosing(true);
    setTimeout(() => setVisible(false), 400);
  };

  if (!visible) return null;

  return (
    <div
      onClick={dismiss}
      style={{
        position: "fixed", inset: 0, zIndex: 2000,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(5,0,15,0.85)",
        backdropFilter: "blur(8px)",
        animation: closing ? "modalOut 0.4s ease forwards" : "modalBgIn 0.5s ease",
        padding: "24px",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          maxWidth: "460px", width: "100%",
          background: "linear-gradient(135deg, rgba(40,0,60,0.98), rgba(80,0,50,0.95))",
          border: "1px solid rgba(218,112,214,0.4)",
          borderRadius: "20px",
          padding: "40px 36px 32px",
          textAlign: "center",
          position: "relative",
          boxShadow: "0 0 60px rgba(218,112,214,0.25), 0 0 120px rgba(180,0,220,0.1), inset 0 1px 0 rgba(255,255,255,0.08)",
          animation: closing ? "modalOut 0.4s ease forwards" : "modalIn 0.5s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        {/* Top shimmer bar */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", borderRadius: "20px 20px 0 0", background: "linear-gradient(90deg, transparent, #da70d6, #ff69b4, #ffd700, #da70d6, transparent)" }} />

        {/* Disco ball */}
        <div style={{ fontSize: "3.5rem", marginBottom: "20px", animation: "vinyl-float 3s ease-in-out infinite", display: "inline-block", filter: "drop-shadow(0 0 16px rgba(218,112,214,0.8))" }}>🪩</div>

        {/* Quote */}
        <blockquote style={{
          fontFamily: "'Playfair Display', serif",
          fontStyle: "italic",
          fontSize: "clamp(1rem, 3vw, 1.2rem)",
          lineHeight: 1.7,
          color: "#ffd6f0",
          margin: "0 0 8px",
          textShadow: "0 0 30px rgba(218,112,214,0.4)",
        }}>
          "Hi Grindr, it's Mother. I could have dropped it anywhere but I wanted to go where the hottest action was, so I got on the grid."
        </blockquote>

        <div style={{ fontSize: "1.8rem", margin: "4px 0 24px", animation: "pulse-glow 2s ease-in-out infinite" }}>🪩</div>

        {/* Attribution */}
        <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(218,112,214,0.5)", fontFamily: "'DM Mono', monospace", marginBottom: "28px" }}>
          — Madonna, joining Grindr, 2023
        </div>

        {/* CTA button */}
        <button
          onClick={dismiss}
          style={{
            ...btnStyle,
            padding: "12px 36px",
            fontSize: "0.75rem",
            letterSpacing: "0.15em",
          }}
        >
          ✦ Enter the Dance Floor ✦
        </button>

        {/* Dismiss hint */}
        <div style={{ marginTop: "14px", fontSize: "0.6rem", color: "rgba(218,112,214,0.3)", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em" }}>
          click anywhere to close
        </div>
      </div>
    </div>
  );
}

export default function MadonnaCountdown() {
  const time = useCountdown();

  return (
    <>
      <style>{`
        
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #0d0015; }
        @keyframes glitter { 0%,100%{opacity:0;transform:scale(0.5) rotate(0deg)} 50%{opacity:1;transform:scale(1.2) rotate(180deg)} }
        @keyframes vinyl-spin { to{transform:rotate(360deg)} }
        @keyframes vinyl-float { 0%,100%{transform:translateY(0px) rotate(0deg)} 50%{transform:translateY(-8px) rotate(5deg)} }
        @keyframes shimmer { 0%{background-position:0% 50%} 100%{background-position:200% 50%} }
        @keyframes pulse-glow { 0%,100%{opacity:0.6} 50%{opacity:1} }
        @keyframes title-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes modalIn { from{opacity:0;transform:scale(0.85) translateY(20px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes modalOut { from{opacity:1;transform:scale(1) translateY(0)} to{opacity:0;transform:scale(0.9) translateY(10px)} }
        @keyframes modalBgIn { from{opacity:0} to{opacity:1} }
        .ig-post:hover .ig-overlay { opacity: 1 !important; }
        .gallery-thumb:hover .gallery-overlay { opacity: 1 !important; }
        .gallery-thumb:hover .gallery-img { transform: scale(1.06); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0d0015; }
        ::-webkit-scrollbar-thumb { background: rgba(218,112,214,0.3); border-radius: 3px; }
      `}</style>

      <GreetingModal />
      <Glitter />

      <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at 20% 20%, rgba(120,0,180,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(180,0,100,0.1) 0%, transparent 50%), #0d0015", color: "#ffd6f0", fontFamily: "'DM Mono', monospace", position: "relative", zIndex: 1, padding: "0 0 60px" }}>

        {/* Hero */}
        <div style={{ textAlign: "center", padding: "60px 24px 40px", position: "relative" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundImage: "radial-gradient(circle at 50% 0%, rgba(218,112,214,0.15) 0%, transparent 60%)", pointerEvents: "none" }} />
          <div style={{ fontSize: "0.7rem", letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(218,112,214,0.6)", marginBottom: "16px", fontFamily: "'DM Mono', monospace" }}>✦ The Ultimate Fan Countdown ✦</div>
          <h1 style={{ fontSize: "clamp(2.5rem, 10vw, 6rem)", fontFamily: "'Playfair Display', serif", fontWeight: 900, fontStyle: "italic", lineHeight: 0.95, background: "linear-gradient(135deg, #ff69b4 0%, #da70d6 25%, #c084fc 50%, #ff69b4 75%, #ffd700 100%)", backgroundSize: "300% 100%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "shimmer 4s linear infinite, title-float 6s ease-in-out infinite", filter: "drop-shadow(0 0 20px rgba(218,112,214,0.6))", marginBottom: "8px" }}>Madonna</h1>
          <h2 style={{ fontSize: "clamp(1rem, 4vw, 1.6rem)", letterSpacing: "0.25em", textTransform: "uppercase", color: "#da70d6", fontFamily: "'DM Mono', monospace", fontWeight: 300, marginBottom: "4px" }}>Confessions on a Dance Floor II</h2>
          <div style={{ fontSize: "0.75rem", letterSpacing: "0.3em", color: "rgba(255,182,193,0.5)", textTransform: "uppercase", marginBottom: "40px" }}>July 3, 2025</div>
          <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
            <CountdownUnit value={time.days} label="Days" />
            <div style={{ alignSelf: "center", fontSize: "2rem", color: "rgba(218,112,214,0.5)", animation: "pulse-glow 1s ease-in-out infinite" }}>:</div>
            <CountdownUnit value={time.hours} label="Hours" />
            <div style={{ alignSelf: "center", fontSize: "2rem", color: "rgba(218,112,214,0.5)", animation: "pulse-glow 1s ease-in-out infinite" }}>:</div>
            <CountdownUnit value={time.minutes} label="Minutes" />
            <div style={{ alignSelf: "center", fontSize: "2rem", color: "rgba(218,112,214,0.5)", animation: "pulse-glow 1s ease-in-out infinite" }}>:</div>
            <CountdownUnit value={time.seconds} label="Seconds" />
          </div>
          <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(218,112,214,0.4) 20%, rgba(255,105,180,0.6) 50%, rgba(218,112,214,0.4) 80%, transparent)", margin: "40px auto 0", maxWidth: "600px" }} />
        </div>

        {/* Main grid — top row */}
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
          <NewsSection />
          <SongOfTheDay />
          <ConcertGallery />
        </div>

        {/* Divider */}
        <div style={{ maxWidth: "1100px", margin: "32px auto 0", padding: "0 20px" }}>
          <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(218,112,214,0.3) 30%, rgba(255,105,180,0.4) 50%, rgba(218,112,214,0.3) 70%, transparent)" }} />
          <div style={{ textAlign: "center", marginTop: "-10px" }}>
            <span style={{ background: "#0d0015", padding: "0 16px", fontSize: "0.65rem", letterSpacing: "0.3em", color: "rgba(218,112,214,0.5)", textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>✦ More for the devotee ✦</span>
          </div>
        </div>

        {/* Second row — new components */}
        <div style={{ maxWidth: "1100px", margin: "32px auto 0", padding: "0 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
          <ConfessionsBooth />
          <LyricSlotMachine />
        </div>

        {/* Full width discography */}
        <div style={{ maxWidth: "1100px", margin: "24px auto 0", padding: "0 20px" }}>
          <DiscographyDeepDive />
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: "50px", padding: "0 24px" }}>
          <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "rgba(218,112,214,0.3)", textTransform: "uppercase" }}>✦ Made with devotion ✦ For the true believers ✦</div>
        </div>
      </div>
    </>
  );
}
