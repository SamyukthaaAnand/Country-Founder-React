import React, { useState, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Country from "./components/Country";
import MainNews from "./components/MainNews";

export default function App() 
{  const [data, setData] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const tryFetch = async (urls) => {
      for (const url of urls) {
        try {
          const res = await fetch(url);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const json = await res.json();
          if (Array.isArray(json) && json.length) return json;
        } catch (e) {
          console.warn("Fetch attempt failed:", url, e?.message);
        }
      }
      throw new Error("All country fetch attempts failed");
    };

    (async () => {
      try {
        const countries = await tryFetch([
          // Preferred: safe set of fields
          "https://restcountries.com/v3.1/all?fields=name,cca3,flags,capital,region,subregion,population,languages,altSpellings,area,continents,currencies,timezones",
          // Minimal fallback
          "https://restcountries.com/v3.1/all?fields=name,cca3,flags",
          // No filtering fallback
          "https://restcountries.com/v3.1/all",
        ]);
        setData(countries);
        setErr(null);
      } catch (e) {
        setErr(e?.message || String(e));
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  function Home() {
    return (
      <div className="Countries" style={{ padding: 16 }}>
        {/* Debug line; remove later if you want */}
        <p style={{ marginBottom: 8 }}>Countries loaded: {data.length}</p>

        {err && (
          <pre style={{ whiteSpace: "pre-wrap", color: "crimson" }}>
            ⚠️ Couldn’t load countries: {err}
          </pre>
        )}

        {data.map((country) => (
          <Country
            key={country?.cca3 || country?.name?.official || country?.name?.common}
            nameCommon={country?.name?.common}
            nameOfficial={country?.name?.official}
            altSpellings={country?.altSpellings}
            area={country?.area}
            capital={country?.capital}
            coatOfArms={country?.coatOfArms}
            continents={country?.continents}
            currencies={country?.currencies}
            demonyms={country?.demonyms}
            flags={country?.flags}                 /* NOTE: flags (object), not flag */
            languages={country?.languages}
            population={country?.population}
            region={country?.region}
            subregion={country?.subregion}
            timezones={country?.timezones}
          />
        ))}
      </div>
    );
  }

  return (
    // If you deploy on GitHub Pages at /Country-Founder-React, you can do:
    // <BrowserRouter basename="/Country-Founder-React">
    <BrowserRouter>
      <div className="App">
        {/* Overlay only while loading */}
        {!loaded && (
          <div className="loading flex">
            <div className="loadingAnim"></div>
          </div>
        )}

        <Routes>
          {/* Local dev */}
          <Route path="/" element={<Home />} />
          <Route path="/:id" element={<MainNews />} />

          {/* Keep these if not using basename for GH Pages */}
          <Route path="/Country-Founder-React/" element={<Home />} />
          <Route path="/Country-Founder-React/:id" element={<MainNews />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
