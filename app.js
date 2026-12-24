const {
  useState,
  useEffect,
  useMemo,
  useRef,
  useDeferredValue
} = React;
const Svg = ({
  size = 18,
  children,
  ...p
}) => React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  ...p
}, children);
const P = d => React.createElement("path", {
  d,
  key: d
});
const ChevronLeft = p => React.createElement(Svg, p, P("m15 18-6-6 6-6"));
const ChevronRight = p => React.createElement(Svg, p, P("m9 18 6-6-6-6"));
const Plus = p => React.createElement(Svg, p, [P("M5 12h14"), P("M12 5v14")]);
const Trash2 = p => React.createElement(Svg, p, [P("M3 6h18"), P("M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"), P("M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2")]);
const Check = p => React.createElement(Svg, p, P("M20 6 9 17l-5-5"));
const Wallet = p => React.createElement(Svg, p, [P("M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"), P("M18 12h.01")]);
const CalendarDays = p => React.createElement(Svg, p, [P("M8 2v4"), P("M16 2v4"), P("M3 10h18"), P("M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"), P("M8 14h.01"), P("M12 14h.01"), P("M16 14h.01")]);
const Pencil = p => React.createElement(Svg, p, P("M21.2 6.2 17.8 2.8a2 2 0 0 0-2.8 0L3 14.8V21h6.2L21.2 9a2 2 0 0 0 0-2.8z"));
const X = p => React.createElement(Svg, p, [P("M18 6 6 18"), P("m6 6 12 12")]);
const TriangleAlert = p => React.createElement(Svg, p, [P("m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3z"), P("M12 9v4"), P("M12 17h.01")]);
const Flag = p => React.createElement(Svg, p, [P("M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"), P("M4 22v-7")]);
const CreditCard = p => React.createElement(Svg, p, [P("M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"), P("M2 10h20")]);
const Banknote = p => React.createElement(Svg, p, [P("M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"), P("M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"), P("M6 12h.01"), P("M18 12h.01")]);
const LogOut = p => React.createElement(Svg, p, [P("M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"), P("m16 17 5-5-5-5"), P("M21 12H9")]);
const ChevronDown = p => React.createElement(Svg, p, P("m6 9 6 6 6-6"));
const ChevronUp = p => React.createElement(Svg, p, P("m18 15-6-6-6 6"));
const ShoppingBag = p => React.createElement(Svg, p, [P("M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"), P("M3 6h18"), P("M16 10a4 4 0 0 1-8 0")]);

const NGUON_MAC_DINH = [{
  id: "n1",
  ten: "Tiền mặt",
  traSau: false
}, {
  id: "n2",
  ten: "Sacombank",
  traSau: true,
  ngayHoaDon: 5
}, {
  id: "n3",
  ten: "MoMo",
  traSau: true,
  ngayHoaDon: 15
}];
const DATA_VERSION = 7;

/* ================================================================== */
/* Tiện ích                                                            */
/* ================================================================== */

const mk = (y, m) => `${y}-${String(m).padStart(2, "0")}`;
const parseMk = k => ({
  y: +k.slice(0, 4),
  m: +k.slice(5, 7)
});
const addM = (k, n) => {
  const {
    y,
    m
  } = parseMk(k);
  const t = y * 12 + (m - 1) + n;
  return mk(Math.floor(t / 12), t % 12 + 1);
};
const diffM = (a, b) => {
  const A = parseMk(a),
    B = parseMk(b);
  return B.y * 12 + B.m - (A.y * 12 + A.m);
};
const soNgayThang = k => {
  const {
    y,
    m
  } = parseMk(k);
  return new Date(y, m, 0).getDate();
};
const ngayThuc = (day, month) => Math.min(day, soNgayThang(month));
const fmt = n => {
  const v = Math.round(Math.abs(n || 0)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return (n < 0 ? "-" : "") + v;
};
const digits = s => String(s).replace(/\D/g, "");
const monthLabel = k => {
  const {
    y,
    m
  } = parseMk(k);
  return `Tháng ${String(m).padStart(2, "0")}/${y}`;
};
const shortMonth = k => {
  const {
    y,
    m
  } = parseMk(k);
  return `${String(m).padStart(2, "0")}/${y}`;
};
function homNay() {
  const d = new Date();
  return {
    y: d.getFullYear(),
    m: d.getMonth() + 1,
    ngay: d.getDate(),
    key: mk(d.getFullYear(), d.getMonth() + 1)
  };
}
function debtInMonth(debt, month) {
  const i = diffM(debt.start, month);
  if (i < 0 || i >= debt.periods) return null;
  return {
    amount: debt.ov?.[month] ?? debt.amount,
    period: i + 1,
    isLast: i === debt.periods - 1
  };
}
const incomeInMonth = (inc, month) => inc.repeat ? diffM(inc.month, month) >= 0 ? inc : null : inc.month === month ? inc : null;
// Số tiền của khoản thu trong một tháng: ưu tiên số riêng của tháng đó
const soTienThu = (inc, month) => inc.ov && inc.ov[month] !== undefined ? inc.ov[month] : inc.amount;
// Dấu "đã trả": true (dấu cũ, không rõ ngày, coi như trả đúng hạn) hoặc "YYYY-MM-DD" (ngày trả thật)
const ngayTraCua = v => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? {
  thang: v.slice(0, 7),
  ngay: +v.slice(8, 10)
} : null;
const isoNgay = (k, d) => `${k}-${String(d).padStart(2, "0")}`;
const ngayNgan = (k, d) => `${String(d).padStart(2, "0")}/${shortMonth(k)}`;
// Chi sinh hoạt dự kiến của tháng k: số riêng của tháng đó, không có thì lấy mức gần nhất trước đó
const chiSinhHoat = (hanMuc, k) => {
  if (hanMuc[k] !== undefined && hanMuc[k] !== "") return +hanMuc[k] || 0;
  let gan = null;
  Object.keys(hanMuc).forEach(m => {
    if (hanMuc[m] === "" || hanMuc[m] === undefined) return;
    if (diffM(m, k) > 0 && (gan === null || diffM(gan, m) > 0)) gan = m;
  });
  return gan ? +hanMuc[gan] || 0 : 0;
};
// Nguồn xoay: hạn mức là TỔNG hạn mức. Phí quy về mỗi ngày để so sánh rẻ đắt.
// toiThieu > 0: khoản vay (vay tròn, trả cả gốc và phí khi hết kỳ); 0: thẻ, ví (dùng bao nhiêu cũng được)
const layNguonXoay = nguon => nguon.filter(n => n.xoay && +n.xoay.han > 0).map(n => ({
  id: n.id,
  ten: n.ten,
  han: +n.xoay.han,
  toiThieu: +n.xoay.toiThieu || 0,
  tyLe: Math.min(0.5, (+n.xoay.phi || 0) / 100),
  ky: Math.max(1, +n.xoay.ky || 30),
  phiNgay: (+n.xoay.phi || 0) / 100 / Math.max(1, +n.xoay.ky || 30),
  // Thẻ, ví trả thẳng chi sinh hoạt (ăn uống...) không mất phí, trả lại vào ngày hóa đơn tháng sau
  chiSH: !!n.xoay.chiSH && !(+n.xoay.toiThieu > 0),
  ngayHD: Math.min(31, Math.max(1, +n.ngayHoaDon || 15)),
  // Cho đổi hóa đơn sang trả góp: phí mỗi tháng (tỷ lệ), 0 = không
  gop: n.xoay.doiGop && !(+n.xoay.toiThieu > 0) ? Math.max(0, n.xoay.phiGop === undefined || n.xoay.phiGop === "" ? 0.03 : +n.xoay.phiGop / 100) : 0
})).sort((a, b) => a.phiNgay - b.phiNgay);
/* Thẻ tín dụng còn dư nợ quay vòng (nguon.the = {duNo, tuThang, ngay, lai, toiThieu, traThem}):
   mỗi kỳ cộng lãi % tháng vào dư nợ rồi trả tối thiểu % (cộng trả thêm nếu có, ít nhất 50 000đ).
   Mỗi thẻ thành một khoản nợ ảo, số từng tháng nằm trong ov, để lịch, dự báo, gợi ý xoay dùng như khoản nợ thường. */
function lichThe(nguon, months) {
  const out = [];
  if (!months.length) return out;
  const cuoi = months[months.length - 1];
  nguon.forEach(n => {
    const t = n.the;
    if (!t || !(+t.duNo > 0) || !/^\d{4}-\d{2}$/.test(t.tuThang || "")) return;
    const r = Math.max(0, +t.lai || 0) / 100,
      pct = Math.max(0, +t.toiThieu || 0) / 100,
      them = Math.max(0, +t.traThem || 0);
    const ov = {},
      conNo = {},
      lai = {};
    let B = +t.duNo,
      k = t.tuThang,
      so = 0,
      tongLai = 0;
    while (diffM(k, cuoi) >= 0 && B >= 1 && so < 240) {
      const I = Math.round(B * r),
        S = B + I;
      const P = Math.min(S, Math.max(Math.ceil(S * pct) + them, 50000));
      ov[k] = P;
      lai[k] = I;
      tongLai += I;
      B = S - P;
      conNo[k] = B;
      so++;
      k = addM(k, 1);
    }
    if (!so) return;
    out.push({
      id: `the-${n.id}`,
      name: `${n.ten} · trả tối thiểu thẻ`,
      source: n.ten,
      day: Math.min(31, Math.max(1, +t.ngay || 4)),
      start: t.tuThang,
      periods: so,
      amount: ov[t.tuThang],
      ov,
      the: true,
      nguonId: n.id,
      conNo,
      lai,
      tongLai,
      hetNo: B < 1 ? addM(k, -1) : null,
      conCuoi: B,
      denThang: addM(k, -1)
    });
  });
  return out;
}
// Khoản nợ thuộc nguồn nào: tên hoặc nguồn của khoản có chứa tên nguồn (vd "Hóa đơn MoMo" thuộc "MoMo")
const thuocNguon = (goc, ten) => {
  const t = String(ten || "").trim().toLowerCase();
  return t.length >= 3 && !!goc && (String(goc.source || "").toLowerCase().includes(t) || String(goc.name || "").toLowerCase().includes(t));
};
const ngaySau = (k, d, n) => {
  const x = new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, d + n);
  return {
    k: `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}`,
    d: x.getDate()
  };
};
// Mô tả một việc xoay để hiện ở Gợi ý xoay và trong lịch tháng
const moTaViec = (v, n) => v.loai === "vay" ? {
  ten: `Vay ${n.ten}`,
  phu: `Gợi ý xoay · trả ${fmt(v.tra)} ngày ${ngayNgan(v.hanK, v.hanD)}`,
  tien: v.so
} : v.loai === "rut" ? {
  ten: `Dùng ${n.ten}`,
  phu: v.phi ? `Gợi ý xoay · ${fmt(v.so)} gồm phí ${fmt(v.phi)}` : "Gợi ý xoay",
  tien: v.so - (v.phi || 0)
} : v.loai === "tra" ? {
  ten: `Trả ${n.ten}`,
  phu: "Gợi ý xoay",
  tien: -v.so
} : v.loai === "doi" ? {
  ten: `Đổi ${n.ten} sang trả góp`,
  phu: `Gợi ý xoay · ${fmt(v.so)}${v.tsh || v.rut ? ` (gồm ${[v.rut ? `tiền rút ${fmt(v.rut)}` : "", v.tsh ? `chi sinh hoạt ${fmt(v.tsh)}` : ""].filter(Boolean).join(", ")})` : ""} · ${v.ky} kỳ · mỗi kỳ ${fmt(v.moiKy)}${v.gopCu ? ` · cộng kỳ góp gợi ý trước ${fmt(v.gopCu)}` : ""}`,
  tien: v.so - v.moiKy - (v.tsh || 0) - (v.gopCu || 0) - (v.rut || 0)
} : v.loai === "gop" ? {
  ten: `Góp ${n.ten}`,
  phu: "Gợi ý xoay · kỳ góp của các lần đổi gợi ý",
  tien: -v.so
} : v.loai === "tsh" ? {
  ten: `Trả ${n.ten}`,
  phu: `Gợi ý xoay · chi sinh hoạt ${v.thang.map(shortMonth).join(", ")}`,
  tien: -v.so
} : {
  ten: `Phí ${n.ten}`,
  phu: "Gợi ý xoay · giữ nợ thêm một kỳ",
  tien: -v.so
};

/* Mô phỏng xoay vòng trên dòng tiền dự báo từng ngày.
   Hạn mức còn trống = tổng hạn mức - các khoản nợ cùng nguồn chưa đến ngày trả - số đang xoay.
   Thiếu tiền thì dùng nguồn rẻ nhất còn trống; thẻ, ví có tiền thì trả vào cuối kỳ, nguồn đắt trước; khoản vay trả đúng hạn.
   them > 0: cộng thêm số đó vào ngày 05 mỗi tháng, từ tuThang đến denThang (để tính cần thêm bao nhiêu).
   chonGop: { "k|d|i": số kỳ } = đổi phần đổi được của nguồn i ngày đó sang trả góp (xem diem để biết các điểm đổi được). */
