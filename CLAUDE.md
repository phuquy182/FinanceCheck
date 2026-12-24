# FinanceCheck — hướng dẫn cho Claude

Web app cá nhân theo dõi nợ, thu nhập và dòng tiền theo tháng, kèm dự báo và gợi ý xoay vòng. Giao tiếp với người dùng bằng **tiếng Việt**, ngắn gọn và thực dụng.

## Cấu trúc

Trang tĩnh, Cloudflare Workers tự deploy mỗi khi push lên `main` (https://financecheck1.phuquy182-anh.workers.dev/). Không có bước build.

- `index.html` — khung trang + lớp đồng bộ Firebase (script `type="module"`, đối tượng `window.Sync`). Cấu hình Firebase nhúng sẵn trong file; đây **không phải** bí mật, Firebase thiết kế để nó công khai.
- `app.js` — toàn bộ giao diện React 18, **đã biên dịch** sang `React.createElement`. Không có file JSX gốc, nên sửa trực tiếp file này. React tải từ unpkg dạng UMD, không dùng `import`.
- `app.css` — Tailwind v3 dựng sẵn. Thêm class Tailwind mới thì **bắt buộc dựng lại**, nếu không class đó không có tác dụng:
  ```
  npx tailwindcss@3.4.17 -c tw.config.js -i tw.in.css -o app.css --minify
  ```
  với `content: ["./app.js"]` và file vào gồm ba dòng `@tailwind base/components/utilities`.
- `theme.css` — giao diện phẳng (không gradient), nền trung tính `#F4F5F7`, màu nhấn chàm. Nạp **sau** `app.css` nên ghi đè các class `violet-*` (thành indigo) và `rose-*` (thành đỏ) cùng tên; class riêng của giao diện tên `tc-*` (`tc-app`, `tc-header`, `tc-gon` khi cuộn, `tc-seg`, `tc-card`, `tc-list` cho lịch tháng, `tc-row-xoay`...). Cần class mới mà `app.css` không có thì viết vào đây thay vì dựng lại Tailwind. Đổi file này thì tăng `theme.css?v=N`.
- `sw.js` — service worker, **ưu tiên mạng** cho file của trang. Đừng đổi sang ưu tiên bộ nhớ đệm: từng gây lỗi `index.html` mới chạy với `app.js` cũ sau mỗi lần deploy, biểu hiện giống hệt lỗi đăng nhập.
- `_headers` — `no-cache` cho các file chính.

## Mỗi lần sửa app.js hoặc app.css

Tăng số phiên bản trong `index.html`: `app.js?v=N` và `app.css?v=N`. Quên bước này thì trình duyệt giữ bản cũ.

## Dữ liệu

Firestore: collection `soNo`, document id = uid, trường `data` là chuỗi JSON, kèm `updatedAt`. Bộ nhớ tạm trên máy: `localStorage["so-no:<uid>"]`.

Cấu trúc hiện tại (`DATA_VERSION = 7`):
`debts, incomes, chi, hanMuc, nguon, paid, dungHanMuc, boUocTinh, thuTu, duDau, congDon, soDuThat, updatedAt`

Từ v7 app **không còn dùng** `chi`, `dungHanMuc`, `boUocTinh`, `thuTu`, `congDon` (đã bỏ ghi chi tiêu chi tiết, kéo thả, nút cộng dồn), nhưng vẫn giữ nguyên các trường này khi lưu.
- `paid["thang|id"]`: `"YYYY-MM-DD"` = ngày trả thật; `true` = dấu cũ, coi như trả đúng hạn.
- `hanMuc[thang]` giờ là **chi sinh hoạt dự kiến** của tháng; tháng không đặt dùng số của tháng gần nhất trước đó (`chiSinhHoat`), trừ đều mỗi ngày.
- `nguon[i].xoay = {han, phi, ky, toiThieu}`: **tổng** hạn mức, phí % mỗi kỳ, số ngày một kỳ, mức vay tối thiểu. `han = 0` thì không dùng. App tự trừ khỏi hạn mức các khoản nợ chưa trả có tên hoặc nguồn chứa tên nguồn (`thuocNguon`), trả kỳ nào trống lại kỳ đó. `toiThieu > 0` là khoản vay (vay tròn, trả cả gốc và phí khi hết kỳ, mỗi lúc một khoản); `0` là thẻ, ví (dùng bao nhiêu cũng được, trả cuối kỳ). `xoay.chiSH = true` (chỉ thẻ, ví): từ hôm nay chi sinh hoạt trả bằng nguồn này **không phí**, giữ hạn mức, và trả lại vào `ngayHoaDon` (mặc định 15) tháng sau (việc `loai: "tsh"`). Chỉ nguồn đầu tiên có bật được dùng. `xoay.doiGop = true`, `xoay.phiGop` (% mỗi tháng, mặc định 3): cho đổi hóa đơn sang trả góp 3, 6, 9, 12 kỳ như MoMo. **Quy ước: khoản nợ 1 kỳ của nguồn là phần đổi được, khoản nhiều kỳ là tiền góp.** Mỗi kỳ = số đổi / số kỳ + phí x số đổi, **kỳ 1 trả ngay trong hóa đơn đó**, các kỳ sau vào `ngayHoaDon`; kỳ chưa trả giữ hạn mức. Mô phỏng nhận `chonGop` và trả `diem` (các ngày có phần đổi được >= 100 000đ: hóa đơn 1 kỳ cộng chi sinh hoạt vừa trả, cộng **phần rút gợi ý từ trước tháng đó còn nợ** `sTruoc` vào ngày hóa đơn; đổi thì phần rút chuyển từ `S` sang nợ góp, việc `doi` có `v.rut`). Nguồn có `doiGop` **không** tính phí giữ nợ theo `ky` ngày: phí rút lại chỉ tính vào ngày hóa đơn cho phần rút cũ không đổi trả góp (giống MoMo: trả hóa đơn rồi rút lại). Memo `xoay` xét điểm đổi chưa xét sớm nhất của kết quả hiện tại (đổi rồi có thể sinh điểm mới); memo `xoay` xét lần lượt từng điểm, thử 3/6/9/12 kỳ, giữ cách tốt nhất (`totHon`: ít hụt hơn, rồi ít phí hơn). Việc `doi` có nút Đã làm mở `GhiDoiGop` (`ghiDoiGop`: giảm hoặc xóa hóa đơn 1 kỳ cùng ngày, thêm khoản góp N kỳ); việc `gop` (kỳ góp gợi ý) chỉ hiện trong lịch. Chạm khoản 1 kỳ: nút "Đổi trả góp"; chạm khoản nhiều kỳ của nguồn: ô ghi phần đổi được (`ghiHoaDon` tạo khoản 1 kỳ).

`nguon[i].the = {duNo, tuThang, ngay, lai, toiThieu, traThem}` (tùy chọn): thẻ tín dụng còn dư nợ quay vòng. `lichThe` tạo một khoản nợ ảo `id = "the-<id nguồn>"`, `the: true` cho mỗi thẻ: từ `tuThang`, mỗi tháng lãi = dư nợ x `lai`%, trả = max(`toiThieu`% x (dư nợ + lãi) + `traThem`, 50 000), số từng tháng nằm trong `ov`. Khoản ảo nằm trong `tatCaNo` (lịch, `byMonth`, dự báo, xoay) nhưng **không** nằm trong `debts` nên không lưu; tick đã trả dùng `paid["thang|the-<id>"]` như khoản thường; bảng chi tiết không cho sửa, xóa. `duNo` là dư nợ sau kỳ trả gần nhất, không gồm phần trả góp đã ghi thành khoản riêng.

Đổi cấu trúc thì **tăng `DATA_VERSION` và bổ sung hàm `nangCap`** để bản cũ tự nâng cấp. Không bao giờ làm mất trường cũ.

## Bốn quy tắc không được phá

Đây là các lỗi đã từng làm mất dữ liệu thật của người dùng:

1. **Không đóng dấu `updatedAt` khi chỉ mở app.** Chỉ lưu khi nội dung thật sự đổi (so qua `noiDungRef`). Vi phạm thì dữ liệu cũ trên máy này đè bản mới từ máy khác.
2. **Không ghi hay đẩy dữ liệu giả lên đám mây khi tài khoản chưa có gì.** Tài khoản trống chỉ hiện sổ trống (`khoTrong`), không đóng dấu, không lưu.
3. **Không đẩy gì lên đám mây trước khi nhận snapshot đầu tiên** (`daCoSnapshot`).
4. **Không để người dùng kẹt ở màn hình chờ** không có lối thoát. Mọi lỗi phải hiện ra bằng lời rõ ràng, kèm mã lỗi gốc.

## Quy ước tính toán

- **Dự báo** (`duBao`): đi từng ngày từ số dư thật mới nhất (`soDuThat` gần nhất, tháng <= hiện tại). Chưa có số dư thật nào thì tính từ 0 đầu tháng hiện tại. **`sauXoay`** = `duBao` cộng các việc xoay gợi ý, ra đầu, cuối, đáy từng tháng; đây là **số chính ở cả hai tab** (Cuối tháng, khung đáy, số nhỏ trong lịch, Tiền thấp nhất, Hết âm từ, danh sách tháng). Số chưa xoay chỉ ghi kèm để tham khảo.
- **Tab Tháng này**: tháng từ mốc số dư thật trở đi bắt đầu từ `sauXoay.thang[k].dau` (nối tiếp), nên số nhỏ dưới mỗi dòng hiện cho mọi tháng đó. Tháng cũ hơn mốc chỉ tính trong tháng, từ `duDau[thang]` hoặc 0. "Dư trong tháng" luôn chỉ tính trong tháng. Cùng ngày: dòng xoay có tiền vào đứng đầu, dòng trả hoặc phí xoay đứng cuối.
- Khoản nợ đã qua hạn mà chưa tick hiện nhãn "quá hạn, đã trả chưa?". `NAY` tự cập nhật khi mở lại app.
- **Đã làm** (dòng xoay rút, vay): mở `GhiDaLam`, tạo khoản nợ 1 kỳ `source = tên nguồn` (tự giữ hạn mức của nguồn): vay thì trả gốc + phí sau một kỳ; thẻ, ví thì trả vào `ngayHoaDon` tháng sau nếu nguồn có, không thì sau một kỳ. Ngày làm = ngày gợi ý nếu đã qua, không thì hôm nay. Có ô nhập lại số dư thật (`datSoDuThat` luôn ghi cho tháng hiện tại).
- Khoản nợ tick với ngày trả: ngày trả trong tháng đến hạn thì dời về đúng ngày đó; trả ở tháng trước thì hiện dòng "trả trước" ở tháng trả và tháng đến hạn không trừ nữa. Dấu cũ `true` của tháng hiện tại mà hạn sau hôm nay thì đặt vào hôm nay.
- Memo `xoay` đọc `duBao`, `byMonth`, `nguon` qua `useDeferredValue` (`hoan`) để gõ số không giật; `sauXoay` dùng `xoay.duBao` cho khớp. "Cần thêm X/tháng" tính ở memo riêng `xoayDu`, chỉ khi đang mở Tổng quan. Kết quả cuối qua `gopCungNgay`: việc trả chi sinh hoạt (`tsh`) và kỳ góp gợi ý (`gop`) cùng ngày, cùng nguồn với việc đổi trả góp được gộp vào dòng `doi` (`v.tsh`, `v.gopCu`; tiền của dòng = số đổi - kỳ 1 - tsh - gopCu). Nhìn trước 14/30 ngày tính cả các kỳ góp đã chọn; **đã thử** tính cả chi sinh hoạt trả bằng thẻ, ví thì hụt nhiều hơn nên không dùng.
- Gợi ý xoay (`moPhongXoay`): dùng nguồn rẻ trước (phí quy theo ngày). Mỗi lần rút đủ cho 14 ngày tới, mỗi lần trả vẫn giữ đủ tiền cho 30 ngày tới, để không rút lẻ từng ngày hay trả rồi rút lại. Thẻ, ví thu phí trọn kỳ khi rút và mỗi khi qua thêm một kỳ, trả cuối kỳ, nguồn đắt trước. Kết quả gồm danh sách việc `viec` (rút, vay, trả, phí theo ngày), hiện ở Gợi ý xoay và chèn vào lịch tháng (dòng `loai: "xoay"`, có tính vào số dư chạy). "Cần thêm X/tháng" tìm nhị phân, làm tròn lên 100 000.
- `duDau[thang]` là số dư đầu tháng, nhập tay hoặc suy ra từ số dư thật. Số dư thật nhập ở tháng hiện tại: `duDau = số thật - các khoản đã xảy ra` (thu và chi có ngày <= hôm nay, nợ đã tick đã trả; hóa đơn thẻ dự kiến không tính), **cộng ngược** các khoản của tháng sau mang dấu cũ `true` (dấu có ngày thì đã nằm trong lịch tháng trả nên không cần; tiền đã ra khỏi tài khoản, nhưng tháng sau vẫn trừ lại khoản đó, nên nếu không cộng ngược sẽ trừ hai lần). Kết quả được **đóng băng** vào `duDau`, `soDuThat[thang] = {so, ngay}` chỉ để hiển thị. Nhập tay `duDau` thì xóa `soDuThat` của tháng đó.
- `ov[thang]` trên khoản nợ hoặc khoản thu = số tiền riêng cho đúng tháng đó.
- Ngày 29–31 rơi vào tháng ngắn hơn thì dồn về ngày cuối tháng (`ngayThuc`).
- Số nhỏ dưới mỗi dòng (số dư sau khoản đó) **chỉ hiện ở tháng đã nhập số dư thật hoặc tháng có dự báo nối tiếp** (từ mốc trở đi), và trừ lại `truoc` để ra đúng tiền còn trong tay. Tháng cũ không có số dư thật thì ẩn số nhỏ và nhãn "đáy", để không hiện số âm vô nghĩa.
- Ô "Nguồn hoặc app" của khoản nợ có gợi ý tên nguồn (`datalist`). Nguồn hạn mức 0 chỉ hiện tên và nút "Dùng để xoay".
- Số tiền hiển thị nhóm 3 chữ số ngăn bằng dấu cách: `3 101 000`.

## Trước khi push

Kiểm thử thật, đừng đoán. Máy hiện không có Node: dựng một trang thử (python http.server) với bản sao `app.js`, `app.css` và `window.Sync` giả ghi lại các lần lưu, rồi mở trong trình duyệt; class Tailwind mới phải kiểm có sẵn trong `app.css`. Có Node thì chạy bằng jsdom, giả lập `window.Sync` rồi nạp dữ liệu qua `window.nhanDuLieu(...)`:

```js
new Function("React","ReactDOM","window","document","localStorage","console",
  "setInterval","clearInterval","setTimeout","clearTimeout","location","Date","navigator",
  fs.readFileSync("app.js","utf8"))(React, ReactDOM, w, w.document, fakeLocalStorage, console,
  w.setInterval.bind(w), w.clearInterval.bind(w), w.setTimeout.bind(w), w.clearTimeout.bind(w),
  w.location, Date, w.navigator);
```

Sau mỗi thay đổi đụng tới tính toán, kiểm lại bằng số cụ thể: dòng tiền, số dư chạy, lũy kế, và tháng kế tiếp có bị ảnh hưởng không.
