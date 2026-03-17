import { useEffect, useState } from "react";
import { getStyleProfile } from "../lib/api";
import { Link } from "react-router-dom";
export function StyleResultPage() {
  const [profile, setProfile] = useState<any>(null);
  useEffect(() => {
    getStyleProfile().then(setProfile);
  }, []);
  if (!profile)
    return (
      <main className="screen">
        <div className="small">Układamy Twój profil stylu...</div>
      </main>
    );
  return (
    <main className="screen">
      <div className="kicker">Twój archetyp</div>
      <h1 className="hero-title" style={{ marginTop: 10 }}>
        {profile.archetype}
      </h1>
      <p className="hero-sub">{profile.description}</p>
      <div className="chips" style={{ marginTop: 16 }}>
        {profile.traits.map((trait: string) => (
          <span key={trait} className="chip">
            {trait}
          </span>
        ))}
      </div>
      <div className="card" style={{ marginTop: 20 }}>
        <div className="stats">
          <div className="stat">
            <span className="small">Styl</span>
            <strong>{profile.styleScore} si</strong>
          </div>
          <div className="stat">
            <span className="small">Porządek</span>
            <strong>{profile.orderScore} si</strong>
          </div>
          <div className="stat">
            <span className="small">Care</span>
            <strong>{profile.careScore} si</strong>
          </div>
          <div className="stat">
            <span className="small">Obieg</span>
            <strong>{profile.flowScore} si</strong>
          </div>
        </div>
      </div>
      <div className="stack" style={{ marginTop: 24 }}>
        <Link to="/add-item" className="button" style={{ textAlign: "center" }}>
          Dodaj kilka rzeczy ze swojej szafy
        </Link>
        <Link
          to="/home"
          className="button secondary"
          style={{ textAlign: "center" }}
        >
          Przejdź do Home
        </Link>
      </div>
    </main>
  );
}