function moPhongXoay(duBao, ds, them = 0, tuThang = null, denThang = null, chonGop = {}) {
  let cash = duBao.dau;
  const S = ds.map(() => 0),
    phi = ds.map(() => 0),
    dau = ds.map(() => null),
    het = ds.map(() => null),
    cao = ds.map(() => ({
      so: 0,
      k: null
    })),
    dem = ds.map(() => 0),
    giu = ds.map(n => n.giuDau || 0),
    vay = ds.map(() => null);
  // Chi sinh hoạt trả bằng nguồn đầu tiên có bật chiSH, từ ngày shTu (hôm nay): không phí, giữ hạn mức,
  // trả lại vào ngày hóa đơn tháng sau. Thiếu tiền hôm đó thì phần rút hoặc vay bên dưới tự bù.
  const shI = ds.findIndex(n => n.chiSH);
  let SH = 0,
    shTu = null;
  const shCho = {},
    shDung = {};
  // Đổi hóa đơn sang trả góp (nguồn có gop): kỳ 1 trả ngay trong hóa đơn đó, các kỳ sau vào ngày hóa đơn từng tháng.
  // Mỗi kỳ = số đổi / số kỳ + phí % mỗi tháng x số đổi. Các kỳ chưa trả giữ hạn mức.
  // Phần đã rút trước tháng này (sTruoc) nằm trong hóa đơn tháng này nên cũng đổi được trả góp, thay vì giữ nợ mất phí kỳ
  const gopLich = ds.map(() => []),
    gopGiu = ds.map(() => 0),
    diem = [];
  let sTruoc = ds.map(() => 0);
  let hut = 0,
    hutK = null,
    hutD = 0,
    hutCuoi = null;
  const thang = {},
    viec = [],
    chiSo = {};
  const ghi = (k, d, i, loai, so, them_ = {}) => {
    const khoa = `${k}|${d}|${i}|${loai}`;
    if (chiSo[khoa] !== undefined) {
      const v = viec[chiSo[khoa]];
      v.so += so;
      if (them_.phi) v.phi = (v.phi || 0) + them_.phi;
      return;
    }
    chiSo[khoa] = viec.length;
    viec.push({
      k,
      d,
      i,
      loai,
      so,
      ...them_
    });
  };
  const N = duBao.ngay.length;
  const thuNgay = j => {
    const {
      k,
      d,
      delta
    } = duBao.ngay[j];
    return delta + (them && d === 5 && tuThang && diffM(tuThang, k) >= 0 && (!denThang || diffM(k, denThang) >= 0) ? them : 0);
  };
  // Nhìn trước L ngày: tiền sẽ hụt sâu nhất bao nhiêu (kể cả khoản vay đến hạn), để rút một lần đủ dùng và trả mà không phải rút lại ngay
  // Tính cả các kỳ góp của những lần đổi trả góp đã chọn. (Đã thử tính cả chi sinh hoạt trả bằng thẻ, ví:
  // kết quả hụt nhiều hơn vì rút ít đi rồi thiếu, nên không tính.)
  const nhinTruoc = (j, L) => {
    let run = 0,
      m = 0;
    for (let q = j + 1; q <= Math.min(j + L, N - 1); q++) {
      const {
        k: kq,
        d: dq
      } = duBao.ngay[q];
      run += thuNgay(q);
      vay.forEach((v, i) => {
        if (v && v.han === q) run -= v.P * (1 + ds[i].tyLe);
      });
      ds.forEach((n, i) => {
        if (!n.gop || !gopLich[i].length || dq !== Math.min(n.ngayHD, soNgayThang(kq))) return;
        gopLich[i].forEach(g => {
          if (g.tu !== kq && g.con > 0) run -= g.Y;
        });
      });
      if (run < m) m = run;
    }
    return m;
  };
  duBao.ngay.forEach(({
    k,
    d
  }, ngayThu) => {
    cash += thuNgay(ngayThu);
    const kh = `${k}|${d}`;
    if (d === 1) sTruoc = S.slice();
    ds.forEach((n, i) => {
      if (n.giu && n.giu[kh]) giu[i] -= n.giu[kh];
      if (n.toiThieu) {
        // khoản vay đến hạn: trả cả gốc và phí
        if (vay[i] && ngayThu >= vay[i].han) {
          const tra = vay[i].P * (1 + n.tyLe);
          cash -= tra;
          phi[i] += vay[i].P * n.tyLe;
          ghi(k, d, i, "tra", tra);
          S[i] = 0;
          vay[i] = null;
          het[i] = {
            k,
            d
          };
        }
        return;
      }
      if (S[i] <= 0) return;
      dem[i]++;
      // Nguồn cho đổi trả góp (như MoMo): phí giữ nợ tính vào ngày hóa đơn, ở khối đổi trả góp bên dưới
      if (!n.gop && dem[i] >= n.ky) {
        const f = S[i] * n.tyLe;
        phi[i] += f;
        cash -= f;
        dem[i] = 0;
        if (f > 0) ghi(k, d, i, "phi", f);
      }
    });
    let tshHom = 0;
    if (shI >= 0) {
      const n = ds[shI];
      if (d === Math.min(n.ngayHD, soNgayThang(k))) {
        let tra = 0;
        const ts = [];
        Object.keys(shCho).forEach(m => {
          if (diffM(m, k) <= 0) return;
          tra += shCho[m];
          ts.push(m);
          delete shCho[m];
        });
        if (tra > 0) {
          cash -= tra;
          SH -= tra;
          tshHom = tra;
          ghi(k, d, shI, "tsh", tra, {
            thang: ts.sort()
          });
        }
      }
      if (ngayThu >= (n.shTu || 0)) {
        const a = Math.min(duBao.ngay[ngayThu].sh || 0, Math.max(0, n.han - giu[shI] - S[shI] - SH - gopGiu[shI]));
        if (a > 0) {
          cash += a;
          SH += a;
          shCho[k] = (shCho[k] || 0) + a;
          shDung[kh] = (shDung[kh] || 0) + a;
          if (!shTu) shTu = {
            k,
            d
          };
        }
      }
    }
    ds.forEach((n, i) => {
      if (!n.gop) return;
      // Các kỳ góp của những lần đổi trước: trả vào ngày hóa đơn các tháng sau
      if (d === Math.min(n.ngayHD, soNgayThang(k)) && gopLich[i].length) {
        let tong = 0;
        gopLich[i].forEach(g => {
          if (g.tu === k || g.con <= 0) return;
          tong += g.Y;
          g.con--;
        });
        gopLich[i] = gopLich[i].filter(g => g.con > 0);
        if (tong > 0) {
          cash -= tong;
          gopGiu[i] -= tong;
          ghi(k, d, i, "gop", tong);
        }
      }
      // Phần đổi được hôm nay: hóa đơn 1 kỳ của nguồn đến hạn hôm nay, cộng chi sinh hoạt vừa trả lại,
      // cộng phần rút gợi ý từ trước tháng này còn nợ (vào ngày hóa đơn)
      const laNgayHD = d === Math.min(n.ngayHD, soNgayThang(k));
      const Xr = laNgayHD ? Math.max(0, Math.min(S[i], sTruoc[i])) : 0;
      const X = (n.doiNgay && n.doiNgay[kh] || 0) + (i === shI ? tshHom : 0) + Xr;
      const khoa = `${kh}|${i}`;
      const N = X >= 1e5 ? chonGop[khoa] || 0 : 0; // MoMo: hóa đơn tối thiểu 100 000đ
      if (X >= 1e5) diem.push(khoa);
      const Y = N ? X * (1 / N + n.gop) : 0;
      // dư nợ + phí phải trong hạn mức
      const doi = N > 0 && n.han - giu[i] - (S[i] - Xr) - (i === shI ? SH : 0) - gopGiu[i] >= (N - 1) * Y;
      if (laNgayHD && S[i] > 0) {
        // Phần rút từ trước tháng này mà không đổi trả góp: trả hóa đơn rồi rút lại, mất phí rút thêm một lần
        if (!doi && Xr > 0) {
          const f = Xr * n.tyLe;
          phi[i] += f;
          cash -= f;
          ghi(k, d, i, "phi", f);
        }
        dem[i] = 0;
      }
      if (!doi) return;
      // Phần hóa đơn không phải trả hết hôm nay (tiền vào X - Xr), phần rút chuyển từ nợ xoay sang nợ góp, kỳ 1 trả ngay
      cash += X - Xr - Y;
      if (Xr > 0) {
        S[i] -= Xr;
        if (S[i] < 1) {
          S[i] = 0;
          dem[i] = 0;
          het[i] = {
            k,
            d
          };
        }
      }
      gopGiu[i] += (N - 1) * Y;
      gopLich[i].push({
        tu: k,
        con: N - 1,
        Y
      });
      phi[i] += X * n.gop * N;
      ghi(k, d, i, "doi", X, {
        ky: N,
        moiKy: Y,
        rut: Xr
      });
    });
    const canDu = cash < 0 ? -(cash + nhinTruoc(ngayThu, 14)) : 0;
    if (cash < 0) ds.forEach((n, i) => {
      if (cash >= 0) return;
      const con = n.han - giu[i] - S[i] - (i === shI ? SH : 0) - gopGiu[i];
      const can = Math.max(-cash, canDu);
      if (n.toiThieu) {
        if (vay[i]) return;
        const P = Math.min(con, Math.max(n.toiThieu, Math.ceil(can / 1e5) * 1e5));
        if (P < n.toiThieu) return;
        const h = ngaySau(k, d, n.ky);
        vay[i] = {
          P,
          han: ngayThu + n.ky
        };
        S[i] = P;
        cash += P;
        ghi(k, d, i, "vay", P, {
          tra: P * (1 + n.tyLe),
          hanK: h.k,
          hanD: h.d
        });
      } else {
        const t = Math.min(Math.ceil(can / (1 - n.tyLe) / 1e5) * 1e5, con);
        if (t < 1000) return; // hạn mức chỉ còn vài đồng: không ghi việc rút 0đ
        if (S[i] <= 0) dem[i] = 0;
        S[i] += t;
        cash += t - t * n.tyLe;
        phi[i] += t * n.tyLe;
        ghi(k, d, i, "rut", t, {
          phi: t * n.tyLe
        });
      }
      if (dau[i] === null) dau[i] = {
        k,
        d
      };
      het[i] = null;
      if (S[i] > cao[i].so) cao[i] = {
        so: S[i],
        k
      };
    });
    // Thẻ, ví: phí kỳ đã trả rồi nên giữ tiền đến cuối kỳ mới trả, tránh trả sớm rồi dùng lại mất phí lần nữa
    if (cash > 0) for (let i = ds.length - 1; i >= 0; i--) {
      if (ds[i].toiThieu || S[i] <= 0 || dem[i] < ds[i].ky - 1) continue;
      const duocTra = cash + nhinTruoc(ngayThu, 30);
      const t = duocTra >= S[i] ? S[i] : Math.floor(duocTra / 1e5) * 1e5;
      if (t <= 0) continue;
      S[i] -= t;
      cash -= t;
      ghi(k, d, i, "tra", t);
      if (S[i] < 1) {
        S[i] = 0;
        het[i] = {
          k,
          d
        };
      }
    }
    if (cash < hut) {
      hut = cash;
      hutK = k;
      hutD = d;
    }
    if (cash < -1) hutCuoi = k;
    if (d === soNgayThang(k)) thang[k] = {
      cash,
      S: S.slice()
    };
  });
  return {
    hut,
    hutK,
    hutD,
    hutCuoi,
    phi,
    dau,
    het,
    cao,
    thang,
    viec,
    conNo: S,
    shI,
    shTu,
    shDung,
    diem
  };
}
// Gộp việc trả chi sinh hoạt (tsh) và kỳ góp cũ (gop) vào việc đổi trả góp cùng ngày, cùng nguồn: tiền như cũ, ít dòng hơn
function gopCungNgay(viec) {
  const doi = {};
  const ra = viec.map(v => v.loai === "doi" ? doi[`${v.k}|${v.d}|${v.i}`] = {
    ...v
  } : v);
  return ra.filter(v => {
    const g = (v.loai === "tsh" || v.loai === "gop") && doi[`${v.k}|${v.d}|${v.i}`];
    if (!g) return true;
    if (v.loai === "tsh") {
      g.tsh = v.so;
      g.thang = v.thang;
    } else g.gopCu = v.so;
    return false;
  });
}
// So hai kết quả mô phỏng: ít hụt hơn (làm tròn nghìn) thì tốt hơn, bằng nhau thì ít phí hơn
const phiCua = r => r.phi.reduce((s, x) => s + x, 0);
const totHon = (a, b) => {
  const ha = Math.round(a.hut / 1000),
    hb = Math.round(b.hut / 1000);
  return ha !== hb ? ha > hb : phiCua(a) < phiCua(b) - 1000;
};
function nangCap(s) {
  if (!s || typeof s !== "object") return null;
  const v = s.v || 1;
  const out = {
    v: DATA_VERSION,
    debts: s.debts || [],
    incomes: s.incomes || [],
    chi: s.chi || [],
    hanMuc: s.hanMuc || s.expenses || {},
    nguon: s.nguon && s.nguon.length ? s.nguon : NGUON_MAC_DINH,
    paid: s.paid || {},
    dungHanMuc: !!s.dungHanMuc,
    boUocTinh: s.boUocTinh || {},
    thuTu: s.thuTu || {},
    duDau: s.duDau || {},
    congDon: !!s.congDon,
    soDuThat: s.soDuThat || {},
    updatedAt: s.updatedAt || 0
  };
  if (v < 2) out.debts = out.debts.map(d => ({
    ...d,
    ov: d.ov || {}
  }));
  if (v < 4) out.nguon = out.nguon.map(n => n.traSau && !n.ngayHoaDon ? {
    ...n,
    ngayHoaDon: 5
  } : n);
  // v7: dấu đã trả có thể là ngày trả thật; nguồn có thể có hạn mức xoay. Dữ liệu cũ dùng được nguyên, không cần đổi.
  return out;
}
// chi, dungHanMuc, boUocTinh, thuTu, congDon: giao diện không dùng nữa nhưng vẫn giữ để không mất dữ liệu cũ
const goiNoiDung = d => JSON.stringify({
  v: DATA_VERSION,
  debts: d.debts,
  incomes: d.incomes,
  chi: d.chi,
  hanMuc: d.hanMuc,
  nguon: d.nguon,
  paid: d.paid,
  dungHanMuc: d.dungHanMuc,
  boUocTinh: d.boUocTinh,
  thuTu: d.thuTu || {},
  duDau: d.duDau || {},
  congDon: !!d.congDon,
  soDuThat: d.soDuThat || {}
});

/* ================================================================== */
/* Ứng dụng                                                            */
/* ================================================================== */

