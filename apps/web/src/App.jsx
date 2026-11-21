import React, { useMemo, useState } from "react";
import { CONNECTORS, seedStations, filterStations } from "@ev-finder/shared";

const blankStation = { name: "", city: "Bengaluru", address: "", connector: "CCS2", available: true, chargingSpeed: 50, pricePerKwh: 15 };

function StationRow({ station, onEdit }) {
  return <tr>
    <td><strong>{station.name}</strong><small>{station.address}, {station.city}</small></td>
    <td>{station.connector}</td><td>{station.chargingSpeed} kW</td>
    <td><span className={station.available ? "status available" : "status busy"}>{station.available ? "Available" : "In use"}</span></td>
    <td><button className="text-button" onClick={() => onEdit(station)}>Edit</button></td>
  </tr>;
}

export default function App() {
  const [stations, setStations] = useState(seedStations);
  const [connector, setConnector] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(blankStation);
  const [editingId, setEditingId] = useState(null);
  const visibleStations = useMemo(() => filterStations(stations, { connector, availability, search }), [stations, connector, availability, search]);

  function editStation(station) {
    setEditingId(station.id);
    setForm({ ...station });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function saveStation(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.address.trim()) return;
    if (editingId) setStations((current) => current.map((item) => item.id === editingId ? { ...form, id: editingId } : item));
    else setStations((current) => [{ ...form, id: `station-${Date.now()}` }, ...current]);
    setForm(blankStation);
    setEditingId(null);
  }

  return <main className="page">
    <header className="topbar"><div className="brand-mark">⚡</div><div><p className="eyebrow">OPERATIONS</p><h1>Charging stations</h1></div><span className="count">{stations.length} stations</span></header>
    <section className="intro"><div><p className="eyebrow">NETWORK OVERVIEW</p><h2>Keep your charging network up to date.</h2><p>Manage station details and check availability across your locations.</p></div>
      <div className="stat-card"><span>Currently available</span><strong>{stations.filter((item) => item.available).length}</strong><small>out of {stations.length} stations</small></div>
    </section>
    <section className="panel">
      <div className="section-heading"><div><h2>{editingId ? "Edit station" : "Add a station"}</h2><p>Station information shown in the mobile finder.</p></div></div>
      <form className="station-form" onSubmit={saveStation}>
        <label>Station name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Central Mall Charge Point" required /></label>
        <label>City<input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required /></label>
        <label>Address<input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Street or area" required /></label>
        <label>Connector<select value={form.connector} onChange={(e) => setForm({ ...form, connector: e.target.value })}>{CONNECTORS.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Power (kW)<input type="number" min="1" value={form.chargingSpeed} onChange={(e) => setForm({ ...form, chargingSpeed: Number(e.target.value) })} /></label>
        <label>Price / kWh<input type="number" min="0" value={form.pricePerKwh} onChange={(e) => setForm({ ...form, pricePerKwh: Number(e.target.value) })} /></label>
        <label className="check-label"><input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} /> Available now</label>
        <div className="form-actions"><button type="submit">{editingId ? "Save changes" : "Add station"}</button>{editingId && <button type="button" className="secondary" onClick={() => { setEditingId(null); setForm(blankStation); }}>Cancel</button>}</div>
      </form>
    </section>
    <section className="panel">
      <div className="section-heading"><div><h2>Station directory</h2><p>{visibleStations.length} matching stations</p></div></div>
      <div className="filters"><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, city or address" />
        <select value={connector} onChange={(e) => setConnector(e.target.value)}><option>All</option>{CONNECTORS.map((item) => <option key={item}>{item}</option>)}</select>
        <select value={availability} onChange={(e) => setAvailability(e.target.value)}><option>All</option><option>Available</option><option>In use</option></select>
      </div>
      <div className="table-wrap"><table><thead><tr><th>Station</th><th>Connector</th><th>Power</th><th>Status</th><th></th></tr></thead>
        <tbody>{visibleStations.map((station) => <StationRow key={station.id} station={station} onEdit={editStation} />)}</tbody></table>
        {visibleStations.length === 0 && <p className="empty">No stations match those filters.</p>}
      </div>
    </section>
    <footer>EV Finder · Admin workspace</footer>
  </main>;
}
