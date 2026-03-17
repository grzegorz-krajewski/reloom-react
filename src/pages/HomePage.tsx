import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStyleProfile, getWardrobeItems } from "../lib/api";
import { TabBar } from "../components/TabBar";
export function HomePage() {
  const [items, setItems] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  useEffect(() => {
    getWardrobeItems().then((d: any) => setItems(d));
    getStyleProfile().then(setProfile);
  }, []);
  return (
    <div className="app-shell">
      <main className="screen">
        <div className="header-row">
          <div>
            <div className="small">Cześć, dobrze Cię widzieć.</div>
            <h2 className="section-title" style={{ marginTop: 4 }}>
              Twój Reloom
            </h2>
          </div>
          <div className="badge">v2</div>
        </div>
        {profile && (
          <div className="floating-card" style={{ marginTop: 16 }}>
            <div className="kicker">Archetyp</div>
            <h3
              style={{
                margin: "8px 0 0",
                fontSize: 26,
                letterSpacing: "-.03em",
              }}
            >
              {profile.archetype}
            </h3>
            <p className="small" style={{ marginTop: 8 }}>
              {profile.description}
            </p>
            <div className="progress">
              <span
                style={{ width: `${Math.min(profile.styleScore, 100)}%` }}
              />
            </div>
          </div>
        )}
        <div className="stats-v2" style={{ marginTop: 16 }}>
        <div className="stat-hero">
            <div className="stat-top">
            <div>
                <div className="stat-label">Styl</div>
                <div className="stat-sub">Twój główny kierunek</div>
            </div>
            <span className="stat-pill">core</span>
            </div>

            <div className="stat-value hero">{profile?.styleScore ?? 0} si</div>

            <p className="stat-copy">
            Twój profil jest już dość wyraźny. Reloom zaczyna dobrze rozumieć,
            co naprawdę do Ciebie pasuje.
            </p>

            <div className="stat-progress">
            <span style={{ width: `${Math.min(profile?.styleScore ?? 0, 100)}%` }} />
            </div>
        </div>

        <div className="stat-box warm">
            <div className="stat-top">
            <div>
                <div className="stat-label">Porządek</div>
                <div className="stat-sub">Stan garderoby</div>
            </div>
            <span className="stat-icon">◌</span>
            </div>
            <div className="stat-value small">{profile?.orderScore ?? 0} si</div>
            <p className="stat-copy small">
            Masz już pierwszą bazę rzeczy i sensowny porządek w tym, co dodane.
            </p>
        </div>

        <div className="stat-box soft">
            <div className="stat-top">
            <div>
                <div className="stat-label">Care</div>
                <div className="stat-sub">Pielęgnacja</div>
            </div>
            <span className="stat-icon">✦</span>
            </div>
            <div className="stat-value small">{profile?.careScore ?? 0} si</div>
            <p className="stat-copy small">
            Tu jest potencjał. Dodaj statusy prania, pralni i napraw.
            </p>
        </div>

        <div className="stat-box dark">
            <div className="stat-top">
            <div>
                <div className="stat-label">Obieg</div>
                <div className="stat-sub">Sprzedaż i wymiana</div>
            </div>
            <span className="stat-icon">↺</span>
            </div>
            <div className="stat-value small">{profile?.flowScore ?? 0} si</div>
            <p className="stat-copy small">
            Na razie niewiele rzeczy trafia dalej. To dobry obszar do rozwinięcia.
            </p>
        </div>
        </div>
        <div className="card" style={{ marginTop: 16 }}>
          <div className="kicker">Insight dnia</div>
          <h3
            style={{
              margin: "8px 0 4px",
              fontSize: 21,
              letterSpacing: "-.03em",
            }}
          >
            Największy efekt da Ci mały ruch
          </h3>
          <p className="small">
            Dodaj 3 rzeczy, które nosisz najczęściej. To wystarczy, żeby Reloom
            zaczął lepiej rozumieć Twoją garderobę.
          </p>
        </div>
        <div className="grid2" style={{ marginTop: 16 }}>
          <Link to="/add-item" className="choice-card">
            <h3>Dodaj rzecz</h3>
            <p>Ubranie, buty albo dodatek.</p>
          </Link>
          <Link to="/swipe" className="choice-card">
            <h3>Zrób 5 swipe'ów</h3>
            <p>Doprecyzuj swój kierunek stylu.</p>
          </Link>
        </div>
        <div style={{ marginTop: 22 }}>
          <div className="header-row">
            <h3 className="section-title" style={{ fontSize: 20 }}>
              Ostatnio dodane
            </h3>
            <Link to="/wardrobe" className="small">
              Zobacz całość
            </Link>
          </div>
          {items.length === 0 ? (
            <div className="empty-state" style={{ marginTop: 10 }}>
              Nic tu jeszcze nie ma. Dodaj pierwszą rzecz i zacznij budować
              swoją szafę.
            </div>
          ) : (
            <div className="card" style={{ marginTop: 10 }}>
              {items.slice(0, 3).map((item: any) => (
                <Link
                  key={item.id}
                  to={`/wardrobe/${item.id}`}
                  className="list-item"
                >
                  <img className="thumb" src={item.image} alt={item.name} />
                  <div>
                    <div className="item-title">{item.name}</div>
                    <div className="small">
                      {item.category} • {item.color}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <TabBar />
    </div>
  );
}