function App() {
  // Hôm nay: cập nhật lại khi mở lại app (app để mở qua đêm trên điện thoại)
  const [NAY, setNAY] = useState(homNay);
  useEffect(() => {
    const capNhat = () => setNAY(c => {
      const m = homNay();
      return m.key === c.key && m.ngay === c.ngay ? c : m;
    });
    document.addEventListener("visibilitychange", capNhat);
    window.addEventListener("focus", capNhat);
    const id = setInterval(capNhat, 60000);
    return () => {
      document.removeEventListener("visibilitychange", capNhat);
      window.removeEventListener("focus", capNhat);
      clearInterval(id);
    };
  }, []);
  const [sync, setSync] = useState({
    state: "cho",
    msg: ""
  });
  const [banMoi, setBanMoi] = useState(false);
  const [debts, setDebts] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [chi, setChi] = useState([]); // dữ liệu cũ, giao diện không dùng nữa, chỉ giữ lại
  const [hanMuc, setHanMuc] = useState({}); // chi sinh hoạt dự kiến theo tháng
  const [nguon, setNguon] = useState(NGUON_MAC_DINH); // nguồn tiền, kèm hạn mức xoay nếu có
  const [paid, setPaid] = useState({}); // { "2027-01|d03": "2026-12-28" } hoặc true (dấu cũ)
  const [dungHanMuc, setDungHanMuc] = useState(false); // dữ liệu cũ, chỉ giữ lại
  const [boUocTinh, setBoUocTinh] = useState({}); // dữ liệu cũ, chỉ giữ lại
  const [thuTu, setThuTu] = useState({}); // dữ liệu cũ, chỉ giữ lại
  const [duDau, setDuDau] = useState({}); // số dư đầu tháng suy ra từ số dư thật (hoặc số nhập tay cũ)
  const [congDon, setCongDon] = useState(false); // dữ liệu cũ, chỉ giữ lại
  const [soDuThat, setSoDuThat] = useState({}); // { "2026-12": { so, ngay, truoc } }
  const [coDuLieu, setCoDuLieu] = useState(false);
  const [month, setMonth] = useState(NAY.key);
  const [tab, setTab] = useState("thang");
  // Cuộn xuống thì thu gọn phần đầu trang (ẩn dòng phụ, số nhỏ lại) để lịch có thêm chỗ. Hai ngưỡng khác nhau để không nhấp nháy.
  const [gon, setGon] = useState(false);
  useEffect(() => {
    const xem = () => setGon(g => g ? window.scrollY > 16 : window.scrollY > 96);
    window.addEventListener("scroll", xem, {
      passive: true
    });
    return () => window.removeEventListener("scroll", xem);
  }, []);
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [picker, setPicker] = useState(null);
  const [themMo, setThemMo] = useState(false);
  const [chonTra, setChonTra] = useState(null);
  const [daLam, setDaLam] = useState(null);
  const [doiGop, setDoiGop] = useState(null);
  const noiDungRef = useRef("");

  /* ---------- nối với lớp đồng bộ ---------- */
  useEffect(() => {
    const apDung = d => {
      noiDungRef.current = goiNoiDung(d);
      setDebts(d.debts);
      setIncomes(d.incomes);
      setChi(d.chi);
      setHanMuc(d.hanMuc);
      setNguon(d.nguon);
      setPaid(d.paid);
      setDungHanMuc(d.dungHanMuc);
      setBoUocTinh(d.boUocTinh);
      setThuTu(d.thuTu);
      setDuDau(d.duDau);
      setCongDon(d.congDon);
      setSoDuThat(d.soDuThat);
      setCoDuLieu(true);
    };
    window.nhanDuLieu = raw => {
      const d = nangCap(raw);
      if (d) apDung(d);
    };
    // Tài khoản chưa có gì: hiện sổ trống, KHÔNG ghi, KHÔNG đẩy lên
    window.khoTrong = () => apDung(nangCap({}));
    window.coBanMoi = () => setBanMoi(true);
    let dem = 0,
      id = null;
    const gan = () => {
      if (!window.Sync) return false;
      window.Sync.onStatus = setSync;
      setSync(window.Sync.status);
      return true;
    };
    if (!gan()) {
      id = setInterval(() => {
        if (gan() || ++dem > 80) {
          clearInterval(id);
          if (!window.Sync) setSync({
            state: "loi",
            msg: "Chưa nạp được thư viện đồng bộ."
          });
        }
      }, 250);
    }
    return () => {
      if (id) clearInterval(id);
      window.nhanDuLieu = null;
      window.khoTrong = null;
      window.coBanMoi = null;
      if (window.Sync) window.Sync.onStatus = null;
    };
  }, []);

  /* ---------- lưu khi có thay đổi thật ---------- */
  useEffect(() => {
    if (!coDuLieu) return;
    const noiDung = goiNoiDung({
      debts,
      incomes,
      chi,
      hanMuc,
      nguon,
      paid,
      dungHanMuc,
      boUocTinh,
      thuTu,
      duDau,
      congDon,
      soDuThat
    });
    if (noiDung === noiDungRef.current) return;
    noiDungRef.current = noiDung;
    const json = JSON.stringify({
      ...JSON.parse(noiDung),
      updatedAt: Date.now()
    });
    if (window.Sync) window.Sync.save(json);
  }, [debts, incomes, chi, hanMuc, nguon, paid, dungHanMuc, boUocTinh, thuTu, duDau, congDon, soDuThat, coDuLieu]);

  /* ---------- các tháng ---------- */
  const months = useMemo(() => {
    let dau = NAY.key,
      cuoi = NAY.key;
    const push = k => {
      if (!k) return;
      if (diffM(k, dau) > 0) dau = k;
      if (diffM(cuoi, k) > 0) cuoi = k;
    };
    debts.forEach(d => {
      push(d.start);
      push(addM(d.start, d.periods - 1));
    });
    incomes.forEach(i => push(i.month));
    const out = [];
    for (let k = dau; diffM(k, cuoi) >= 0; k = addM(k, 1)) out.push(k);
    return out;
  }, [debts, incomes, NAY.key]);
  // Thẻ tín dụng có dư nợ quay vòng: khoản nợ ảo tự tính (lãi + trả tối thiểu mỗi tháng)
  const theNo = useMemo(() => lichThe(nguon, months), [nguon, months]);
  const tatCaNo = useMemo(() => theNo.length ? [...debts, ...theNo] : debts, [debts, theNo]);

  /* ---------- các khoản tiền ra vào của một tháng ----------
     tinh = có trừ hoặc cộng vào tiền của tháng này không.
     Khoản đã trả từ tháng trước: vẫn hiện nhưng không trừ nữa.
     Khoản của tháng sau trả trước trong tháng này: hiện thêm dòng "trả trước" và trừ đúng ngày trả. */
  const suKienThang = k => {
    const ra = [];
    incomes.forEach(i => {
      if (!incomeInMonth(i, k)) return;
      ra.push({
        loai: "thu",
        id: i.id,
        khoa: `thu:${i.id}`,
        day: ngayThuc(i.day, k),
        ten: i.name,
        phu: i.repeat ? "Thu nhập · lặp hàng tháng" : "Thu nhập",
        tien: soTienThu(i, k),
        tinh: true,
        rieng: !!(i.ov && i.ov[k] !== undefined),
        lapLai: !!i.repeat,
        goc: i
      });
    });
    tatCaNo.forEach(d => {
      const o = debtInMonth(d, k);
      if (!o) return;
      const khoaTra = `${k}|${d.id}`;
      const pv = paid[khoaTra];
      const nt = ngayTraCua(pv);
      const han = ngayThuc(d.day, k);
      const it = {
        loai: "no",
        id: d.id,
        khoa: `no:${d.id}`,
        khoaTra,
        thangNo: k,
        han,
        day: han,
        ten: d.name,
        phu: d.the ? `Lãi ${fmt(d.lai[k])} · dư nợ thẻ còn ${fmt(d.conNo[k])}` : `Kỳ ${o.period}/${d.periods} · ${d.source}`,
        tien: -o.amount,
        tinh: true,
        rieng: !d.the && !!(d.ov && d.ov[k] !== undefined),
        cuoiKy: o.isLast && !d.the,
        daTra: !!pv,
        ngayTra: nt,
        goc: d
      };
      // Dấu cũ không có ngày, khoản tháng này hạn sau hôm nay mà đã tick: chắc chắn đã trả trước hôm nay, đặt vào hôm nay
      if (pv === true && k === NAY.key && han > NAY.ngay) {
        it.day = NAY.ngay;
        it.khongRoNgay = true;
      }
      if (nt) {
        const lech = diffM(nt.thang, k);
        if (lech > 0) it.tinh = false; // đã trả từ tháng trước
        else if (lech === 0) it.day = Math.min(nt.ngay, soNgayThang(k));else it.day = soNgayThang(k); // trả trễ sang tháng sau
      }
      ra.push(it);
    });
    Object.keys(paid).forEach(khoa => {
      const nt = ngayTraCua(paid[khoa]);
      if (!nt || nt.thang !== k) return;
      const [kNo, id] = khoa.split("|");
      if (diffM(k, kNo) <= 0) return;
      const d = tatCaNo.find(x => x.id === id);
      const o = d && debtInMonth(d, kNo);
      if (!o) return;
      ra.push({
        loai: "truoc",
        id: d.id,
        khoa: `truoc:${kNo}:${d.id}`,
        khoaTra: khoa,
        thangNo: kNo,
        han: ngayThuc(d.day, kNo),
        day: Math.min(nt.ngay, soNgayThang(k)),
        ten: d.name,
        phu: `Trả trước cho ${monthLabel(kNo).toLowerCase()}`,
        tien: -o.amount,
        tinh: true,
        daTra: true,
        ngayTra: nt,
        goc: d
      });
    });
    ra.sort((a, b) => a.day - b.day || (a.loai === "thu" ? -1 : b.loai === "thu" ? 1 : 0));
    return ra;
  };

  /* ---------- tổng hợp từng tháng (chỉ trong tháng, không nối tháng) ---------- */
  const byMonth = useMemo(() => {
    const map = {};
    months.forEach(k => {
      const sk = suKienThang(k);
      let due = 0,
        paidSum = 0,
        inc = 0,
        tra = 0;
      tatCaNo.forEach(d => {
        const o = debtInMonth(d, k);
        if (!o) return;
        due += o.amount;
        if (paid[`${k}|${d.id}`]) paidSum += o.amount;
      });
      sk.forEach(it => {
        if (!it.tinh) return;
        if (it.loai === "thu") inc += it.tien;else tra -= it.tien;
      });
      const sh = chiSinhHoat(hanMuc, k);
      const net = inc - sh - tra;
      const tuNhap = duDau[k] !== undefined && duDau[k] !== "";
      const dauThang = tuNhap ? +duDau[k] : 0;
      // Số dư thật có cộng ngược dấu trả trước kiểu cũ: trừ lại để "cuối tháng" là tiền thật còn trong tay
      const truoc = soDuThat[k] ? soDuThat[k].truoc || 0 : 0;
      map[k] = {
        due,
        paidSum,
        remain: due - paidSum,
        inc,
        sh,
        tra,
        net,
        dauThang,
        tuNhap,
        cum: dauThang + net - truoc,
        sk
      };
    });
    return map;
  }, [months, tatCaNo, incomes, hanMuc, paid, duDau, soDuThat, NAY.key]);
  const rong = {
    due: 0,
    paidSum: 0,
    remain: 0,
    inc: 0,
    sh: 0,
    tra: 0,
    net: 0,
    dauThang: 0,
    tuNhap: false,
    cum: 0,
    sk: []
  };
  const cur = byMonth[month] || rong;

  /* ---------- dự báo nối tiếp từ số dư thật gần nhất, tính từng ngày ---------- */
  const duBao = useMemo(() => {
    const coThat = Object.keys(soDuThat).filter(k => soDuThat[k] && byMonth[k] && diffM(k, NAY.key) >= 0).sort();
    const moc = coThat.length ? coThat[coThat.length - 1] : NAY.key;
    const that = soDuThat[moc] || null;
    const dsThang = months.filter(k => diffM(moc, k) >= 0);
    const dau = (byMonth[moc] ? byMonth[moc].dauThang : 0) - (that ? that.truoc || 0 : 0);
    let bal = dau;
    const ngay = [],
      thang = {};
    let min = Infinity,
      minK = null,
      minD = 0;
    dsThang.forEach((k, idx) => {
      const b = byMonth[k],
        n = soNgayThang(k),
        moiNgay = b.sh / n;
      const theoNgay = {};
      b.sk.forEach(it => {
        if (it.tinh) theoNgay[it.day] = (theoNgay[it.day] || 0) + it.tien;
      });
      let kMin = Infinity,
        kMinD = 1;
      for (let d = 1; d <= n; d++) {
        let delta = (theoNgay[d] || 0) - moiNgay;
        // Dấu đã trả kiểu cũ của tháng sau: tiền đã ra khỏi tài khoản nhưng tháng sau vẫn trừ, nên cộng lại vào đầu tháng sau
        if (idx === 1 && d === 1 && that) delta += that.truoc || 0;
        bal += delta;
        ngay.push({
          k,
          d,
          delta,
          sh: moiNgay
        });
        if (bal < kMin) {
          kMin = bal;
          kMinD = d;
        }
        if (bal < min) {
          min = bal;
          minK = k;
          minD = d;
        }
      }
      thang[k] = {
        cuoi: bal,
        min: kMin,
        minD: kMinD
      };
    });
    let hetAm = null;
    if (min < 0) for (let i = dsThang.length - 1; i >= 0; i--) {
      if (thang[dsThang[i]].min < 0) {
        hetAm = dsThang[i + 1] || null;
        break;
      }
    }
    return {
      moc,
      that,
      dau,
      dsThang,
      thang,
      ngay,
      min: min === Infinity ? dau : min,
      minK,
      minD,
      hetAm,
      cu: !!that && moc !== NAY.key
    };
  }, [byMonth, months, soDuThat, NAY.key]);

  /* ---------- gợi ý xoay vòng ----------
     Chạy mô phỏng nhiều lần nên tính ở lượt vẽ sau (useDeferredValue): gõ số vào ô vẫn mượt, kết quả cập nhật ngay sau đó. */
  const nenXoay = useMemo(() => ({
    duBao,
    byMonth,
    nguon
  }), [duBao, byMonth, nguon]);
  const hoan = useDeferredValue(nenXoay);
  const xoay = useMemo(() => {
    const {
      duBao,
      byMonth,
      nguon
    } = hoan;
    // Các khoản nợ cùng nguồn đang giữ hạn mức: giữ theo ngày trả (để mô phỏng) và số đang giữ hôm nay (để hiện)
    const giuNgay = {},
      giuHomNay = {};
    nguon.forEach(n => {
      if (!n.xoay) return;
      const theoNgay = {},
        doiNgay = {},
        tenKhoan = new Set();
      let tong = 0,
        homNay = 0;
      duBao.dsThang.forEach(k => byMonth[k].sk.forEach(it => {
        if (!it.tinh || it.loai === "thu" || !thuocNguon(it.goc, n.ten)) return;
        const so = -it.tien;
        theoNgay[`${k}|${it.day}`] = (theoNgay[`${k}|${it.day}`] || 0) + so;
        tong += so;
        if (diffM(NAY.key, k) > 0 || k === NAY.key && it.day >= NAY.ngay) {
          homNay += so;
          tenKhoan.add(it.goc.name);
          // Hóa đơn 1 kỳ chưa trả là phần đổi được trả góp
          if (it.loai === "no" && !it.daTra && +it.goc.periods === 1) doiNgay[`${k}|${it.day}`] = (doiNgay[`${k}|${it.day}`] || 0) + so;
        }
      }));
      giuNgay[n.id] = {
        giu: theoNgay,
        giuDau: tong,
        doiNgay
      };
      giuHomNay[n.id] = {
        so: homNay,
        ten: [...tenKhoan]
      };
    });
    const homNayIdx = Math.max(0, duBao.ngay.findIndex(x => x.k === NAY.key && x.d === NAY.ngay));
    const ds = layNguonXoay(nguon).map(n => ({
      ...n,
      ...giuNgay[n.id],
      shTu: homNayIdx
    }));
    if (!ds.length || duBao.min >= 0) return {
      ds,
      kq: null,
      duBao,
      giu: giuHomNay
    };
    // Đổi trả góp: xét lần lượt từng điểm đổi được theo ngày, thử 3, 6, 9, 12 kỳ, giữ cách tốt nhất (ít hụt, rồi ít phí)
    let chon = {},
      kq = moPhongXoay(duBao, ds);
    // Đổi rồi thì lần rút sau có thể khác, sinh thêm điểm đổi mới: lấy lần lượt điểm chưa xét sớm nhất của kết quả hiện tại
    const daXet = new Set();
    if (ds.some(n => n.gop)) for (let lan = 0; lan < 80; lan++) {
      const c = kq.diem.find(x => !daXet.has(x));
      if (!c) break;
      daXet.add(c);
      [3, 6, 9, 12].forEach(N => {
        const r = moPhongXoay(duBao, ds, 0, null, null, {
          ...chon,
          [c]: N
        });
        if (totHon(r, kq)) {
          kq = r;
          chon = {
            ...chon,
            [c]: N
          };
        }
      });
    }
    // Ngày hóa đơn: trả lại chi sinh hoạt, kỳ góp cũ gộp vào dòng đổi trả góp cùng ngày, để lịch chỉ có một dòng
    kq = {
      ...kq,
      viec: gopCungNgay(kq.viec)
    };
    return {
      ds,
      kq,
      chon,
      duBao,
      giu: giuHomNay
    };
  }, [hoan, NAY.key, NAY.ngay]);
  // "Cần thêm mỗi tháng" (tìm nhị phân, khoảng 30 lần mô phỏng): chỉ tính khi đang mở Tổng quan
  const xoayDu = useMemo(() => {
    if (tab !== "tongquan" || !xoay.kq) return xoay;
    const {
      duBao,
      ds,
      kq,
      chon
    } = xoay;
    let canThem = 0,
      tu = addM(NAY.key, 1),
      den = kq.hutCuoi;
    if (kq.hut < -1 && den && diffM(tu, den) >= 0) {
      let lo = 0,
        hi = -kq.hut + 1e6;
      if (moPhongXoay(duBao, ds, hi, tu, den, chon).hut < -1) hi = -kq.hut * 3 + 1e6;
      for (let i = 0; i < 25; i++) {
        const mid = (lo + hi) / 2;
        if (moPhongXoay(duBao, ds, mid, tu, den, chon).hut >= -1) hi = mid;else lo = mid;
      }
      canThem = Math.ceil(hi / 100000) * 100000;
    }
    return {
      ...xoay,
      canThem,
      tu,
      den
    };
  }, [xoay, tab, NAY.key]);

  /* ---------- số dư sau xoay: dự báo từng ngày cộng các việc xoay gợi ý ----------
     Đây là số chính hiện ở cả hai tab; số "chưa xoay" (duBao) chỉ để tham khảo. */
  const sauXoay = useMemo(() => {
    const duBao = xoay.duBao || hoan.duBao;
    // Tiền vào ra mỗi ngày do xoay: các việc gợi ý, cộng phần chi sinh hoạt trả bằng thẻ, ví (tiền mặt không bị trừ)
    const them = xoay.kq ? {
      ...xoay.kq.shDung
    } : {};
    if (xoay.kq) xoay.kq.viec.forEach(v => {
      const kh = `${v.k}|${v.d}`;
      them[kh] = (them[kh] || 0) + moTaViec(v, xoay.ds[v.i]).tien;
    });
    // Tháng sau tháng có số dư thật: dự báo cộng lại dấu trả trước kiểu cũ vào ngày 1, lịch tháng thì cộng vào số đầu tháng
    const sauMoc = addM(duBao.moc, 1),
      truoc = duBao.that ? duBao.that.truoc || 0 : 0;
    let bal = duBao.dau,
      min = Infinity,
      minK = null,
      minD = 0;
    const thang = {};
    duBao.ngay.forEach(({
      k,
      d,
      delta
    }) => {
      if (!thang[k]) thang[k] = {
        dau: bal + (k === sauMoc ? truoc : 0),
        cuoi: bal,
        min: Infinity,
        minD: 1
      };
      const t = thang[k];
      bal += delta + (them[`${k}|${d}`] || 0);
      t.cuoi = bal;
      if (bal < t.min) {
        t.min = bal;
        t.minD = d;
      }
      if (bal < min) {
        min = bal;
        minK = k;
        minD = d;
      }
    });
    let hetAm = null;
    if (min < 0) for (let i = duBao.dsThang.length - 1; i >= 0; i--) {
      if (thang[duBao.dsThang[i]].min < 0) {
        hetAm = duBao.dsThang[i + 1] || null;
        break;
      }
    }
    return {
      thang,
      min: min === Infinity ? duBao.dau : min,
      minK,
      minD,
      hetAm
    };
  }, [xoay, hoan]);

  /* ---------- dòng thời gian của tháng đang xem ----------
     Tháng từ mốc số dư thật trở đi: nối tiếp số dư sau xoay. Tháng cũ hơn: chỉ tính trong tháng. */
  const thatThang = soDuThat[month];
  const sxThang = sauXoay.thang[month] || null;
  const timeline = useMemo(() => {
    const n = soNgayThang(month);
    const shNgay = cur.sh / n;
    const batDau = sxThang ? sxThang.dau : cur.dauThang - (thatThang ? thatThang.truoc || 0 : 0);
    let tong = 0;
    const viecThang = xoay.kq ? xoay.kq.viec.filter(v => v.k === month).map(v => ({
      loai: "xoay",
      khoa: `x|${v.d}|${v.i}|${v.loai}`,
      day: v.d,
      tinh: true,
      viec: v,
      nguonXoay: xoay.ds[v.i],
      ...moTaViec(v, xoay.ds[v.i])
    })) : [];
    // Cùng ngày: rút, vay xoay đứng đầu (có tiền rồi mới trả), trả, phí xoay đứng cuối
    const thuTuNgay = it => it.loai !== "xoay" ? 1 : it.tien > 0 ? 0 : 2;
    const ds = viecThang.length ? [...cur.sk, ...viecThang].sort((a, b) => a.day - b.day || thuTuNgay(a) - thuTuNgay(b)) : cur.sk;
    // Chi sinh hoạt trả bằng thẻ, ví đến hết ngày đó: tiền mặt không bị trừ phần này
    const shDung = xoay.kq ? xoay.kq.shDung : {};
    const shDen = [0];
    for (let d = 1; d <= n; d++) shDen[d] = shDen[d - 1] + (shDung[`${month}|${d}`] || 0);
    const out = ds.map(it => {
      if (it.tinh) tong += it.tien;
      return {
        ...it,
        bal: batDau + tong - shNgay * it.day + shDen[Math.min(it.day, n)]
      };
    });
    if (out.length && (thatThang || sxThang)) {
      const min = Math.min(...out.map(o => o.bal));
      if (min < 0) out[out.findIndex(o => o.bal === min)].day_ = true;
    }
    return out;
  }, [cur, month, thatThang, sxThang, xoay]);
  // Đáy của tháng: tháng có dự báo lấy đáy tính từng ngày, tháng cũ có số dư thật lấy dòng thấp nhất
  const day = sxThang ? {
    so: sxThang.min,
    d: sxThang.minD
  } : thatThang && timeline.length ? (() => {
    const t = timeline.reduce((a, b) => b.bal < a.bal ? b : a);
    return {
      so: t.bal,
      d: t.day
    };
  })() : null;
  const totalLeft = months.reduce((s, k) => diffM(month, k) >= 0 ? s + byMonth[k].remain : s, 0);
  const endMonth = debts.reduce((m, d) => {
    const e = addM(d.start, d.periods - 1);
    return !m || diffM(m, e) > 0 ? e : m;
  }, null) || month;
  const progress = cur.due > 0 ? cur.paidSum / cur.due : 0;
  const maxDue = Math.max(1, ...months.map(k => byMonth[k].due));
  const monthIdx = months.indexOf(month);

  /* ---------- hành động ---------- */
  const boDauTra = khoa => setPaid(p => {
    const n = {
      ...p
    };
    delete n[khoa];
    return n;
  });
  const bamTra = it => {
    if (it.daTra) return boDauTra(it.khoaTra);
    setChonTra({
      khoa: it.khoaTra,
      ten: it.ten,
      thangNo: it.thangNo,
      han: it.han
    });
  };
  const doDelete = () => {
    if (!confirm) return;
    const {
      loai,
      id
    } = confirm;
    if (loai === "no") setDebts(l => l.filter(x => x.id !== id));
    if (loai === "thu") setIncomes(l => l.filter(x => x.id !== id));
    if (loai === "nguon") setNguon(l => l.filter(x => x.id !== id));
    setConfirm(null);
  };
  const luuKhoan = (loai, obj) => {
    const setter = loai === "no" ? setDebts : setIncomes;
    setter(l => l.some(x => x.id === obj.id) ? l.map(x => x.id === obj.id ? {
      ...obj
    } : x) : [...l, {
      ...obj
    }]);
    setModal(null);
  };
  const xoaDuDau = () => {
    setDuDau(d => {
      const n = {
        ...d
      };
      delete n[month];
      return n;
    });
    setSoDuThat(s => {
      const n = {
        ...s
      };
      delete n[month];
      return n;
    });
  };

  /* Số dư thật hôm nay -> số dư đầu tháng.
     Đầu tháng = số thật - những gì đã xảy ra trong tháng: thu đã đến ngày, khoản đã tick trả trong tháng này
     (kể cả trả trước cho tháng sau), chi sinh hoạt tính đều đến hôm nay.
     Dấu đã trả kiểu cũ (không có ngày) của tháng sau: tiền đã ra khỏi tài khoản nhưng tháng sau vẫn trừ, nên cộng ngược. */
  const datSoDuThat = v => {
    if (v === "" || v === undefined) return xoaDuDau();
    const k0 = NAY.key,
      b0 = byMonth[k0];
    if (!b0) return;
    let daXayRa = -b0.sh * NAY.ngay / soNgayThang(k0);
    b0.sk.forEach(it => {
      if (!it.tinh) return;
      if (it.loai === "thu") {
        if (it.day <= NAY.ngay) daXayRa += it.tien;
      } else if (it.daTra) daXayRa += it.tien;
    });
    let traTruoc = 0;
    Object.keys(paid).forEach(khoa => {
      if (paid[khoa] !== true) return;
      const [k, id] = khoa.split("|");
      if (diffM(NAY.key, k) <= 0) return;
      const d = debts.find(x => x.id === id);
      const o = d && debtInMonth(d, k);
      if (o) traTruoc += o.amount;
    });
    setDuDau(d => ({
      ...d,
      [k0]: Math.round(v - daXayRa + traTruoc)
    }));
    setSoDuThat(s => ({
      ...s,
      [k0]: {
        so: +v,
        ngay: NAY.ngay,
        truoc: traTruoc
      }
    }));
  };
  /* Đã làm một việc xoay: thêm khoản nợ phải trả lại nguồn đó, và nhập lại số dư thật nếu có.
     Khoản mới thuộc nguồn (source = tên nguồn) nên tự giữ hạn mức đến khi trả; mô phỏng chạy lại từ dữ liệu thật. */
  const ghiDaLam = ({
    no,
    soDu
  }) => {
    setDebts(l => [...l, no]);
    if (soDu !== "" && soDu !== undefined) datSoDuThat(soDu);
    setDaLam(null);
  };
  /* Đã đổi hóa đơn sang trả góp: giảm (hoặc xóa) các hóa đơn 1 kỳ cùng nguồn đến hạn đúng ngày đó, thêm khoản góp N kỳ.
     Phần đổi lớn hơn hóa đơn đã ghi (vd. gồm chi sinh hoạt ước tính) thì chỉ thêm khoản góp. */
  const ghiDoiGop = ({
    n,
    so,
    ky,
    moiKy,
    k,
    d
  }) => {
    setDebts(l => {
      let con = +so;
      const ra = [];
      l.forEach(x => {
        const o = debtInMonth(x, k);
        if (con > 0 && o && +x.periods === 1 && thuocNguon(x, n.ten) && ngayThuc(x.day, k) === d && !paid[`${k}|${x.id}`]) {
          const bot = Math.min(con, o.amount);
          con -= bot;
          if (o.amount - bot >= 1) {
            const ov = {
              ...(x.ov || {})
            };
            delete ov[k];
            ra.push({
              ...x,
              amount: o.amount - bot,
              ov
            });
          }
          return;
        }
        ra.push(x);
      });
      ra.push({
        id: `u${Date.now()}`,
        name: `${n.ten} góp ${shortMonth(addM(k, -1))} (${ky} kỳ)`,
        source: n.ten,
        amount: +moiKy,
        periods: +ky,
        day: d,
        start: k,
        ov: {}
      });
      return ra;
    });
    setDoiGop(null);
  };
  const datChiThang = v => setHanMuc(e => {
    const n = {
      ...e
    };
    if (v === "" || v === undefined) delete n[month];else n[month] = +v;
    return n;
  });
  const moSua = (loai, obj) => setModal({
    loai,
    edit: obj
  });
  const moXoa = (loai, id, ten) => setConfirm({
    loai,
    id,
    ten
  });

  /* ---------- màn hình đăng nhập ---------- */
  if (sync.state !== "on") {
    return /*#__PURE__*/React.createElement(ManHinhDangNhap, {
      sync: sync,
      banMoi: banMoi
    });
  }
  if (!coDuLieu) {
    return /*#__PURE__*/React.createElement(ManHinhCho, {
      text: "Đang tải sổ nợ…"
    });
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen tc-app text-slate-700",
    style: {
      fontFamily: "'Inter','Segoe UI',system-ui,sans-serif"
    }
  }, banMoi && /*#__PURE__*/React.createElement("button", {
    onClick: () => location.reload(),
    className: "w-full bg-violet-500 text-white text-sm py-2 hover:bg-violet-600"
  }, "Có bản mới. Bấm để tải lại."), /*#__PURE__*/React.createElement("div", {
    className: "mx-auto max-w-2xl lg:max-w-6xl pb-28"
  }, /*#__PURE__*/React.createElement("header", {
    className: `sticky top-0 z-20 px-4 lg:px-8 py-3 tc-header ${gon ? "tc-gon" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => monthIdx > 0 && setMonth(months[monthIdx - 1]),
    disabled: monthIdx <= 0,
    className: "p-2 rounded-xl tc-ghost disabled:opacity-30",
    "aria-label": "Tháng trước"
  }, /*#__PURE__*/React.createElement(ChevronLeft, {
    size: 18
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setPicker({
      value: month,
      allowed: months,
      onPick: setMonth
    }),
    className: "flex items-center gap-2 px-4 py-1.5 rounded-xl tc-ghost transition"
  }, /*#__PURE__*/React.createElement(CalendarDays, {
    size: 16,
    className: "text-violet-500"
  }), /*#__PURE__*/React.createElement("span", {
    className: "text-lg font-semibold text-slate-700"
  }, monthLabel(month)), month === NAY.key && /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] bg-violet-400 text-white px-1.5 py-0.5 rounded"
  }, "nay")), /*#__PURE__*/React.createElement("button", {
    onClick: () => monthIdx < months.length - 1 && setMonth(months[monthIdx + 1]),
    disabled: monthIdx >= months.length - 1,
    className: "p-2 rounded-xl tc-ghost disabled:opacity-30",
    "aria-label": "Tháng sau"
  }, /*#__PURE__*/React.createElement(ChevronRight, {
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "mt-3 text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-500 tc-an"
  }, "Còn phải trả trong tháng"), /*#__PURE__*/React.createElement("div", {
    className: "text-3xl font-semibold tracking-tight tabular-nums mt-1 text-slate-800 tc-so"
  }, fmt(cur.remain), /*#__PURE__*/React.createElement("span", {
    className: "text-lg font-normal text-slate-500 ml-1"
  }, "đ")), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-500 mt-1 tc-an"
  }, "Cả tháng ", fmt(cur.due), "đ · đã trả ", fmt(cur.paidSum), "đ")), /*#__PURE__*/React.createElement("div", {
    className: "mt-3 h-2 rounded-full tc-track overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-full tc-fill transition-all duration-500 rounded-full",
    style: {
      width: `${progress * 100}%`
    }
  })), /*#__PURE__*/React.createElement("nav", {
    className: "mt-3 flex gap-1 tc-seg p-1 rounded-xl text-sm"
  }, [["thang", "Tháng này"], ["tongquan", "Tổng quan"], ["dongbo", "Đồng bộ"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    onClick: () => setTab(k),
    className: `flex-1 py-2 rounded-lg transition ${tab === k ? "tc-seg-on font-medium" : "text-slate-500"}`
  }, l)))), tab === "thang" && /*#__PURE__*/React.createElement(TabThang, {
    month: month,
    NAY: NAY,
    cur: cur,
    day: day,
    sxThang: sxThang,
    shNguon: xoay.kq && xoay.kq.shI >= 0 && Object.keys(xoay.kq.shDung).some(kh => kh.startsWith(month + "|")) ? xoay.ds[xoay.kq.shI] : null,
    timeline: timeline,
    moDaLam: it => it.viec.loai === "doi" ? setDoiGop({
      n: it.nguonXoay,
      so: Math.round(it.viec.so),
      ky: it.viec.ky,
      k: it.viec.k,
      d: it.viec.d
    }) : setDaLam({
      v: it.viec,
      n: it.nguonXoay,
      goc: nguon.find(x => x.id === it.nguonXoay.id) || {}
    }),
    dsGop: xoay.ds.filter(n => n.gop),
    moDoiGop: (n, so, k, d) => {
      const v = xoay.kq && xoay.kq.viec.find(x => x.loai === "doi" && x.k === k && x.d === d && xoay.ds[x.i].id === n.id);
      setDoiGop({
        n,
        so,
        ky: v ? v.ky : 9,
        k,
        d
      });
    },
    ghiHoaDon: (n, so, k, d) => setDebts(l => [...l, {
      id: `u${Date.now()}`,
      name: `Hóa đơn ${n.ten} ${shortMonth(addM(k, -1))}`,
      source: n.ten,
      amount: +so,
      periods: 1,
      day: d,
      start: k,
      ov: {}
    }]),
    duDauNhap: duDau[month],
    xoaDuDau: xoaDuDau,
    soDuThat: thatThang,
    datSoDuThat: datSoDuThat,
    chiRieng: hanMuc[month],
    datChiThang: datChiThang,
    duBaoThang: duBao.thang[month],
    bamTra: bamTra,
    datRieng: (loai, id, giaTri) => {
      const setter = loai === "no" ? setDebts : setIncomes;
      setter(l => l.map(x => {
        if (x.id !== id) return x;
        const ov = {
          ...(x.ov || {})
        };
        if (giaTri === "" || giaTri === undefined) delete ov[month];else ov[month] = +giaTri;
        return {
          ...x,
          ov
        };
      }));
    },
    moSua: moSua,
    moXoa: moXoa
  }), tab === "tongquan" && /*#__PURE__*/React.createElement(TabTongQuan, {
    NAY: NAY,
    months: months,
    byMonth: byMonth,
    month: month,
    setMonth: setMonth,
    setTab: setTab,
    totalLeft: totalLeft,
    endMonth: endMonth,
    maxDue: maxDue,
    debts: debts,
    incomes: incomes,
    nguon: nguon,
    setNguon: setNguon,
    duBao: duBao,
    sauXoay: sauXoay,
    xoay: xoayDu,
    theNo: theNo,
    moSua: moSua,
    moXoa: moXoa,
    moThem: loai => setModal({
      loai
    })
  }), tab === "dongbo" && /*#__PURE__*/React.createElement(TabDongBo, {
    sync: sync
  })), tab === "thang" && /*#__PURE__*/React.createElement(NutThem, {
    mo: themMo,
    setMo: setThemMo,
    chon: loai => {
      setThemMo(false);
      setModal({
        loai
      });
    }
  }), doiGop && /*#__PURE__*/React.createElement(GhiDoiGop, {
    doiGop: doiGop,
    onClose: () => setDoiGop(null),
    onLuu: ghiDoiGop
  }), daLam && /*#__PURE__*/React.createElement(GhiDaLam, {
    daLam: daLam,
    NAY: NAY,
    soDuCu: soDuThat[NAY.key],
    onClose: () => setDaLam(null),
    onLuu: ghiDaLam
  }), modal && /*#__PURE__*/React.createElement(FormModal, {
    key: `${modal.loai}-${modal.edit?.id || "new"}`,
    modal: modal,
    month: month,
    nguon: nguon,
    onClose: () => setModal(null),
    onSave: obj => luuKhoan(modal.loai, obj)
  }), chonTra && /*#__PURE__*/React.createElement(ChonNgayTra, {
    chon: chonTra,
    NAY: NAY,
    onClose: () => setChonTra(null),
    onChon: iso => {
      setPaid(p => ({
        ...p,
        [chonTra.khoa]: iso
      }));
      setChonTra(null);
    }
  }), picker && /*#__PURE__*/React.createElement(MonthPicker, {
    value: picker.value,
    allowed: picker.allowed,
    onPick: k => {
      picker.onPick(k);
      setPicker(null);
    },
    onClose: () => setPicker(null)
  }), confirm && /*#__PURE__*/React.createElement(Sheet, {
    onClose: () => setConfirm(null)
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-lg font-semibold text-slate-800"
  }, confirm.loai === "nguon" ? "Xóa nguồn tiền?" : "Xóa khoản này?"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-500 mt-2"
  }, `“${confirm.ten}” sẽ bị xóa. Không khôi phục lại được.`), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 mt-5"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setConfirm(null),
    className: "flex-1 py-3 rounded-xl bg-slate-100 text-slate-600 font-medium hover:bg-slate-200"
  }, "Hủy"), /*#__PURE__*/React.createElement("button", {
    onClick: doDelete,
    className: "flex-1 py-3 rounded-xl bg-rose-300 text-rose-900 font-medium hover:bg-rose-400"
  }, "Xóa"))));
}

/* ================================================================== */
/* Chọn ngày trả                                                       */
/* ================================================================== */

function ChonNgayTra({
  chon,
  NAY,
  onChon,
  onClose
}) {
  const [moLich, setMoLich] = useState(false);
  const [thang, setThang] = useState(NAY.key);
  const nut = "w-full py-3 rounded-xl font-medium flex items-center justify-between px-4";
  return /*#__PURE__*/React.createElement(Sheet, {
    onClose: onClose
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-lg font-semibold text-slate-800 truncate"
  }, chon.ten), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-500 mt-1"
  }, "Kỳ ", shortMonth(chon.thangNo), " · hạn ", ngayNgan(chon.thangNo, chon.han), ". Bạn trả ngày nào?"), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 space-y-2"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onChon(isoNgay(NAY.key, NAY.ngay)),
    className: `${nut} bg-emerald-50 text-emerald-700 hover:bg-emerald-100`
  }, /*#__PURE__*/React.createElement("span", null, "Hôm nay"), /*#__PURE__*/React.createElement("span", {
    className: "tabular-nums"
  }, ngayNgan(NAY.key, NAY.ngay))), /*#__PURE__*/React.createElement("button", {
    onClick: () => onChon(isoNgay(chon.thangNo, chon.han)),
    className: `${nut} bg-violet-100 text-violet-800 hover:bg-violet-200`
  }, /*#__PURE__*/React.createElement("span", null, "Đúng hạn"), /*#__PURE__*/React.createElement("span", {
    className: "tabular-nums"
  }, ngayNgan(chon.thangNo, chon.han))), /*#__PURE__*/React.createElement("button", {
    onClick: () => setMoLich(!moLich),
    className: `${nut} bg-slate-100 text-slate-600 hover:bg-slate-200`
  }, /*#__PURE__*/React.createElement("span", null, "Ngày khác"), moLich ? /*#__PURE__*/React.createElement(ChevronUp, {
    size: 16
  }) : /*#__PURE__*/React.createElement(ChevronDown, {
    size: 16
  })), moLich && /*#__PURE__*/React.createElement("div", {
    className: "pt-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setThang(addM(thang, -1)),
    className: "p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200",
    "aria-label": "Tháng trước"
  }, /*#__PURE__*/React.createElement(ChevronLeft, {
    size: 16
  })), /*#__PURE__*/React.createElement("span", {
    className: "text-sm font-medium text-slate-600"
  }, monthLabel(thang)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setThang(addM(thang, 1)),
    className: "p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200",
    "aria-label": "Tháng sau"
  }, /*#__PURE__*/React.createElement(ChevronRight, {
    size: 16
  }))), /*#__PURE__*/React.createElement(DayGrid, {
    value: "",
    onPick: d => onChon(isoNgay(thang, Math.min(d, soNgayThang(thang)))),
    tone: "emerald",
    month: thang
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: "w-full py-3 rounded-xl bg-slate-100 text-slate-600 font-medium"
  }, "Đóng")));
}

/* ================================================================== */
/* Tab: Tháng này                                                      */
/* ================================================================== */

function TabThang({
  month,
  NAY,
  cur,
  day,
  sxThang,
  shNguon,
  timeline,
  moDaLam,
  dsGop = [],
  moDoiGop,
  ghiHoaDon,
  duDauNhap,
  xoaDuDau,
  soDuThat,
  datSoDuThat,
  chiRieng,
  datChiThang,
  duBaoThang,
  bamTra,
  datRieng,
  moSua,
  moXoa
}) {
  const coNhapTay = duDauNhap !== undefined && duDauNhap !== "";
  const [chon, setChon] = useState(null);
  const [tienRieng, setTienRieng] = useState("");
  const [hdSo, setHdSo] = useState("");
  const moBang = it => {
    setTienRieng(Math.abs(it.tien));
    setHdSo("");
    setChon(it);
  };
  // Khoản nợ của nguồn cho đổi trả góp: 1 kỳ thì đổi được, nhiều kỳ (hóa đơn góp) thì ghi thêm phần đổi được
  const nguonGop = chon && chon.loai === "no" && !chon.daTra ? dsGop.find(n => thuocNguon(chon.goc, n.ten)) : null;
  const laThangNay = month === NAY.key;
  const coChiRieng = chiRieng !== undefined && chiRieng !== "";
  const coSoDu = !!(soDuThat || sxThang);
  const dauHien = sxThang && !soDuThat ? sxThang.dau : cur.dauThang;
  const coXoay = timeline.some(it => it.loai === "xoay");
  // Khoản nợ đã qua hạn mà chưa tick: nhắc, vì trả rồi mà quên tick thì app trừ hai lần
  const quaHan = it => it.loai === "no" && it.tinh && !it.daTra && (diffM(month, NAY.key) > 0 || laThangNay && it.day < NAY.ngay);
  // Nhãn ngày trả so với hạn
  const nhanTra = it => {
    if (it.khongRoNgay) return "Đã trả, chưa ghi ngày";
    if (!it.ngayTra) return null;
    const nt = it.ngayTra;
    if (it.loai === "no" && !it.tinh) return `Đã trả từ ${ngayNgan(nt.thang, nt.ngay)}`;
    const a = new Date(+nt.thang.slice(0, 4), +nt.thang.slice(5, 7) - 1, nt.ngay);
    const b = new Date(+it.thangNo.slice(0, 4), +it.thangNo.slice(5, 7) - 1, it.han);
    const lech = Math.round((b - a) / 86400000);
    return `Trả ${ngayNgan(nt.thang, nt.ngay)}` + (lech > 0 ? ` · sớm ${lech} ngày` : lech < 0 ? ` · trễ ${-lech} ngày` : "");
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "px-4 lg:grid lg:grid-cols-[1fr_20rem] lg:gap-6 lg:items-start"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lg:order-2 lg:sticky lg:top-6 space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 lg:grid-cols-1 gap-2 mt-3 lg:mt-0"
  }, /*#__PURE__*/React.createElement(ChiSo, {
    nhan: "Thu nhập",
    gt: cur.inc,
    tot: true
  }), /*#__PURE__*/React.createElement(ChiSo, {
    nhan: "Dư trong tháng",
    gt: cur.net,
    tot: cur.net >= 0
  }), /*#__PURE__*/React.createElement(ChiSo, {
    nhan: "Cuối tháng",
    gt: sxThang ? sxThang.cuoi : cur.cum,
    tot: (sxThang ? sxThang.cuoi : cur.cum) >= 0
  })), day && /*#__PURE__*/React.createElement("div", {
    className: `flex gap-2 items-start rounded-2xl p-3 text-sm border ${day.so < 0 ? "bg-rose-50 border-rose-200 text-rose-700" : "bg-emerald-50 border-emerald-200 text-emerald-700"}`
  }, day.so < 0 && /*#__PURE__*/React.createElement(TriangleAlert, {
    size: 16,
    className: "mt-0.5 shrink-0"
  }), /*#__PURE__*/React.createElement("span", null, day.so < 0 ? coXoay ? "Kể cả xoay vẫn thiếu: " : "Thiếu tiền: " : "Thấp nhất trong tháng ", /*#__PURE__*/React.createElement("b", null, fmt(day.so), "đ"), " ngày ", ngayNgan(month, day.d), ".", day.so < 0 ? " Dòng có nhãn đáy là lúc thiếu nhiều nhất." : coXoay && duBaoThang && duBaoThang.min < 0 ? ` Đã tính các dòng xoay màu tím, không xoay sẽ xuống ${fmt(duBaoThang.min)}đ.` : "")), /*#__PURE__*/React.createElement("section", {
    className: "bg-white rounded-2xl p-4 shadow-sm space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "font-semibold text-slate-700 flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(ShoppingBag, {
    size: 16
  }), " Chi sinh hoạt"), /*#__PURE__*/React.createElement(NumInput, {
    value: coChiRieng ? chiRieng : "",
    onChange: datChiThang,
    placeholder: cur.sh > 0 ? fmt(cur.sh) : "đặt số tiền",
    className: "w-32 text-right tabular-nums font-semibold bg-amber-50 border border-amber-200 rounded-lg px-2 py-1 outline-none focus:border-amber-400 text-sm"
  })), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400"
  }, coChiRieng ? "Số của tháng này, các tháng sau chưa đặt sẽ dùng tiếp số này. Xóa ô để dùng lại mức trước." : cur.sh > 0 ? `Đang dùng mức ${fmt(cur.sh)}đ của tháng trước. Nhập số khác thì từ tháng này trở đi dùng số mới.` : "Chưa đặt. Nhập số tiền ăn uống, đi lại… mỗi tháng để dòng tiền và dự báo sát hơn.", " Trừ đều mỗi ngày trong tháng.", shNguon && /*#__PURE__*/React.createElement("span", {
    className: "block mt-1 text-violet-600"
  }, "Đang tính trả bằng ", shNguon.ten, " (không phí), tiền mặt không bị trừ. Ngày ", shNguon.ngayHD, " tháng sau trả lại cho ", shNguon.ten, ".")))), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 lg:mt-0 lg:order-1 space-y-5"
  }, /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-baseline justify-between px-1 mb-2"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "font-semibold text-slate-700"
  }, "Lịch trong tháng")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 px-1 mb-2"
  }, (coSoDu ? "Số nhỏ = tiền còn trong tay sau khoản đó (đã trừ chi sinh hoạt tính đều" + (sxThang && !soDuThat ? ", dự báo nối tiếp từ số dư thật" : "") + "). " : "Số dư sau từng khoản chỉ hiện ở tháng bạn đã nhập số dư thật. ") + "Tick ✓ để ghi ngày trả thật. Dòng tím là gợi ý xoay, làm thật rồi thì bấm Đã làm."), /*#__PURE__*/React.createElement("ol", {
    className: "tc-list"
  }, /*#__PURE__*/React.createElement("li", {
    key: "du-dau-thang",
    className: "tc-row-phu px-3 py-2 flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex-1 min-w-0 text-sm text-slate-500"
  }, "Số dư đầu tháng", /*#__PURE__*/React.createElement("span", {
    className: "block text-xs text-slate-400"
  }, soDuThat ? `Suy ra từ số dư thật bạn nhập ngày ${soDuThat.ngay}` : sxThang ? "Nối tiếp từ tháng trước, đã tính xoay" + (coNhapTay ? ". Số nhập tay cũ không còn dùng, bấm X để bỏ" : "") : coNhapTay ? "Số nhập tay từ bản cũ. Bấm X để bỏ" : laThangNay ? "Nhập số dư thật bên dưới để app tự tính" : "Chưa có số dư thật, tính từ 0")), /*#__PURE__*/React.createElement("span", {
    className: `tabular-nums font-semibold ${dauHien < 0 ? "text-rose-500" : "text-slate-600"}`
  }, fmt(dauHien)), (coNhapTay || soDuThat) && /*#__PURE__*/React.createElement("button", {
    onClick: xoaDuDau,
    className: "p-1 text-slate-300 hover:text-rose-500 shrink-0",
    "aria-label": "Bỏ số dư đầu tháng"
  }, /*#__PURE__*/React.createElement(X, {
    size: 14
  }))), laThangNay && /*#__PURE__*/React.createElement("li", {
    key: "so-du-that",
    className: "tc-row-phu px-3 py-2 flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex-1 min-w-0 text-sm text-slate-500"
  }, "Số dư thật hôm nay", /*#__PURE__*/React.createElement("span", {
    className: "block text-xs text-slate-400"
  }, soDuThat ? `Đã nhập ${fmt(soDuThat.so)}đ ngày ${soDuThat.ngay}. Tick thêm khoản đã trả thì nhập lại cho khớp.` : "Nhập số tiền đang có, app tự suy ra số dư đầu tháng và dự báo các tháng sau")), /*#__PURE__*/React.createElement(NumInput, {
    value: soDuThat ? soDuThat.so : "",
    onChange: datSoDuThat,
    placeholder: "0",
    className: "w-32 text-right tabular-nums font-semibold bg-white border text-slate-600 border-slate-200 rounded-xl px-2 py-1 outline-none focus:border-violet-300"
  })), timeline.map((it, n) => {
    const tra = nhanTra(it);
    const mo = it.loai === "no" && !it.tinh;
    return /*#__PURE__*/React.createElement("li", {
      key: it.khoa || `${it.loai}-${it.id}-${n}`,
      className: `${mo ? "opacity-60 " : ""}${it.loai === "xoay" ? "tc-row-xoay" : it.loai === "truoc" ? "tc-row-truoc" : ""}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-3 p-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: `w-9 shrink-0 text-center text-xs font-semibold tabular-nums ${it.loai === "thu" ? "text-emerald-600" : it.loai === "truoc" ? "text-sky-600" : it.loai === "xoay" ? "text-violet-600" : "text-slate-500"}`
    }, String(it.day).padStart(2, "0")), /*#__PURE__*/React.createElement("button", {
      onClick: () => it.loai === "truoc" || it.loai === "xoay" ? null : moBang(it),
      className: "min-w-0 flex-1 text-left"
    }, /*#__PURE__*/React.createElement("div", {
      className: `font-medium truncate ${it.daTra && it.loai === "no" ? "line-through text-slate-300" : "text-slate-700"}`
    }, it.ten), /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-slate-400 flex items-center gap-1.5 flex-wrap"
    }, /*#__PURE__*/React.createElement("span", {
      className: "truncate"
    }, it.phu), [quaHan(it) && ["qh", "bg-amber-50 text-amber-700", "quá hạn, đã trả chưa?"], it.day_ && ["day", "bg-rose-50 text-rose-600", "đáy"], tra && ["tra", "bg-emerald-50 text-emerald-700", tra], it.loai === "truoc" && ["truoc", "bg-sky-50 text-sky-600", "trả trước"], it.cuoiKy && +it.goc.periods > 1 && ["cuoi", "bg-violet-50 text-violet-600", "kỳ cuối"], it.rieng && ["rieng", "bg-amber-50 text-amber-700", "riêng tháng này"]].filter(Boolean).slice(0, 2).map(([k, c, t]) => /*#__PURE__*/React.createElement("span", {
      key: k,
      className: `${c} px-1.5 py-0.5 rounded-md font-medium`
    }, t)))), /*#__PURE__*/React.createElement("div", {
      className: "text-right shrink-0"
    }, /*#__PURE__*/React.createElement("div", {
      className: `font-semibold tabular-nums ${it.loai === "thu" ? "text-emerald-500" : it.daTra && it.loai === "no" ? "text-slate-300" : it.loai === "truoc" ? "text-sky-600 text-sm" : it.loai === "xoay" ? "text-violet-600 text-sm" : "text-slate-700"}`
    }, it.tien > 0 ? "+" : "", fmt(it.tien)), coSoDu && !mo && /*#__PURE__*/React.createElement("div", {
      className: `text-xs tabular-nums ${it.bal < 0 ? "text-rose-400" : "text-slate-400"}`
    }, fmt(it.bal))), it.loai === "xoay" && (it.viec.loai === "vay" || it.viec.loai === "rut" || it.viec.loai === "doi") && /*#__PURE__*/React.createElement("button", {
      onClick: () => moDaLam(it),
      className: "px-2 py-1 shrink-0 rounded-lg bg-violet-500 text-white text-xs font-medium hover:bg-violet-600"
    }, "Đã làm"), (it.loai === "no" || it.loai === "truoc") && /*#__PURE__*/React.createElement("button", {
      onClick: () => bamTra(it),
      className: `w-9 h-9 shrink-0 rounded-xl border flex items-center justify-center transition ${it.daTra ? "bg-emerald-300 border-emerald-300 text-white" : "border-slate-200 text-transparent hover:border-emerald-300"}`,
      "aria-label": it.daTra ? "Bỏ đánh dấu đã trả" : "Đánh dấu đã trả"
    }, /*#__PURE__*/React.createElement(Check, {
      size: 16
    }))));
  }), timeline.length === 0 && /*#__PURE__*/React.createElement("li", {
    key: "trong",
    className: "p-5 text-center text-sm text-slate-400"
  }, "Tháng này chưa có khoản nào. Bấm nút cộng góc dưới để thêm.")))), chon && /*#__PURE__*/React.createElement(Sheet, {
    onClose: () => setChon(null)
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-lg font-semibold text-slate-800 truncate"
  }, chon.ten), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-500 mt-1"
  }, chon.phu), chon.goc && chon.goc.the && /*#__PURE__*/React.createElement("p", {
    className: "mt-3 text-sm text-slate-500 bg-slate-50 rounded-xl p-3"
  }, "Khoản này app tự tính từ dư nợ thẻ: mỗi tháng cộng lãi rồi trả tối thiểu. Sửa dư nợ, lãi, % tối thiểu hay trả thêm ở Tổng quan → Nguồn xoay → ", chon.goc.source, ". Trả xong thì tick ✓ như khoản thường."), (chon.loai === "no" || chon.lapLai) && !(chon.goc && chon.goc.the) && /*#__PURE__*/React.createElement("div", {
    className: "mt-4 bg-amber-50 border border-amber-200 rounded-xl p-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-amber-800 mb-2"
  }, "Số tiền riêng cho ", monthLabel(month).toLowerCase(), " \u2014 các tháng khác giữ nguyên"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(NumInput, {
    value: tienRieng,
    onChange: setTienRieng,
    className: "flex-1 min-w-0 text-right tabular-nums font-semibold bg-white border border-amber-200 rounded-lg px-2 py-1.5 outline-none focus:border-amber-400"
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      datRieng(chon.loai, chon.goc.id, tienRieng);
      setChon(null);
    },
    disabled: !(+tienRieng > 0),
    className: "px-3 py-1.5 rounded-lg bg-amber-300 text-amber-900 text-sm font-medium disabled:opacity-30 shrink-0"
  }, "Lưu")), chon.rieng && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      datRieng(chon.loai, chon.goc.id, "");
      setChon(null);
    },
    className: "mt-2 text-xs text-amber-700 underline hover:text-rose-600"
  }, "Bỏ số riêng, dùng lại mức chung ", fmt(chon.goc.amount))), nguonGop && +chon.goc.periods > 1 && /*#__PURE__*/React.createElement("div", {
    className: "mt-3 bg-violet-50 border border-violet-300 rounded-xl p-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-violet-800 mb-2"
  }, "Hóa đơn ", nguonGop.ten, " kỳ này có phần tiêu mới đổi được trả góp? Nhập số ", nguonGop.ten, " báo để app gợi ý đổi mấy kỳ."), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement(NumInput, {
    value: hdSo,
    onChange: setHdSo,
    placeholder: "phần đổi được",
    className: "flex-1 min-w-0 text-right tabular-nums font-semibold bg-white border border-violet-300 rounded-lg px-2 py-1.5 outline-none focus:border-violet-300"
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      ghiHoaDon(nguonGop, hdSo, month, chon.han);
      setChon(null);
    },
    disabled: !(+hdSo >= 1e5),
    className: "px-3 py-1.5 rounded-lg bg-violet-200 text-violet-800 text-sm font-medium disabled:opacity-30 shrink-0"
  }, "Thêm"))), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 space-y-2"
  }, nguonGop && +chon.goc.periods === 1 && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      moDoiGop(nguonGop, Math.abs(chon.tien), month, chon.day);
      setChon(null);
    },
    className: "w-full py-3 rounded-xl bg-violet-300 text-violet-900 font-medium hover:bg-violet-400"
  }, "Đổi trả góp"), !chon.goc.the && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      moSua(chon.loai, chon.goc);
      setChon(null);
    },
    className: "w-full py-3 rounded-xl bg-violet-100 text-violet-800 font-medium hover:bg-violet-200 flex items-center justify-center gap-2"
  }, /*#__PURE__*/React.createElement(Pencil, {
    size: 16
  }), " Sửa toàn bộ khoản"), !chon.goc.the && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      moXoa(chon.loai, chon.goc.id, chon.ten);
      setChon(null);
    },
    className: "w-full py-3 rounded-xl bg-rose-100 text-rose-800 font-medium hover:bg-rose-200 flex items-center justify-center gap-2"
  }, /*#__PURE__*/React.createElement(Trash2, {
    size: 16
  }), " Xóa"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setChon(null),
    className: "w-full py-3 rounded-xl bg-slate-100 text-slate-600 font-medium"
  }, "Đóng"))));
}

