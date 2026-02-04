import { useState } from "react";
import Select from "react-select";
import vietnam from "@svg-maps/vietnam";
import "./App.css";

import { ethnicGroups } from "./data/ethnicGroups";
import { PROVINCES } from "./data/provinces";

export default function App() {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const provinceMap = {
    angiang: "An Giang",
    baria: "Bà Rịa - Vũng Tàu",
    baclieu: "Bạc Liêu",
    bacgiang: "Bắc Giang",
    backan: "Bắc Kạn",
    bacninh: "Bắc Ninh",
    bentre: "Bến Tre",
    binhduong: "Bình Dương",
    binhdinh: "Bình Định",
    binhphuoc: "Bình Phước",
    binhthuan: "Bình Thuận",
    camau: "Cà Mau",
    caobang: "Cao Bằng",
    cantho: "Cần Thơ",
    danang: "Đà Nẵng",
    daklak: "Đắk Lắk",
    daknong: "Đắk Nông",
    dongnai: "Đồng Nai",
    dongthap: "Đồng Tháp",
    dienbien: "Điện Biên",
    gialai: "Gia Lai",
    hagiang: "Hà Giang",
    hanam: "Hà Nam",
    hanoi: "Hà Nội",
    hatinh: "Hà Tĩnh",
    haiduong: "Hải Dương",
    haiphong: "Hải Phòng",
    haugiang: "Hậu Giang",
    hoabinh: "Hòa Bình",
    hcm: "TP. Hồ Chí Minh",
    hoangsa: "Hoàng Sa",
    hungyen: "Hưng Yên",
    khanhhoa: "Khánh Hòa",
    kiengiang: "Kiên Giang",
    kontum: "Kon Tum",
    lamdong: "Lâm Đồng",
    langson: "Lạng Sơn",
    laichau: "Lai Châu",
    laocai: "Lào Cai",
    longan: "Long An",
    namdinh: "Nam Định",
    ninhbinh: "Ninh Bình",
    ninhthuan: "Ninh Thuận",
    nghean: "Nghệ An",
    phutho: "Phú Thọ",
    phuyen: "Phú Yên",
    quangbinh: "Quảng Bình",
    quangnam: "Quảng Nam",
    quangngai: "Quảng Ngãi",
    quangninh: "Quảng Ninh",
    quangtri: "Quảng Trị",
    sonla: "Sơn La",
    soctrang: "Sóc Trăng",
    tayninh: "Tây Ninh",
    thanhhoa: "Thanh Hóa",
    thaibinh: "Thái Bình",
    thainguyen: "Thái Nguyên",
    tthue: "Thừa Thiên Huế",
    tiengiang: "Tiền Giang",
    travinh: "Trà Vinh",
    truongsa: "Trường Sa",
    tuyenquang: "Tuyên Quang",
    vinhlong: "Vĩnh Long",
    vinhphuc: "Vĩnh Phúc",
    yenbai: "Yên Bái",
  };
  const idList = [];
  vietnam.locations.forEach((e) => {
    idList.push(e.id);
  });
  console.log(idList);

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
        <svg viewBox={vietnam.viewBox} className="svg-map">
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
              <title>{provinceMap[loc.id] || loc.id}</title>
            </path>
          ))}
        </svg>
      </div>

      {/* RIGHT */}
      {/* RIGHT */}
      <div className="info">
        <h2>Thông tin</h2>

        {!selected && <p className="hint">🔍 Hãy chọn một dân tộc</p>}

        {selected && (
          <>
            <h3>{selected.name}</h3>

            <p>
              <b>Dân số:</b> {selected.population}
            </p>

            <p>
              <b>Khu vực phân bố:</b> {selected.distribution}
            </p>

            <p>
              <b>Các tỉnh sinh sống:</b>{" "}
              {selected.name == "Kinh"
                ? "Toàn quốc"
                : selected.provinces.map(getProvinceName).join(", ")}
            </p>

            <p>
              <b>Ngôn ngữ:</b> {selected.language}
            </p>

            <p>
              <b>Hình thức cư trú:</b> {selected.housing}
            </p>

            <p>
              <b>Kinh tế truyền thống:</b> {selected.economy}
            </p>

            <p>
              <b>Trang phục:</b> {selected.costume}
            </p>

            <p>
              <b>Lễ hội & tín ngưỡng:</b> {selected.festival}
            </p>

            <p>
              <b>Ảnh:</b>
            </p>

            <div className="anhdt">
              <div>
                {selected?.images?.map((url, index) => (
                  <img
                    key={index}
                    src={url}
                    alt={`${selected.name} ${index + 1}`}
                    style={{
                      width: "100%",
                      cursor: "pointer",
                    }}
                    onClick={() => setPreviewImage(url)}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
      {/* IMAGE PREVIEW */}
      {previewImage && (
        <div className="image-modal" onClick={() => setPreviewImage(null)}>
          <img src={previewImage} alt="Preview" />
        </div>
      )}
    </div>
  );
}
