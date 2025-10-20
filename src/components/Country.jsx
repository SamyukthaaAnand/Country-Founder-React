import React from "react";
import style from "./css/Country.module.css";
import "./css/Country.css";
import { Link, NavLink } from "react-router-dom";

export default function Country({
  nameCommon,
  nameOfficial,
  altSpellings,
  area,
  capital,
  coatOfArms,
  continents,
  currencies,
  demonyms,
  flags,         
  languages,
  population,
  region,
  subregion,
  timezones,
}) {
  // Prefer API-provided flag image; fall back gracefully
  const bgUrl = flags?.svg || flags?.png;
  const bgFlag = bgUrl ? { backgroundImage: `url("${bgUrl}")` } : {};

  const capitalStr = Array.isArray(capital) ? capital.join(", ") : capital || "—";
  const continentsStr = Array.isArray(continents) ? continents.join(", ") : continents || "—";
  const timezonesStr = Array.isArray(timezones) ? timezones.join(", ") : timezones || "—";
  const languagesStr = languages ? Object.values(languages).join(", ") : "—";

  const currencyList = currencies
    ? Object.entries(currencies).map(([code, c]) => ({
        code,
        name: c?.name || code,
        symbol: c?.symbol || "",
      }))
    : [];

  return (
    <div className="section country-card">
      <div className="bg" style={bgFlag} aria-hidden="true" />
      <header className="header flex">
        <div className="left flex">
          <div className="title">{nameCommon || "Unknown"}</div>
          {coatOfArms?.svg && (
            <img
              src={coatOfArms.svg}
              alt={`${nameCommon || "Country"} coat of arms`}
              className="coat"
              loading="lazy"
            />
          )}
        </div>

        <div className="right">
          <div className="currencies flex">
            {currencyList.length ? (
              currencyList.map((c) => (
                <div className="currency flex" key={c.code}>
                  <div className="symbol">{c.symbol}</div>
                  <div className="name">{c.name}</div>
                </div>
              ))
            ) : (
              <div className="currency flex">—</div>
            )}
          </div>
        </div>
      </header>

      <main className="main flex">
        <div className="left">
          <div>Official: {nameOfficial || "—"}</div>
          <div>Capital: {capitalStr}</div>
          <div>Population: {population?.toLocaleString?.() || population || "—"}</div>
          <div>
            Area: {area ? `${area.toLocaleString?.()} km²` : "—"}
          </div>
          <div>Region: {region || "—"}</div>
          <div>Sub region: {subregion || "—"}</div>
          <div>Continents: {continentsStr}</div>
          <div>Languages: {languagesStr}</div>
          {altSpellings?.length ? (
            <div>Alt spellings: {altSpellings.join(", ")}</div>
          ) : null}
        </div>

        {/* Link: use relative routes your Router handles (`/:id`). 
            Here we pass the country name; feel free to switch to cca3 if you add it. */}
        <Link to={`/${encodeURIComponent(nameCommon || "")}`} state={{ from: "occupation" }}>
          <button className="newsBut">See news</button>
        </Link>

        <div className="right">Time Zones: {timezonesStr}</div>
      </main>
    </div>
  );
}