/* ================================================================== */
/* Tab: Tổng quan                                                      */
/* ================================================================== */

function TabTongQuan({
  NAY,
  months,
  byMonth,
  month,
  setMonth,
  setTab,
  totalLeft,
  endMonth,
  maxDue,
  debts,
  incomes,
  nguon,
  setNguon,
  duBao,
  sauXoay,
  xoay,
  theNo = [],
  moSua,
  moXoa,
  moThem
}) {
  const [mo, setMo] = useState({
    thang: true,
    xoay: true,
    no: false,
    thu: false,
    nguon: false
  });
  const bat = k => setMo(m => ({
    ...m,
    [k]: !m[k]
  }));
  // Số chính là số sau xoay; số chưa xoay chỉ ghi kèm khi khác
  const sx = sauXoay;
  const am = sx.min < 0;
  const coXoay = !!xoay.kq;
  return /*#__PURE__*/React.createElement("div", {
    className: "px-4 pt-4 space-y-4 lg:grid lg:grid-cols-2 lg:gap-6 lg:space-y-0 lg:items-start"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement(ONho, {
    nhan: "Còn phải trả từ tháng này",
    gt: totalLeft,
    nen: "bg-rose-50"
  }), /*#__PURE__*/React.createElement(ONho, {
    nhan: "Dự kiến hết nợ",
    chu: monthLabel(endMonth) + (theNo.some(t => !t.hetNo) ? " · thẻ chưa hết" : ""),
    nen: "bg-emerald-50"
  }), /*#__PURE__*/React.createElement(ONho, {
    nhan: coXoay ? "Tiền thấp nhất (đã tính xoay)" : "Tiền thấp nhất",
    chu: `${fmt(sx.min)}đ` + (sx.minK ? ` · ${ngayNgan(sx.minK, sx.minD)}` : ""),
    nen: am ? "bg-rose-50" : "bg-emerald-50"
  }), /*#__PURE__*/React.createElement(ONho, {
    nhan: "Hết âm từ",
    chu: !am ? "Không bị âm" : sx.hetAm ? monthLabel(sx.hetAm) : "Chưa hết trong kỳ",
    nen: am ? "bg-amber-50" : "bg-emerald-50"
  })), coXoay && duBao.min < 0 && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 px-1"
  }, "Nếu không xoay: thấp nhất ", fmt(duBao.min), "đ ngày ", ngayNgan(duBao.minK, duBao.minD), duBao.hetAm ? `, hết âm từ ${monthLabel(duBao.hetAm).toLowerCase()}` : "", "."), /*#__PURE__*/React.createElement("p", {
    className: `text-xs rounded-xl px-3 py-2 ${!duBao.that || duBao.cu ? "bg-amber-50 text-amber-800 border border-amber-200" : "text-slate-400"}`
  }, duBao.that ? `Dự báo tính nối tiếp từ số dư thật ${fmt(duBao.that.so)}đ ngày ${ngayNgan(duBao.moc, duBao.that.ngay)}, trừ chi sinh hoạt tính đều mỗi ngày.` + (duBao.cu ? " Số này đã cũ, hãy nhập lại số dư thật ở tab Tháng này để dự báo đúng." : "") : "Chưa nhập số dư thật nên dự báo đang tính từ 0 đầu tháng này. Nhập số dư thật ở tab Tháng này."), /*#__PURE__*/React.createElement(Muc, {
    tieuDe: "Tất cả các tháng",
    mo: mo.thang,
    bat: () => bat("thang")
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-2xl overflow-hidden shadow-sm"
  }, months.map(k => {
    const b = byMonth[k];
    const db = sx.thang[k];
    const active = k === month;
    const ends = debts.filter(d => debtInMonth(d, k)?.isLast).length;
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      onClick: () => {
        setMonth(k);
        setTab("thang");
      },
      className: `w-full flex items-center gap-3 px-3 py-2.5 border-b border-slate-50 last:border-0 text-left transition ${active ? "bg-violet-50" : "hover:bg-slate-50"}`
    }, /*#__PURE__*/React.createElement("span", {
      className: "w-20 shrink-0 text-sm font-medium text-slate-600"
    }, shortMonth(k)), /*#__PURE__*/React.createElement("div", {
      className: "flex-1 min-w-0"
    }, /*#__PURE__*/React.createElement("div", {
      className: "h-2 rounded-full bg-slate-100 overflow-hidden"
    }, /*#__PURE__*/React.createElement("div", {
      className: "h-full rounded-full tc-fill",
      style: {
        width: `${b.due / maxDue * 100}%`
      }
    })), /*#__PURE__*/React.createElement("div", {
      className: "text-xs mt-0.5 flex gap-2 flex-wrap"
    }, db && /*#__PURE__*/React.createElement("span", {
      className: db.cuoi < 0 ? "text-rose-500" : "text-emerald-600"
    }, "cuối tháng ", fmt(db.cuoi)), db && db.min < 0 && db.min < db.cuoi - 1 && /*#__PURE__*/React.createElement("span", {
      className: "text-rose-400"
    }, "thấp nhất ", fmt(db.min)), ends > 0 && /*#__PURE__*/React.createElement("span", {
      className: "text-violet-500"
    }, ends, " khoản kết thúc"))), /*#__PURE__*/React.createElement("span", {
      className: "tabular-nums text-sm font-semibold shrink-0 text-slate-700"
    }, fmt(b.due)));
  })))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement(Muc, {
    tieuDe: "Gợi ý xoay vòng",
    mo: mo.xoay,
    bat: () => bat("xoay")
  }, /*#__PURE__*/React.createElement(GoiYXoay, {
    NAY: NAY,
    duBao: duBao,
    xoay: xoay,
    moNguon: () => setMo(m => ({
      ...m,
      nguon: true
    }))
  })), /*#__PURE__*/React.createElement(Muc, {
    tieuDe: "Nguồn xoay",
    mo: mo.nguon,
    bat: () => bat("nguon")
  }, /*#__PURE__*/React.createElement(QuanLyNguon, {
    nguon: nguon,
    setNguon: setNguon,
    giu: xoay.giu,
    theNo: theNo,
    moXoa: moXoa
  })), /*#__PURE__*/React.createElement(Muc, {
    tieuDe: `Khoản nợ (${debts.length})`,
    mo: mo.no,
    bat: () => bat("no"),
    them: () => moThem("no")
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-2xl overflow-hidden shadow-sm"
  }, debts.slice().sort((a, b) => a.day - b.day).map(d => {
    const end = addM(d.start, d.periods - 1);
    return /*#__PURE__*/React.createElement(Dong, {
      key: d.id,
      nhan: String(d.day).padStart(2, "0"),
      mau: "violet",
      ten: d.name,
      done: diffM(end, month) > 0,
      phu: `${d.periods} kỳ · ${shortMonth(d.start)} → ${shortMonth(end)}`,
      tien: fmt(d.amount),
      tienMau: "text-slate-700",
      sua: () => moSua("no", d),
      xoa: () => moXoa("no", d.id, d.name)
    });
  }), debts.length === 0 && /*#__PURE__*/React.createElement("p", {
    className: "p-4 text-sm text-slate-400 text-center"
  }, "Chưa có khoản nợ nào."))), /*#__PURE__*/React.createElement(Muc, {
    tieuDe: `Thu nhập (${incomes.length})`,
    mo: mo.thu,
    bat: () => bat("thu"),
    them: () => moThem("thu")
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-2xl overflow-hidden shadow-sm"
  }, incomes.map(i => /*#__PURE__*/React.createElement(Dong, {
    key: i.id,
    nhan: String(i.day).padStart(2, "0"),
    mau: "emerald",
    ten: i.name,
    phu: i.repeat ? `Lặp hàng tháng từ ${shortMonth(i.month)}` : monthLabel(i.month),
    tien: `+${fmt(i.amount)}`,
    tienMau: "text-emerald-500",
    sua: () => moSua("thu", i),
    xoa: () => moXoa("thu", i.id, i.name)
  })), incomes.length === 0 && /*#__PURE__*/React.createElement("p", {
    className: "p-4 text-sm text-slate-400 text-center"
  }, "Chưa có khoản thu nào.")))));
}

