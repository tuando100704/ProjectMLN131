import { useState } from "react";
import Select from "react-select";
import vietnam from "@svg-maps/vietnam";

import { ethnicGroups } from "./data/ethnicGroups";
import { PROVINCES } from "./data/provinces";

export default function App() {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);

  // Convert ethnicGroups → react-select options
  const options = ethnicGroups.map((e) => ({
    value: e.name,
    label: e.name,
    data: e,
  }));

  // Check tỉnh có active không
  const isActive = (id) => {
    if (!selected) return false;
    return selected.provinces.includes(id);
  };

  // Lấy tên tỉnh
  const getProvinceName = (id) =>
    PROVINCES.find((p) => p.id === id)?.name || id;

  // Khi chọn dân tộc
  const handleChange = (option) => {
    setSelected(option?.data || null);
  };

  return (
    <div className="app">
      {/* LEFT */}
      <div className="sidebar">
        <h2>54 Dân Tộc Việt Nam</h2>

        <Select
          options={options}
          placeholder="Tìm dân tộc..."
          isClearable
          onChange={handleChange}
          className="ethnic-select"
        />
      </div>

      {/* MAP */}
      <div className="map">
        <svg
          viewBox={vietnam.viewBox}
          className="svg-map"
        >
          {vietnam.locations.map((loc) => (
            <path
              key={loc.id}
              d={loc.path}
              className={`
                province
                ${isActive(loc.id) ? "active" : ""}
                ${hovered === loc.id ? "hover" : ""}
              `}
              onMouseEnter={() => setHovered(loc.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <title>{loc.name}</title>
            </path>
          ))}
        </svg>
      </div>

      {/* RIGHT */}
      <div className="info">
        <h2>Thông tin</h2>

        {!selected && (
          <p className="hint">
            🔍 Hãy chọn một dân tộc
          </p>
        )}

        {selected && (
          <>
            <h3>{selected.name}</h3>

            <p>
              <b>Dân số:</b> {selected.population}
            </p>

            <p>
              <b>Vùng:</b> {selected.regions.join(", ")}
            </p>

            <p>
              <b>Phân bố:</b>{" "}
              {selected.provinces
                .map(getProvinceName)
                .join(", ")}
            </p>

            <p>
              <b>Đặc điểm:</b> {selected.unique}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