/* Gợi ý xoay vòng: tóm tắt từng nguồn và danh sách việc cần làm theo ngày */
function GoiYXoay({
  NAY,
  duBao,
  xoay,
  moNguon
}) {
  const [heT, setHet] = useState(false);
  const hop = "bg-white rounded-2xl p-3 shadow-sm space-y-3 text-sm";
  if (duBao.min >= 0) return /*#__PURE__*/React.createElement("div", {
    className: hop
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-emerald-700"
  }, "Theo dự báo, tiền không bị âm tháng nào. Chưa cần xoay."));
  if (!xoay.ds.length || !xoay.kq) return /*#__PURE__*/React.createElement("div", {
    className: hop
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-slate-500"
  }, "Dự báo bị âm thấp nhất ", /*#__PURE__*/React.createElement("b", {
    className: "text-rose-500"
  }, fmt(duBao.min), "đ"), ". Khai báo hạn mức và phí của thẻ, ví trả sau, khoản vay ở mục Nguồn xoay để app gợi ý dùng nguồn nào, bao nhiêu, khi nào trả."), /*#__PURE__*/React.createElement("button", {
    onClick: moNguon,
    className: "px-3 py-1.5 rounded-lg bg-violet-200 text-violet-800 text-sm font-medium"
  }, "Mở mục Nguồn xoay"));
  const {
    ds,
    kq,
    canThem,
    tu,
    den
  } = xoay;
  const tongPhi = kq.phi.reduce((s, x) => s + x, 0);
  // Việc từ hôm nay trở đi, nhóm theo tháng; mặc định hiện 3 tháng đầu
  const nhom = [];
  // Kỳ góp của các lần đổi gợi ý chỉ hiện trong lịch tháng, không lặp lại ở đây
  kq.viec.filter(v => v.loai !== "gop" && (diffM(NAY.key, v.k) > 0 || v.k === NAY.key && v.d >= NAY.ngay)).forEach(v => {
    const g = nhom[nhom.length - 1];
    if (g && g.k === v.k) g.ds.push(v);else nhom.push({
      k: v.k,
      ds: [v]
    });
  });
  const hien = heT ? nhom : nhom.slice(0, 3);
  return /*#__PURE__*/React.createElement("div", {
    className: hop
  }, kq.hut < -1 ? /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 items-start bg-rose-50 border border-rose-200 text-rose-700 rounded-xl p-3"
  }, /*#__PURE__*/React.createElement(TriangleAlert, {
    size: 16,
    className: "mt-0.5 shrink-0"
  }), /*#__PURE__*/React.createElement("span", null, "Dùng hết hạn mức vẫn còn hụt tối đa ", /*#__PURE__*/React.createElement("b", null, fmt(-kq.hut), "đ"), " ngày ", ngayNgan(kq.hutK, kq.hutD), ".", canThem > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, " Cần thêm thu hoặc giảm chi khoảng ", /*#__PURE__*/React.createElement("b", null, fmt(canThem), "đ mỗi tháng"), " từ ", shortMonth(tu), " đến ", shortMonth(den), "."))) : /*#__PURE__*/React.createElement("p", {
    className: "bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl p-3"
  }, "Đủ xoay. Tổng phí ước tính khoảng ", /*#__PURE__*/React.createElement("b", null, fmt(tongPhi), "đ"), "."), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1"
  }, ds.map((n, i) => /*#__PURE__*/React.createElement("div", {
    key: n.id,
    className: "text-xs text-slate-500"
  }, /*#__PURE__*/React.createElement("b", {
    className: "text-slate-700"
  }, n.ten), ": ", kq.dau[i] ? `từ ${ngayNgan(kq.dau[i].k, kq.dau[i].d)} · cao nhất ${fmt(kq.cao[i].so)} · ${kq.het[i] ? `xong ${ngayNgan(kq.het[i].k, kq.het[i].d)}` : "chưa xong trong kỳ dự báo"} · phí ${fmt(kq.phi[i])}` : kq.shI === i ? "chỉ dùng trả chi sinh hoạt" : "không cần dùng", kq.shI === i && kq.shTu && ` · trả chi sinh hoạt từ ${ngayNgan(kq.shTu.k, kq.shTu.d)}, không phí, trả lại ngày ${n.ngayHD} hằng tháng`, (() => {
    const dd = kq.viec.filter(v => v.loai === "doi" && v.i === i);
    return dd.length ? ` · đổi trả góp ${dd.length} lần, phí đổi ${fmt(dd.reduce((s, v) => s + v.so * n.gop * v.ky, 0))} (đã gồm trong phí)` : "";
  })()))), hien.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "border-t border-slate-100 pt-2 space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-medium text-slate-700"
  }, "Việc cần làm"), hien.map(g => /*#__PURE__*/React.createElement("div", {
    key: g.k
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400 mb-1"
  }, monthLabel(g.k)), g.ds.map(v => {
    const m = moTaViec(v, ds[v.i]);
    return /*#__PURE__*/React.createElement("div", {
      key: `${v.d}|${v.i}|${v.loai}`,
      className: "flex items-center gap-2 py-1"
    }, /*#__PURE__*/React.createElement("span", {
      className: "w-9 shrink-0 text-center text-xs font-semibold tabular-nums text-violet-600"
    }, String(v.d).padStart(2, "0")), /*#__PURE__*/React.createElement("div", {
      className: "flex-1 min-w-0"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-slate-700 truncate"
    }, m.ten), m.phu !== "Gợi ý xoay" && /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-slate-400"
    }, m.phu.replace("Gợi ý xoay · ", ""))), /*#__PURE__*/React.createElement("span", {
      className: `tabular-nums font-semibold shrink-0 ${m.tien > 0 ? "text-violet-600" : "text-slate-700"}`
    }, m.tien > 0 ? "+" : "", fmt(m.tien)));
  }))), nhom.length > 3 && /*#__PURE__*/React.createElement("button", {
    onClick: () => setHet(x => !x),
    className: "text-xs text-violet-600 underline"
  }, heT ? "Thu gọn" : `Xem thêm ${nhom.length - 3} tháng`)), /*#__PURE__*/React.createElement("p", {
    className: "text-[11px] text-slate-400"
  }, "Dấu + là tiền vào tay, số âm là tiền trả lại. Các việc này hiện thành dòng tím trong lịch từng tháng; làm thật rồi thì bấm Đã làm ở đó để ghi khoản phải trả. Trả đủ đúng hạn từng kỳ để không bị ghi nợ xấu."));
}

/* Đổi hóa đơn sang trả góp: chọn số tiền, số kỳ; mỗi kỳ tự tính (số / kỳ + phí tháng x số), sửa được cho khớp app nguồn.
   Kỳ 1 trả ngay trong hóa đơn đó. Lưu: giảm hóa đơn 1 kỳ, thêm khoản góp. */
function GhiDoiGop({
  doiGop,
  onClose,
  onLuu
}) {
  const {
    n,
    k
  } = doiGop;
  const [so, setSo] = useState(doiGop.so);
  const [ky, setKy] = useState(doiGop.ky);
  const [moiKyTay, setMoiKyTay] = useState("");
  const [han, setHan] = useState({
    k: doiGop.k,
    d: doiGop.d
  });
  const moiKy = moiKyTay !== "" ? +moiKyTay : Math.round(+so * (1 / ky + n.gop));
  const ok = +so >= 1e5 && moiKy > 0;
  return /*#__PURE__*/React.createElement(Sheet, {
    onClose: onClose
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-lg font-semibold text-slate-800"
  }, "Đổi hóa đơn ", n.ten, " sang trả góp"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-500 mt-1"
  }, "Hóa đơn hạn ", ngayNgan(k, doiGop.d), ". Kỳ 1 trả ngay trong hóa đơn này. Phí ", String(Math.round(n.gop * 1000) / 10).replace(".", ","), "% mỗi tháng trên số đổi."), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 space-y-2.5"
  }, /*#__PURE__*/React.createElement(Truong, {
    nhan: "Số đổi"
  }, /*#__PURE__*/React.createElement(NumInput, {
    value: so,
    onChange: v => {
      setSo(v);
      setMoiKyTay("");
    },
    className: `${inp} text-right tabular-nums font-semibold`
  })), /*#__PURE__*/React.createElement(Truong, {
    nhan: "Số kỳ"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, [3, 6, 9, 12].map(N => /*#__PURE__*/React.createElement("button", {
    key: N,
    type: "button",
    onClick: () => {
      setKy(N);
      setMoiKyTay("");
    },
    className: `flex-1 py-2 rounded-xl text-sm font-medium ${ky === N ? "bg-violet-300 text-violet-900" : "bg-slate-100 text-slate-600"}`
  }, N, " kỳ", N === doiGop.ky ? " ★" : "")))), /*#__PURE__*/React.createElement(Truong, {
    nhan: `Mỗi kỳ (tổng phí ${fmt(Math.max(0, moiKy * ky - +so))})`
  }, /*#__PURE__*/React.createElement(NumInput, {
    value: moiKy,
    onChange: setMoiKyTay,
    className: `${inp} text-right tabular-nums`
  })), /*#__PURE__*/React.createElement(ChonNgay, {
    nhan: "Kỳ 1 trả ngày",
    value: han.d,
    onPick: d => setHan(h => ({
      ...h,
      d
    })),
    doiThang: m => setHan(h => ({
      ...h,
      k: m
    })),
    tone: "violet",
    month: han.k
  }), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400"
  }, "★ là số kỳ app gợi ý. Đổi xong trong ", n.ten, " thì sửa số mỗi kỳ cho đúng rồi Lưu.")), /*#__PURE__*/React.createElement("button", {
    onClick: () => ok && onLuu({
      n,
      so: +so,
      ky,
      moiKy,
      k: han.k,
      d: han.d
    }),
    disabled: !ok,
    className: "mt-4 w-full py-2.5 rounded-xl bg-violet-300 text-violet-900 font-medium disabled:opacity-30 hover:bg-violet-400"
  }, "Lưu"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: "mt-2 w-full py-2.5 rounded-xl bg-slate-100 text-slate-600 font-medium"
  }, "Hủy"));
}

/* Ghi một việc xoay đã làm thật: tạo khoản nợ phải trả lại nguồn, nhập lại số dư thật.
   Vay: trả cả gốc và phí sau một kỳ. Thẻ, ví: trả vào ngày hóa đơn tháng sau (nếu nguồn có), không thì sau một kỳ. */
function GhiDaLam({
  daLam,
  NAY,
  soDuCu,
  onClose,
  onLuu
}) {
  const {
    v,
    n,
    goc
  } = daLam;
  const laVay = v.loai === "vay";
  // Ngày làm: ngày gợi ý nếu đã qua, không thì hôm nay (làm sớm hơn gợi ý)
  const quaRoi = diffM(v.k, NAY.key) > 0 || v.k === NAY.key && v.d <= NAY.ngay;
  const lam = quaRoi ? {
    k: v.k,
    d: v.d
  } : {
    k: NAY.key,
    d: NAY.ngay
  };
  const hanMacDinh = !laVay && goc.ngayHoaDon ? {
    k: addM(lam.k, 1),
    d: goc.ngayHoaDon
  } : ngaySau(lam.k, lam.d, n.ky);
  const [so, setSo] = useState(Math.round(laVay ? v.tra : v.so));
  const [han, setHan] = useState(hanMacDinh);
  const [soDu, setSoDu] = useState("");
  const ok = +so > 0;
  return /*#__PURE__*/React.createElement(Sheet, {
    onClose: onClose
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-lg font-semibold text-slate-800"
  }, laVay ? `Đã vay ${n.ten}` : `Đã dùng ${n.ten}`), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-500 mt-1"
  }, "App sẽ thêm khoản phải trả lại ", n.ten, ". Sửa số và hạn cho đúng với app của bạn."), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 space-y-2.5"
  }, /*#__PURE__*/React.createElement(Truong, {
    nhan: laVay ? "Số phải trả (gốc + phí)" : "Số phải trả lại"
  }, /*#__PURE__*/React.createElement(NumInput, {
    value: so,
    onChange: setSo,
    className: `${inp} text-right tabular-nums font-semibold`
  })), /*#__PURE__*/React.createElement(ChonNgay, {
    nhan: "Hạn trả",
    value: han.d,
    onPick: d => setHan(h => ({
      ...h,
      d
    })),
    doiThang: k => setHan(h => ({
      ...h,
      k
    })),
    tone: "violet",
    month: han.k
  }), /*#__PURE__*/React.createElement(Truong, {
    nhan: "Số dư thật hôm nay (nếu tiền đã vào tài khoản)"
  }, /*#__PURE__*/React.createElement(NumInput, {
    value: soDu,
    onChange: setSoDu,
    placeholder: soDuCu ? `đang là ${fmt(soDuCu.so)}` : "bỏ trống nếu chưa",
    className: `${inp} text-right tabular-nums`
  })), !laVay && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400"
  }, "Trả thẳng hóa đơn nào bằng ", n.ten, " thì tick ✓ khoản đó như đã trả, rồi nhập số dư thật.")), /*#__PURE__*/React.createElement("button", {
    onClick: () => ok && onLuu({
      no: {
        id: `u${Date.now()}`,
        name: `${laVay ? "Vay" : "Dùng"} ${n.ten} ${ngayNgan(lam.k, lam.d)}`,
        source: n.ten,
        amount: +so,
        periods: 1,
        day: Math.min(han.d, 31),
        start: han.k,
        ov: {}
      },
      soDu
    }),
    disabled: !ok,
    className: "mt-4 w-full py-2.5 rounded-xl bg-violet-300 text-violet-900 font-medium disabled:opacity-30 hover:bg-violet-400"
  }, "Lưu"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: "mt-2 w-full py-2.5 rounded-xl bg-slate-100 text-slate-600 font-medium"
  }, "Hủy"));
}

/* Nguồn xoay: thẻ tín dụng, ví trả sau, khoản vay xoay vòng. Có hạn mức thì app mới dùng để gợi ý */
function QuanLyNguon({
  nguon,
  setNguon,
  giu = {},
  theNo = [],
  moXoa
}) {
  const [ten, setTen] = useState("");
  const [moRong, setMoRong] = useState({}); // nguồn chưa có hạn mức chỉ hiện tên, bấm mới mở các ô
  const them = () => {
    if (!ten.trim()) return;
    setNguon(l => [...l, {
      id: "u" + Date.now(),
      ten: ten.trim(),
      traSau: true,
      xoay: {
        han: 0,
        phi: 1.5,
        ky: 30
      }
    }]);
    setTen("");
  };
  const doiXoay = (id, k, v) => setNguon(l => l.map(n => n.id === id ? {
    ...n,
    xoay: {
      han: 0,
      phi: 0,
      ky: 30,
      ...(n.xoay || {}),
      [k]: v
    }
  } : n));
  const doiTen = (id, v) => setNguon(l => l.map(n => n.id === id ? {
    ...n,
    ten: v
  } : n));
  // Dư nợ thẻ quay vòng: mặc định lãi 3,19%/tháng (mức cao nhất Sacombank công bố từ 02/2026), tối thiểu 3%
  const doiThe = (id, k, v) => setNguon(l => l.map(n => n.id === id ? {
    ...n,
    the: k === null ? undefined : {
      duNo: 0,
      tuThang: addM(homNay().key, 1),
      ngay: +n.ngayHoaDon || 5,
      lai: 3.19,
      toiThieu: 3,
      traThem: 0,
      ...(n.the || {}),
      ...(k ? {
        [k]: v
      } : {})
    }
  } : n));
  const doiNgayHD = (id, v) => setNguon(l => l.map(n => n.id === id ? {
    ...n,
    ngayHoaDon: v
  } : n));
  const soThapPhan = s => {
    const t = String(s).replace(",", ".").replace(/[^\d.]/g, "");
    return t === "" ? "" : t;
  };
  const o = "border border-slate-200 rounded-lg px-2 py-1.5 text-sm outline-none focus:border-violet-300";
  return /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-2xl p-3 shadow-sm space-y-3"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400"
  }, /*#__PURE__*/React.createElement("b", null, "Tổng hạn mức"), ": app tự trừ các khoản nợ chưa trả có tên hoặc nguồn chứa tên này, trả kỳ nào trống lại kỳ đó. ", /*#__PURE__*/React.createElement("b", null, "Vay tối thiểu"), ": để 0 với thẻ, ví trả sau; nhập số với khoản vay như Cake (vay tròn, trả cả gốc và phí khi hết kỳ). Ví dụ vay 6tr trả 6 689k sau 45 ngày là phí 11,48 mỗi 45 ngày. Hạn mức 0 thì không dùng."), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, nguon.map(n => {
    const x = n.xoay || {};
    const g = giu[n.id];
    const hienO = +x.han > 0 || moRong[n.id];
    return /*#__PURE__*/React.createElement("div", {
      key: n.id,
      className: "border border-slate-100 rounded-xl p-2 space-y-1.5"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2"
    }, /*#__PURE__*/React.createElement("input", {
      value: n.ten,
      onChange: e => doiTen(n.id, e.target.value),
      className: `flex-1 min-w-0 ${o}`
    }), !hienO && /*#__PURE__*/React.createElement("button", {
      onClick: () => setMoRong(m => ({
        ...m,
        [n.id]: true
      })),
      className: "px-2 py-1 shrink-0 rounded-lg bg-violet-100 text-violet-800 text-xs font-medium hover:bg-violet-200"
    }, "Dùng để xoay"), !hienO && n.traSau && !n.the && /*#__PURE__*/React.createElement("button", {
      onClick: () => doiThe(n.id),
      className: "px-2 py-1 shrink-0 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium hover:bg-slate-200"
    }, "Dư nợ thẻ"), /*#__PURE__*/React.createElement("button", {
      onClick: () => moXoa("nguon", n.id, n.ten),
      className: "p-1.5 text-slate-300 hover:text-rose-500 shrink-0",
      "aria-label": "Xóa"
    }, /*#__PURE__*/React.createElement(Trash2, {
      size: 15
    }))), hienO && /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-2 gap-2"
    }, /*#__PURE__*/React.createElement(Truong, {
      nhan: "Tổng hạn mức"
    }, /*#__PURE__*/React.createElement(NumInput, {
      value: x.han || "",
      onChange: v => doiXoay(n.id, "han", v === "" ? 0 : v),
      className: `w-full text-right tabular-nums ${o}`
    })), /*#__PURE__*/React.createElement(Truong, {
      nhan: "Phí % mỗi kỳ"
    }, /*#__PURE__*/React.createElement("input", {
      type: "text",
      inputMode: "decimal",
      value: x.phi === undefined ? "" : String(x.phi).replace(".", ","),
      onChange: e => {
        const t = soThapPhan(e.target.value);
        doiXoay(n.id, "phi", t === "" ? 0 : t.endsWith(".") ? t : +t);
      },
      className: `w-full text-right tabular-nums ${o}`
    })), /*#__PURE__*/React.createElement(Truong, {
      nhan: "Ngày mỗi kỳ"
    }, /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: "1",
      max: "365",
      value: x.ky || 30,
      onChange: e => doiXoay(n.id, "ky", Math.min(365, Math.max(1, +e.target.value || 30))),
      className: `w-full text-right tabular-nums ${o}`
    })), /*#__PURE__*/React.createElement(Truong, {
      nhan: "Vay tối thiểu"
    }, /*#__PURE__*/React.createElement(NumInput, {
      value: x.toiThieu || "",
      onChange: v => doiXoay(n.id, "toiThieu", v === "" ? 0 : v),
      placeholder: "0 = thẻ, ví",
      className: `w-full text-right tabular-nums ${o}`
    }))), hienO && !(+x.toiThieu > 0) && /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2 text-xs text-slate-500"
    }, /*#__PURE__*/React.createElement("label", {
      className: "flex-1 min-w-0 flex items-center gap-2"
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: !!x.chiSH,
      onChange: e => doiXoay(n.id, "chiSH", e.target.checked),
      className: "w-4 h-4 accent-emerald-400 shrink-0"
    }), "Trả chi sinh hoạt bằng nguồn này (không phí)")), hienO && !(+x.toiThieu > 0) && /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2 text-xs text-slate-500"
    }, /*#__PURE__*/React.createElement("label", {
      className: "flex-1 min-w-0 flex items-center gap-2"
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: !!x.doiGop,
      onChange: e => doiXoay(n.id, "doiGop", e.target.checked),
      className: "w-4 h-4 accent-emerald-400 shrink-0"
    }), "Cho đổi hóa đơn sang trả góp (3, 6, 9, 12 kỳ)"), x.doiGop && /*#__PURE__*/React.createElement(React.Fragment, null, "phí %/tháng", /*#__PURE__*/React.createElement("input", {
      type: "text",
      inputMode: "decimal",
      value: x.phiGop === undefined ? "3" : String(x.phiGop).replace(".", ","),
      onChange: e => {
        const t = soThapPhan(e.target.value);
        doiXoay(n.id, "phiGop", t === "" ? 0 : t.endsWith(".") ? t : +t);
      },
      className: `w-14 text-right tabular-nums ${o}`
    }))), hienO && !(+x.toiThieu > 0) && (x.chiSH || x.doiGop) && /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2 text-xs text-slate-500"
    }, /*#__PURE__*/React.createElement("span", {
      className: "flex-1 min-w-0"
    }, "Ngày đến hạn hóa đơn hằng tháng (trả lại chi sinh hoạt, kỳ góp)"), /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: "1",
      max: "31",
      value: n.ngayHoaDon || 15,
      onChange: e => doiNgayHD(n.id, Math.min(31, Math.max(1, +e.target.value || 15))),
      className: `w-14 text-right tabular-nums ${o}`
    })), n.the && /*#__PURE__*/React.createElement(TheQuayVong, {
      n: n,
      lich: theNo.find(t => t.nguonId === n.id),
      doiThe: doiThe,
      o: o,
      soThapPhan: soThapPhan
    }), +x.han > 0 && g && g.so > 0 && /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-slate-400"
    }, "Đang trừ ", fmt(g.so), " của: ", g.ten.join(", "), ". Còn trống hôm nay khoảng ", /*#__PURE__*/React.createElement("b", {
      className: "text-slate-600"
    }, fmt(Math.max(0, x.han - g.so))), "."));
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 pt-2 border-t border-slate-100"
  }, /*#__PURE__*/React.createElement("input", {
    value: ten,
    onChange: e => setTen(e.target.value),
    placeholder: "Tên nguồn mới, VD: Cake",
    className: `flex-1 min-w-0 ${o}`
  }), /*#__PURE__*/React.createElement("button", {
    onClick: them,
    disabled: !ten.trim(),
    className: "px-3 py-1.5 rounded-lg bg-violet-200 text-violet-800 text-sm font-medium disabled:opacity-30 shrink-0"
  }, "Thêm")));
}

/* Ô nhập dư nợ thẻ quay vòng của một nguồn, kèm tóm tắt lịch trả tối thiểu */
function TheQuayVong({
  n,
  lich,
  doiThe,
  o,
  soThapPhan
}) {
  const t = n.the;
  const oSo = (k, nhan) => /*#__PURE__*/React.createElement(Truong, {
    nhan: nhan
  }, /*#__PURE__*/React.createElement("input", {
    type: "text",
    inputMode: "decimal",
    value: t[k] === undefined ? "" : String(t[k]).replace(".", ","),
    onChange: e => {
      const v = soThapPhan(e.target.value);
      doiThe(n.id, k, v === "" ? 0 : v.endsWith(".") ? v : +v);
    },
    className: `w-full text-right tabular-nums ${o}`
  }));
  const dau = lich ? lich.start : null;
  return /*#__PURE__*/React.createElement("div", {
    className: "tc-the space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-medium text-slate-600"
  }, "Dư nợ thẻ quay vòng"), /*#__PURE__*/React.createElement("button", {
    onClick: () => doiThe(n.id, null),
    className: "text-xs text-slate-400 hover:text-rose-500"
  }, "Bỏ")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement(Truong, {
    nhan: "Dư nợ còn lại"
  }, /*#__PURE__*/React.createElement(NumInput, {
    value: t.duNo || "",
    onChange: v => doiThe(n.id, "duNo", v === "" ? 0 : v),
    className: `w-full text-right tabular-nums ${o}`
  })), /*#__PURE__*/React.createElement(Truong, {
    nhan: "Tự tính từ tháng"
  }, /*#__PURE__*/React.createElement("input", {
    type: "month",
    value: t.tuThang || "",
    onChange: e => /^\d{4}-\d{2}$/.test(e.target.value) && doiThe(n.id, "tuThang", e.target.value),
    className: `w-full ${o}`
  })), /*#__PURE__*/React.createElement(Truong, {
    nhan: "Ngày trả"
  }, /*#__PURE__*/React.createElement("input", {
    type: "number",
    min: "1",
    max: "31",
    value: t.ngay || 4,
    onChange: e => doiThe(n.id, "ngay", Math.min(31, Math.max(1, +e.target.value || 4))),
    className: `w-full text-right tabular-nums ${o}`
  })), oSo("lai", "Lãi %/tháng"), oSo("toiThieu", "Trả tối thiểu %"), /*#__PURE__*/React.createElement(Truong, {
    nhan: "Trả thêm mỗi tháng"
  }, /*#__PURE__*/React.createElement(NumInput, {
    value: t.traThem || "",
    onChange: v => doiThe(n.id, "traThem", v === "" ? 0 : v),
    className: `w-full text-right tabular-nums ${o}`
  }))), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400"
  }, lich ? /*#__PURE__*/React.createElement(React.Fragment, null, "Kỳ ", shortMonth(dau), " trả ", /*#__PURE__*/React.createElement("b", {
    className: "text-slate-600"
  }, fmt(lich.ov[dau])), " (lãi ", fmt(lich.lai[dau]), "). ", lich.hetNo ? `Trả hết vào ${shortMonth(lich.hetNo)}, tổng lãi ${fmt(lich.tongLai)}.` : `Đến ${shortMonth(lich.denThang)} vẫn còn ${fmt(lich.conCuoi)}, tổng lãi ${fmt(lich.tongLai)}.`, " Dư nợ là số còn lại sau kỳ trả gần nhất, không gồm phần trả góp đã ghi riêng.") : "Nhập dư nợ còn lại sau kỳ trả gần nhất (không gồm phần trả góp đã ghi riêng). App tự cộng lãi và trừ tiền trả tối thiểu mỗi tháng."));
}

/* ================================================================== */
/* Tab: Đồng bộ                                                        */
/* ================================================================== */

function TabDongBo({
  sync
}) {
  const tone = {
    on: "bg-emerald-50 text-emerald-700 border-emerald-200",
    loi: "bg-rose-50 text-rose-700 border-rose-200",
    dang: "bg-amber-50 text-amber-700 border-amber-200"
  }[sync.state] || "bg-slate-50 text-slate-500 border-slate-200";
  return /*#__PURE__*/React.createElement("div", {
    className: "px-4 pt-4 space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: `rounded-2xl border p-3 text-sm ${tone}`
  }, sync.msg || "Đang hoạt động."), sync.email && /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-2xl p-4 shadow-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, "Đang đăng nhập"), /*#__PURE__*/React.createElement("div", {
    className: "font-medium text-slate-700 break-all"
  }, sync.email)), /*#__PURE__*/React.createElement("button", {
    onClick: () => window.Sync && window.Sync.disconnect(),
    className: "w-full py-3 rounded-xl bg-slate-100 text-slate-600 font-medium hover:bg-slate-200 flex items-center justify-center gap-2"
  }, /*#__PURE__*/React.createElement(LogOut, {
    size: 16
  }), " Đăng xuất thiết bị này"), /*#__PURE__*/React.createElement("button", {
    onClick: donSach,
    className: "w-full py-3 rounded-xl bg-violet-50 text-violet-700 font-medium hover:bg-violet-100 text-sm"
  }, "Xóa bộ nhớ đệm và tải lại"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 text-center"
  }, "Dữ liệu nằm trên Firebase. Đăng xuất hay xóa bộ nhớ đệm đều không làm mất gì, đăng nhập lại là thấy đủ."));
}

/* ================================================================== */
/* Màn hình đăng nhập                                                  */
/* ================================================================== */

async function donSach() {
  try {
    if (navigator.serviceWorker) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r => r.unregister()));
    }
    if (window.caches) {
      const ks = await caches.keys();
      await Promise.all(ks.map(k => caches.delete(k)));
    }
  } catch (e) {/* bỏ qua */}
  location.reload();
}
function ManHinhCho({
  text
}) {
  const [lau, setLau] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLau(true), 6000);
    return () => clearTimeout(t);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen tc-app flex flex-col items-center justify-center gap-4 px-6 text-center",
    style: {
      fontFamily: "'Inter','Segoe UI',system-ui,sans-serif"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-slate-400 text-sm"
  }, text), lau && /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400"
  }, "Lâu hơn bình thường. Mạng chậm hoặc kết nối bị treo."), /*#__PURE__*/React.createElement("button", {
    onClick: () => location.reload(),
    className: "px-4 py-2 rounded-xl bg-violet-200 text-violet-800 text-sm font-medium hover:bg-violet-300"
  }, "Tải lại trang"), /*#__PURE__*/React.createElement("button", {
    onClick: donSach,
    className: "block w-full text-xs text-violet-500 hover:text-violet-700"
  }, "Xóa bộ nhớ đệm và tải lại"), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      if (window.Sync) window.Sync.disconnect().finally(() => location.reload());
      else location.reload();
    },
    className: "block w-full text-xs text-slate-400 hover:text-rose-500"
  }, "Vẫn treo? Quay về màn hình đăng nhập")));
}
function ManHinhDangNhap({
  sync,
  banMoi
}) {
  const [email, setEmail] = useState(() => {
    try {
      return localStorage.getItem("fb-email") || "";
    } catch (e) {
      return "";
    }
  });
  const [pass, setPass] = useState("");
  const [busy, setBusy] = useState(false);
  const [loi, setLoi] = useState("");
  const moBangFile = typeof location !== "undefined" && location.protocol === "file:";
  if (sync.state === "cho") {
    return /*#__PURE__*/React.createElement(ManHinhCho, {
      text: sync.msg || "Đang mở sổ nợ…"
    });
  }
  const dayDu = email.trim() && pass;
  const vao = async () => {
    if (!dayDu || busy) return;
    setLoi("");
    if (!window.Sync) {
      setLoi(moBangFile ? "Trình duyệt chặn thư viện đồng bộ khi mở file trực tiếp. Cần mở qua địa chỉ web." : "Chưa nạp xong thư viện. Chờ vài giây rồi thử lại.");
      return;
    }
    setBusy(true);
    try {
      try {
        localStorage.setItem("fb-email", email.trim());
      } catch (e) {}
      await window.Sync.connect(email, pass);
    } catch (e) {
      setLoi(String(e && (e.code || e.message) || "Không đăng nhập được"));
    }
    setBusy(false);
  };
  const enter = e => {
    if (e.key === "Enter") {
      e.preventDefault();
      vao();
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen tc-app flex items-center justify-center p-4",
    style: {
      fontFamily: "'Inter','Segoe UI',system-ui,sans-serif"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-full max-w-sm"
  }, banMoi && /*#__PURE__*/React.createElement("button", {
    onClick: () => location.reload(),
    className: "w-full mb-3 bg-violet-500 text-white text-sm py-2 rounded-xl"
  }, "Có bản mới. Bấm để tải lại."), /*#__PURE__*/React.createElement("div", {
    className: "text-center mb-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-3xl"
  }, "📒"), /*#__PURE__*/React.createElement("h1", {
    className: "text-xl font-semibold text-slate-800 mt-2"
  }, "Sổ theo dõi trả nợ"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-500 mt-1"
  }, "Đăng nhập để xem và đồng bộ dữ liệu")), /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-3xl p-5 shadow-sm space-y-3"
  }, moBangFile && /*#__PURE__*/React.createElement("div", {
    className: "bg-amber-50 border border-amber-300 text-amber-900 rounded-xl p-3 text-sm"
  }, "Bạn đang mở file trực tiếp từ máy nên đồng bộ bị chặn. Hãy mở qua địa chỉ web của app."), /*#__PURE__*/React.createElement(Truong, {
    nhan: "Email"
  }, /*#__PURE__*/React.createElement("input", {
    value: email,
    onChange: e => setEmail(e.target.value),
    onKeyDown: enter,
    type: "email",
    autoComplete: "username",
    className: inp
  })), /*#__PURE__*/React.createElement(Truong, {
    nhan: "Mật khẩu"
  }, /*#__PURE__*/React.createElement("input", {
    value: pass,
    onChange: e => setPass(e.target.value),
    onKeyDown: enter,
    type: "password",
    autoComplete: "current-password",
    className: inp
  })), (loi || sync.state === "loi") && /*#__PURE__*/React.createElement("div", {
    className: "bg-rose-50 border border-rose-200 text-rose-700 rounded-xl p-3 text-sm break-words"
  }, sync.state === "loi" && sync.msg ? sync.msg : loi), sync.state === "dang" && !loi && /*#__PURE__*/React.createElement("div", {
    className: "bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3 text-sm"
  }, sync.msg || "Đang xử lý…"), /*#__PURE__*/React.createElement("button", {
    onClick: vao,
    disabled: busy || !dayDu,
    className: "w-full py-3 rounded-xl bg-violet-400 text-white font-medium disabled:opacity-30 hover:bg-violet-500"
  }, busy ? "Đang đăng nhập…" : "Đăng nhập"), busy && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 text-center"
  }, "Chờ tối đa 15 giây. Nếu quá lâu app sẽ báo lý do cụ thể ngay tại đây."), !dayDu && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 text-center"
  }, "Điền đủ các ô thì nút mới bấm được.")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 text-center mt-4"
  }, "Đăng nhập một lần, lần sau mở lên là vào thẳng."), /*#__PURE__*/React.createElement("button", {
    onClick: donSach,
    className: "w-full mt-2 text-xs text-slate-400 hover:text-violet-600"
  }, "Vừa cập nhật bản mới mà app lỗi? Xóa bộ nhớ đệm và tải lại")));
}

/* ================================================================== */
/* Nút thêm nổi                                                        */
/* ================================================================== */

function NutThem({
  mo,
  setMo,
  chon
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, mo && /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-30 bg-slate-900/20",
    onClick: () => setMo(false)
  }), /*#__PURE__*/React.createElement("div", {
    className: "fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2"
  }, mo && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(NutNho, {
    nhan: "Thu nhập",
    mau: "bg-emerald-400",
    onClick: () => chon("thu"),
    icon: /*#__PURE__*/React.createElement(Wallet, {
      size: 16
    })
  }), /*#__PURE__*/React.createElement(NutNho, {
    nhan: "Khoản nợ",
    mau: "bg-violet-400",
    onClick: () => chon("no"),
    icon: /*#__PURE__*/React.createElement(CreditCard, {
      size: 16
    })
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setMo(!mo),
    className: `w-12 h-12 rounded-2xl bg-violet-500 text-white shadow-lg flex items-center justify-center transition ${mo ? "rotate-45" : ""}`,
    "aria-label": "Thêm khoản mới"
  }, /*#__PURE__*/React.createElement(Plus, {
    size: 22
  }))));
}
function NutNho({
  nhan,
  mau,
  onClick,
  icon
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    className: `${mau} text-white pl-2.5 pr-3.5 py-2 rounded-xl shadow-lg flex items-center gap-2 text-sm font-medium`
  }, icon, nhan);
}

/* ================================================================== */
/* Lịch                                                                */
/* ================================================================== */

const THU = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
function MonthPicker({
  value,
  allowed,
  onPick,
  onClose
}) {
  const [year, setYear] = useState(parseMk(value).y);
  const set = allowed ? new Set(allowed) : null;
  const minY = allowed ? parseMk(allowed[0]).y : 2020;
  const maxY = allowed ? parseMk(allowed[allowed.length - 1]).y : 2040;
  return /*#__PURE__*/React.createElement(Sheet, {
    onClose: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-4"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => year > minY && setYear(year - 1),
    disabled: year <= minY,
    className: "p-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-25",
    "aria-label": "Năm trước"
  }, /*#__PURE__*/React.createElement(ChevronLeft, {
    size: 18
  })), /*#__PURE__*/React.createElement("span", {
    className: "text-xl font-semibold text-slate-800"
  }, year), /*#__PURE__*/React.createElement("button", {
    onClick: () => year < maxY && setYear(year + 1),
    disabled: year >= maxY,
    className: "p-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-25",
    "aria-label": "Năm sau"
  }, /*#__PURE__*/React.createElement(ChevronRight, {
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-2"
  }, Array.from({
    length: 12
  }, (_, i) => i + 1).map(m => {
    const k = mk(year, m);
    const on = k === value;
    const off = set ? !set.has(k) : false;
    return /*#__PURE__*/React.createElement("button", {
      key: m,
      onClick: () => !off && onPick(k),
      disabled: off,
      className: `py-3 rounded-2xl text-sm font-medium transition ${on ? "bg-violet-400 text-white shadow" : off ? "bg-slate-50 text-slate-300" : "bg-violet-50 text-violet-700 hover:bg-violet-100"}`
    }, "Th ", String(m).padStart(2, "0"));
  })));
}
function DayGrid({
  value,
  onPick,
  tone = "violet",
  month
}) {
  const tones = {
    violet: {
      on: "bg-violet-400 text-white",
      off: "bg-violet-50 text-violet-600 hover:bg-violet-100"
    },
    emerald: {
      on: "bg-emerald-400 text-white",
      off: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
    },
    amber: {
      on: "bg-amber-400 text-white",
      off: "bg-amber-50 text-amber-700 hover:bg-amber-100"
    }
  }[tone];
  const {
    y,
    m
  } = parseMk(month || mk(2026, 1));
  const soNgay = new Date(y, m, 0).getDate();
  const thuDau = (new Date(y, m - 1, 1).getDay() + 6) % 7;
  const o = [];
  for (let i = 0; i < thuDau; i++) o.push(null);
  for (let d = 1; d <= 31; d++) o.push(d);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-7 gap-1 mb-1"
  }, THU.map(t => /*#__PURE__*/React.createElement("div", {
    key: t,
    className: `text-center text-[11px] font-medium ${t === "CN" ? "text-rose-400" : "text-slate-400"}`
  }, t))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-7 gap-1"
  }, o.map((d, i) => d === null ? /*#__PURE__*/React.createElement("div", {
    key: "x" + i
  }) : /*#__PURE__*/React.createElement("button", {
    key: d,
    type: "button",
    onClick: () => onPick(d),
    className: `aspect-square rounded-lg text-xs font-medium transition ${+value === d ? `${tones.on} shadow` : tones.off} ${d > soNgay ? "opacity-60" : ""}`
  }, d))), +value > 28 && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1.5 mt-2"
  }, "Tháng nào không có ngày ", value, " thì tính vào ngày cuối tháng đó."));
}

/* ================================================================== */
/* Form thêm và sửa                                                    */
/* ================================================================== */

function FormModal({
  modal,
  month,
  nguon = [],
  onClose,
  onSave
}) {
  const e = modal.edit;
  const loai = modal.loai;
  const laNo = loai === "no",
    laThu = !laNo;
  const [f, setF] = useState(() => {
    if (laNo) return {
      name: e?.name || "",
      source: e?.source || "",
      amount: e?.amount ?? "",
      periods: e?.periods ?? "",
      day: e?.day ?? "",
      start: e?.start || month
    };
    return {
      name: e?.name || "",
      amount: e?.amount ?? "",
      day: e?.day ?? "",
      month: e?.month || month,
      repeat: e ? !!e.repeat : true
    };
  });
  const [ov, setOv] = useState(e?.ov || {});
  const set = (k, v) => setF(p => ({
    ...p,
    [k]: v
  }));
  const ovKeys = Object.keys(ov).sort();
  const monthValue = laNo ? f.start : f.month;
  const ok = laNo ? f.name && +f.amount > 0 && +f.periods > 0 && +f.day >= 1 : f.name && +f.amount > 0 && +f.day >= 1;
  // Giữ nguyên các trường khác của khoản cũ (vd. số riêng từng tháng) khi sửa
  const cu = e ? {
    ...e
  } : {};
  const luu = () => {
    if (!ok) return;
    if (laNo) onSave({
      ...cu,
      id: e?.id || `u${Date.now()}`,
      name: f.name.trim(),
      source: f.source.trim() || "Khác",
      amount: +f.amount,
      periods: +f.periods,
      day: +f.day,
      start: f.start,
      ov
    });else onSave({
      ...cu,
      id: e?.id || `i${Date.now()}`,
      name: f.name.trim(),
      amount: +f.amount,
      day: +f.day,
      month: f.month,
      repeat: f.repeat,
      ov
    });
  };
  const tieuDe = laNo ? e ? "Sửa khoản nợ" : "Thêm khoản nợ" : e ? "Sửa khoản thu" : "Thêm thu nhập";
  return /*#__PURE__*/React.createElement(Sheet, {
    onClose: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-3"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-base font-semibold text-slate-800"
  }, tieuDe), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    className: "p-1 text-slate-300 hover:text-slate-700",
    "aria-label": "Đóng"
  }, /*#__PURE__*/React.createElement(X, {
    size: 20
  }))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5"
  }, /*#__PURE__*/React.createElement(Truong, {
    nhan: laNo ? "Số tiền mỗi kỳ" : "Số tiền"
  }, /*#__PURE__*/React.createElement(NumInput, {
    value: f.amount,
    onChange: v => set("amount", v),
    autoFocus: !e,
    className: "w-full border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-violet-300 bg-white text-slate-800 text-right text-2xl font-bold tabular-nums"
  })), /*#__PURE__*/React.createElement("div", {
    className: laNo ? "grid grid-cols-2 gap-3" : ""
  }, /*#__PURE__*/React.createElement(Truong, {
    nhan: laNo ? "Tên khoản nợ" : "Tên khoản thu"
  }, /*#__PURE__*/React.createElement("input", {
    value: f.name,
    onChange: ev => set("name", ev.target.value),
    placeholder: laNo ? "VD: Trả góp xe" : "VD: Lương tháng",
    className: inp
  })), laNo && /*#__PURE__*/React.createElement(Truong, {
    nhan: "Tổng số kỳ"
  }, /*#__PURE__*/React.createElement("input", {
    type: "number",
    inputMode: "numeric",
    value: f.periods,
    onChange: ev => set("periods", ev.target.value),
    placeholder: "12",
    className: inp
  }))), laNo && /*#__PURE__*/React.createElement(Truong, {
    nhan: "Nguồn hoặc app"
  }, /*#__PURE__*/React.createElement("input", {
    value: f.source,
    onChange: ev => set("source", ev.target.value),
    placeholder: "VD: MoMo, Sacombank",
    list: "ds-nguon",
    className: inp
  }), /*#__PURE__*/React.createElement("datalist", {
    id: "ds-nguon"
  }, nguon.map(n => /*#__PURE__*/React.createElement("option", {
    key: n.id,
    value: n.ten
  })))), ovKeys.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "bg-amber-50 border border-amber-200 rounded-xl p-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-amber-800 mb-2"
  }, ovKeys.length, " kỳ có số tiền riêng, không đổi theo ô số tiền ở trên."), /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, ovKeys.map(k => /*#__PURE__*/React.createElement("div", {
    key: k,
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-500 w-14 shrink-0"
  }, shortMonth(k)), /*#__PURE__*/React.createElement(NumInput, {
    value: ov[k],
    onChange: v => setOv(o => ({
      ...o,
      [k]: v === "" ? 0 : v
    })),
    className: "flex-1 text-right tabular-nums text-sm bg-white border border-amber-200 rounded-lg px-2 py-1 outline-none focus:border-amber-400"
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setOv(o => {
      const n = {
        ...o
      };
      delete n[k];
      return n;
    }),
    className: "p-1 text-amber-500 hover:text-rose-500",
    "aria-label": "Bỏ số riêng"
  }, /*#__PURE__*/React.createElement(X, {
    size: 14
  }))))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setOv({}),
    className: "mt-2 text-xs text-amber-700 underline hover:text-rose-600"
  }, "Dùng một mức chung cho tất cả các kỳ")), /*#__PURE__*/React.createElement(ChonNgay, {
    nhan: laNo ? "Kỳ đầu đến hạn" : "Nhận tiền ngày",
    value: f.day,
    onPick: d => set("day", d),
    doiThang: k => set(laNo ? "start" : "month", k),
    tone: laNo ? "violet" : "emerald",
    month: monthValue,
    lapLai: laNo || f.repeat
  }), laThu && /*#__PURE__*/React.createElement("label", {
    className: "flex items-center gap-2 text-sm text-slate-600 pt-1"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: f.repeat,
    onChange: ev => set("repeat", ev.target.checked),
    className: "w-4 h-4 accent-emerald-400"
  }), "Lặp lại hàng tháng")), /*#__PURE__*/React.createElement("button", {
    onClick: luu,
    disabled: !ok,
    className: "mt-4 w-full py-2.5 rounded-xl bg-violet-300 text-violet-900 font-medium disabled:opacity-30 hover:bg-violet-400"
  }, e ? "Lưu thay đổi" : "Thêm"));
}

/* ================================================================== */
/* Mảnh nhỏ dùng chung                                                 */
/* ================================================================== */

const inp = "w-full border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-violet-300 bg-white text-slate-700";
function ChonNgay({
  nhan,
  value,
  onPick,
  tone,
  month,
  doiThang,
  lapLai
}) {
  const [mo, setMo] = useState(!value);
  const mau = {
    violet: "bg-violet-100 text-violet-700",
    emerald: "bg-emerald-100 text-emerald-700",
    amber: "bg-amber-100 text-amber-700"
  }[tone];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setMo(!mo),
    className: "w-full flex items-center justify-between border border-slate-200 rounded-xl px-3 py-2 hover:border-violet-300"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-400"
  }, nhan), /*#__PURE__*/React.createElement("span", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: `${mau} px-2 py-0.5 rounded-lg text-sm font-semibold`
  }, value ? `${String(value).padStart(2, "0")}/${shortMonth(month)}` : "chọn", value && lapLai ? " · hàng tháng" : ""), mo ? /*#__PURE__*/React.createElement(ChevronUp, {
    size: 15,
    className: "text-slate-400"
  }) : /*#__PURE__*/React.createElement(ChevronDown, {
    size: 15,
    className: "text-slate-400"
  }))), mo && /*#__PURE__*/React.createElement("div", {
    className: "mt-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => doiThang(addM(month, -1)),
    className: "p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200",
    "aria-label": "Tháng trước"
  }, /*#__PURE__*/React.createElement(ChevronLeft, {
    size: 16
  })), /*#__PURE__*/React.createElement("span", {
    className: "text-sm font-medium text-slate-600"
  }, monthLabel(month)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => doiThang(addM(month, 1)),
    className: "p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200",
    "aria-label": "Tháng sau"
  }, /*#__PURE__*/React.createElement(ChevronRight, {
    size: 16
  }))), /*#__PURE__*/React.createElement(DayGrid, {
    value: value,
    onPick: d => {
      onPick(d);
      setMo(false);
    },
    tone: tone,
    month: month
  })));
}
function Truong({
  nhan,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "block"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-400 mb-1 block"
  }, nhan), children);
}
function NumInput({
  value,
  onChange,
  className,
  placeholder = "0",
  autoFocus
}) {
  return /*#__PURE__*/React.createElement("input", {
    type: "text",
    inputMode: "numeric",
    autoFocus: autoFocus,
    value: value === "" || value === undefined ? "" : fmt(value),
    onChange: e => {
      const d = digits(e.target.value);
      onChange(d === "" ? "" : +d);
    },
    placeholder: placeholder,
    className: className
  });
}
function ChiSo({
  nhan,
  gt,
  tot
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "tc-card rounded-2xl p-2.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-slate-400 text-xs"
  }, nhan), /*#__PURE__*/React.createElement("div", {
    className: `font-bold tabular-nums mt-0.5 text-sm ${tot ? "text-emerald-500" : "text-rose-500"}`
  }, fmt(gt)));
}
function ONho({
  nhan,
  gt,
  chu,
  nen
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "tc-card rounded-2xl p-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-500"
  }, nhan), /*#__PURE__*/React.createElement("div", {
    className: `font-semibold tabular-nums mt-1 ${nen === "bg-rose-50" ? "text-rose-600" : nen === "bg-amber-50" ? "text-amber-700" : "text-slate-800"}`
  }, chu ?? `${fmt(gt)}đ`));
}
function Muc({
  tieuDe,
  mo,
  bat,
  them,
  children
}) {
  return /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-2 px-1"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: bat,
    className: "flex items-center gap-1 font-semibold text-slate-700"
  }, tieuDe, mo ? /*#__PURE__*/React.createElement(ChevronUp, {
    size: 16
  }) : /*#__PURE__*/React.createElement(ChevronDown, {
    size: 16
  })), them && /*#__PURE__*/React.createElement("button", {
    onClick: them,
    className: "flex items-center gap-1 text-sm bg-violet-200 text-violet-800 px-3 py-1.5 rounded-xl hover:bg-violet-300"
  }, /*#__PURE__*/React.createElement(Plus, {
    size: 14
  }), " Thêm")), mo && children);
}
function Dong({
  nhan,
  mau,
  ten,
  phu,
  tien,
  tienMau,
  done,
  sua,
  xoa
}) {
  const mauNhan = {
    emerald: "text-emerald-600",
    violet: "text-slate-500"
  }[mau];
  return /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3 px-3 py-2.5 border-b border-slate-50 last:border-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: `w-9 shrink-0 text-center text-xs font-semibold tabular-nums ${mauNhan}`
  }, nhan), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: `font-medium truncate ${done ? "text-slate-300 line-through" : "text-slate-700"}`
  }, ten), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, phu)), /*#__PURE__*/React.createElement("span", {
    className: `tabular-nums text-sm font-semibold shrink-0 ${tienMau}`
  }, tien), /*#__PURE__*/React.createElement("button", {
    onClick: sua,
    className: "p-1.5 text-slate-300 hover:text-violet-500",
    "aria-label": "Sửa"
  }, /*#__PURE__*/React.createElement(Pencil, {
    size: 15
  })), /*#__PURE__*/React.createElement("button", {
    onClick: xoa,
    className: "p-1.5 text-slate-300 hover:text-rose-500",
    "aria-label": "Xóa"
  }, /*#__PURE__*/React.createElement(Trash2, {
    size: 15
  })));
}
function Sheet({
  children,
  onClose
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/30 backdrop-blur-sm sm:p-4",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-4 sm:p-5 max-h-[85vh] overflow-y-auto",
    onClick: e => e.stopPropagation()
  }, children));
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
