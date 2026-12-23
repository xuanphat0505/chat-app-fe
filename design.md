# Design Spec — Client Web (tham chiếu giao diện Doot)

Nguồn tham chiếu: https://doot-dark.react.themesbrand.com/dashboard (template "Doot – React Js Bootstrap 5 Responsive Chat App", tác giả Themesbrand).

## Phạm vi và độ tin cậy

- Các giá trị token (màu, kích thước, bán kính, light/dark) được trích **trực tiếp từ file CSS đã build** của trang demo (`/static/css/main.*.css`).
- Bố cục và component ở mục 3, 4, 7 được mô tả từ **ảnh chụp thực tế** trang demo (Playwright, desktop 1440x900 và mobile 390x844, dark và light), đăng nhập bằng tài khoản demo có sẵn trên trang. Số đo pixel trong mục 3, 4 là ước lượng từ ảnh, nên coi là xấp xỉ.
- Demo mặc định là **dark theme**; nút mặt trời/mặt trăng ở cuối side menu chuyển sang light.
- Template là sản phẩm thương mại. Chỉ dùng làm tham chiếu phong cách: **không sao chép** ảnh nền pattern, logo, ảnh avatar, font Cerebri Sans hay mã nguồn gốc. Thay bằng tài nguyên tự do (xem mục Icon, Font).

## 1. Công nghệ áp dụng cho bản dựng lại

- Tailwind CSS 4 (cấu hình trong `src/index.css`, không có `tailwind.config`) + **Ant Design 6** (`antd`) + Lucide icons (`lucide-react`). Tailwind điều khiển bố cục và phần chat riêng, antd cung cấp các component chuẩn (Button, Input, Checkbox, Divider, Tooltip, Avatar, và sau này Modal, Dropdown, Form, Upload, Collapse...). Theme antd cấu hình ở `src/theme/antdTheme.ts`, khớp các token ở mục 2. Mỗi giá trị màu phải giữ đồng bộ ở hai nơi: `src/index.css` và `antdTheme.ts`.
- Toàn bộ giá trị dưới đây khai báo thành **CSS variables** (mục 2) và ánh xạ vào `@theme` của Tailwind, không hardcode mã màu trong component.
- Chế độ **light và dark** dùng cùng bộ token, chuyển bằng class `dark` hoặc thuộc tính `data-theme` trên thẻ `html`.

## 2. Design tokens

### Màu thương hiệu và ngữ nghĩa (dùng chung light/dark)

| Token | Giá trị | Dùng cho |
|---|---|---|
| primary | `#4eac6d` | Nút chính, link, tin nhắn đang chọn, nhấn mạnh |
| primary-hover | `#42925d` | Hover nút chính |
| primary-active | `#3e8a57` | Active nút chính |
| secondary | `#797c8c` | Chữ phụ, icon phụ |
| success | `#06d6a0` | Trạng thái online, thành công |
| info | `#50a5f1` | Thông tin |
| warning | `#ffd166` | Trạng thái away, cảnh báo |
| danger | `#ef476f` | Lỗi, xóa, huy hiệu chưa đọc |
| pink / indigo / purple | `#e83e8c` / `#560bad` / `#6153cc` | Màu avatar chữ cái, nhãn phụ |

### Light theme

| Token | Giá trị |
|---|---|
| body-bg | `#f2f2f2` |
| surface (card, panel, input, modal) | `#ffffff` |
| sidebar-sub-bg (panel danh sách chat) | `#ffffff` |
| body-text | `#495057` |
| heading-text | `#495057` |
| emphasis | `#000000` |
| border | `#eaeaf1` |
| gray-100 / 200 / 300 / 400 / 500 | `#f8f9fa` / `#f9f9f9` / `#f6f6f9` / `#e6ebf5` / `#adb5bd` |
| primary-subtle bg | `#dceee2` |
| success / info / warning / danger subtle bg | `#cdf7ec` / `#dcedfc` / `#fff6e0` / `#fcdae2` |
| chat bubble nhận | nền `#ffffff`, chữ `#495057` |
| chat bubble gửi | nền primary 23% opacity (`rgba(78,172,109,.23)`), chữ `#495057` |
| header-bg | `#ffffff` |
| shadow | `0 2px 4px rgba(15,34,58,.12)` |

### Dark theme

| Token | Giá trị |
|---|---|
| body-bg | `#2e2e2e` |
| secondary-bg (surface) | `#333333` |
| tertiary-bg | `#383838` |
| sidebar-sub-bg (panel danh sách chat) | `#262626` |
| modal-bg | `#262626` |
| input-bg | `#333333` |
| body-text | `#adb5bd` |
| emphasis | `#ffffff` |
| border | `#333333` |
| link | `#4eac6d`, hover `#69b883` |
| primary-subtle bg | `#1f452c` |
| chat bubble nhận | nền `#383838`, chữ `rgba(255,255,255,.8)` |
| chat bubble gửi | nền primary 23% opacity |
| input/topbar overlay | nền `rgba(255,255,255,.05)` + blur |

### Sidebar icon (cả hai theme)

| Token | Giá trị |
|---|---|
| sidebar-bg | `#2e2e2e` (luôn tối, kể cả light theme) |
| menu-item-color | `#878a92` |
| menu-item-active-color | `#4eac6d` |
| menu-item-active | chỉ đổi màu icon sang primary và hiện thanh dọc primary `2px` sát mép phải side menu (không đổi nền) |

### Bán kính, bóng, kích thước

| Token | Giá trị |
|---|---|
| radius mặc định | `4px` (`0.25rem`) |
| radius sm / lg / xl / xxl | `3.2px` / `6.4px` / `16px` / `32px` |
| radius bubble tin nhắn | `3px` |
| radius user-status-box | `8px` |
| radius pill / avatar | `50rem` / `50%` |
| border | `1px solid var(--border)` |
| shadow card/bubble | `0 2px 4px rgba(15,34,58,.12)` |
| shadow nhẹ / lớn | `0 2px 4px rgba(0,0,0,.075)` / `0 16px 48px rgba(0,0,0,.175)` |
| avatar-xs / sm | `28.8px` / `38.4px` |
| status dot | `10px`, viền `2px` màu surface |

### Typography

- Cỡ chữ gốc: `15px` (`0.9375rem`), line-height `1.5`, weight `400`.
- Chữ trong input: `14px`. Chữ trong danh sách chat: `14px`. Tên chưa đọc: weight `600`.
- Font: CSS của demo đặt `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif`. Trang còn nạp Poppins (300/400/500/600) và khai báo Cerebri Sans (font thương mại). **Bản dựng lại dùng Poppins hoặc Be Vietnam Pro**, vì Cerebri Sans cần giấy phép và Be Vietnam Pro hiển thị tiếng Việt tốt. Quyết định cuối cần xác nhận khi so với demo.

### Breakpoint (Bootstrap 5)

`xs 0`, `sm 576`, `md 768`, `lg 992`, `xl 1200`, `xxl 1400` (px).

## 3. Bố cục tổng thể

Ba vùng cạnh nhau, chiều cao `100vh`:

```
| side-menu 75px | chat-leftsidebar 300px | user-chat (flex-1) |
```

- **Side menu (75px):** nền tối `#2e2e2e` ở cả light và dark. Từ trên xuống: logo (icon bong bóng chat màu primary), sau đó 6 tab icon, cách đều khoảng 70px: Profile, Chats, Contacts, Calls, Bookmark, Settings. Cuối cùng: nút đổi theme và avatar người dùng (mở dropdown: chỉnh sửa, đổi mật khẩu, đăng xuất). Icon mặc định xám `#878a92`, tab active primary kèm thanh dọc. Hover hiện tooltip nền trắng chữ đen bên phải icon.
- **Chat left sidebar (300px):** nền `sidebar-sub-bg`, padding ngang 24px. Nội dung đổi theo tab:
  - **Chats:** tiêu đề "Chats" cỡ ~20px đậm + nút "+" vuông 32px (nền primary subtle, icon primary). Ô tìm kiếm nền input, không viền, icon kính lúp bên phải. Nhóm theo tiêu đề nhỏ viết hoa (~11px, màu xám): Favourites, Direct Messages, Channels, mỗi nhóm có nút "+". Mỗi dòng cao ~39px: avatar tròn 28.8px kèm chấm trạng thái, tên 14px, badge số chưa đọc ở cuối phải (tên chưa đọc in đậm). Dòng đang chọn: nền primary đặc kéo hết chiều ngang panel, chữ trắng.
  - **Profile:** ảnh cover cao ~160px, avatar tròn ~76px viền nền, đè lên mép cover; dưới là tên, chức danh, đoạn giới thiệu, các dòng thông tin có icon (tên, email, địa điểm), khối Media (lưới 3 ảnh nhỏ + "+15", link "Show all"), khối Attached Files (thẻ nền tối, icon tròn, tên file, dung lượng, nút tải và menu).
  - **Contacts:** tìm kiếm, danh sách nhóm theo chữ cái (A, B, C…) có đường kẻ ngăn cách, mỗi liên hệ có avatar, tên, menu 3 chấm.
  - **Calls:** danh sách dòng cao ~60px, có đường kẻ ngăn: avatar, tên, mũi tên hướng cuộc gọi (đến/đi/nhỡ), ngày giờ, thời lượng, icon điện thoại hoặc video màu primary.
  - **Settings:** cover + avatar + tên + trạng thái ("Active" có chấm xanh), bên dưới là accordion các mục (Personal Info, Themes, Privacy, Security, Help), mỗi mục có icon, tiêu đề và mũi tên.
  - **Bookmark:** danh sách tin nhắn đã lưu (chưa chụp, dựng sau cùng).
- **Khung chat:** nền `body-bg` kèm pattern icon mờ (tự tạo pattern khác hoặc bỏ). Từ trên xuống:
  - **Topbar:** avatar + tên (đậm, ~18px) + "Active"; bên phải 5 icon: tìm kiếm, gọi thoại, gọi video, thông tin, menu 3 chấm. Nền bán trong suốt + `backdrop-filter: blur(7px)`.
  - **Thanh ghim:** dải nền vàng nhạt, icon ghim + "10 Pinned", nút "+" và nút đóng (X).
  - **Vùng tin nhắn** cuộn dọc.
  - **Thanh nhập:** nút "...", nút emoji, ô nhập nền input không viền, icon mic, nút gửi vuông primary ~44px có icon máy bay giấy. Cùng hiệu ứng blur.
  - **Trạng thái trống** (chưa chọn hội thoại): giữa khung có vòng tròn lớn chứa logo, tiêu đề "Welcome to Doot Chat App", đoạn mô tả, nút "Get Started".
- **Mobile (dưới `lg`):**
  - Side menu thành thanh tab dưới cùng cao `60px`: Chats, Contacts, Calls, Bookmark, Settings, theme, avatar.
  - Danh sách chat chiếm toàn màn hình, có nút "+" và ô tìm kiếm trên cùng.
  - Chọn hội thoại thì khung chat trượt vào từ phải, phủ toàn màn hình; topbar có thêm nút quay lại vuông nền primary ở bên trái.
  - Lưu ý lỗi giao diện của demo: topbar mobile ở dark mode bị nền trắng mờ (`#ffffffcc`). Không lặp lại lỗi này, dùng nền `body-bg` mờ theo theme.
- **Màn xác thực (login, register, quên mật khẩu, OTP):** nền primary đặc phủ toàn màn hình, bên trái logo "Doot" + tagline màu trắng mờ và hình minh họa; bên phải thẻ trắng bo góc lớn (~16px) cách mép ~24px, nội dung căn giữa, rộng ~314px: tiêu đề "Welcome Back !" cỡ ~24px, mô tả, label + input, link quên mật khẩu căn phải cùng hàng label, ô ghi nhớ đăng nhập, nút primary full width, dòng "Sign in with" có kẻ hai bên, 3 nút social vuông nền xám nhạt, link đăng ký, bản quyền ở cuối thẻ. Hình minh họa phải tự thiết kế hoặc dùng bộ miễn phí.

## 4. Component chính

| Component | Quy tắc |
|---|---|
| **Avatar** | Tròn. Chưa có ảnh thì hiện chữ cái đầu trên nền màu subtle. Chấm trạng thái ở góc dưới phải: online `#06d6a0`, away `#ffd166`, offline `#adb5bd`. |
| **Dòng hội thoại** | Avatar + tên (đậm nếu chưa đọc) + tin cuối rút gọn + giờ + badge chưa đọc (nền danger hoặc primary subtle). |
| **Bubble tin nhắn nhận** | Căn trái, nền surface (light trắng, dark `#383838`), bán kính `3px`, padding `12px 20px`, shadow card, tối đa `80%` chiều rộng. Bên dưới bubble: avatar nhỏ ở trái, tên người gửi đậm và giờ, cùng một dòng. |
| **Bubble tin nhắn gửi** | Căn phải, nền primary 23%, không shadow. Bên dưới: dấu tích đã xem (✓✓ màu success), giờ, chữ "You" và avatar nhỏ ở bên phải. |
| **Tin nhắn ảnh** | Lưới thumbnail ~148x99px, bo nhẹ, có nút "..." ở góc dưới phải mỗi ảnh. |
| **Tin nhắn file** | Bubble gửi chứa thẻ viền primary 1px: icon kẹp giấy trong vòng tròn nền primary subtle, tên file đậm, dung lượng nhỏ, nút tải ở góc phải. |
| **Khối trả lời (reply)** | Trong bubble: nền trắng 50%, viền trái primary, tên người gửi màu primary. |
| **Khoảng cách tin nhắn** | `margin-bottom: 24px` giữa các tin nhắn. |
| **Thanh ghim** | Nền vàng nhạt `#fff6e0`, chữ vàng sẫm, icon ghim, giữ nguyên màu ở cả dark theme. |
| **Dropdown người dùng** | Mở từ avatar ở side menu, các dòng có icon bên phải, dòng đăng xuất tách riêng. |
| **Ô nhập** | Input không viền, padding `8px 16px`, chữ 14px. Cạnh trái/phải là nút icon: emoji, đính kèm, ảnh. Nút gửi là nút primary. |
| **Nút** | Primary: nền `#4eac6d`, chữ trắng, hover `#42925d`. Soft/ghost dùng nền subtle. Bán kính 4px. |
| **Form input** | Nền `input-bg`, viền `1px var(--border)`, bán kính 4px, padding `8px 16px`, chiều cao tối thiểu 40px. |
| **Card** | Padding `20px`, bán kính 4px, viền theo token, margin dưới `20px`. |
| **Modal** | Nền `modal-bg`. Dùng cho cuộc gọi đến, xem ảnh, kết bạn. |
| **Toast** | Thông báo góc màn hình, màu theo ngữ nghĩa (success, error, warning, info). |

## 5. Icon

- Bản gốc dùng ba bộ font icon (Remix Icon, Boxicons, Material Design Icons). Bản dựng lại dùng **Lucide**, một bộ duy nhất, nét nhất quán.
- Kích thước: side menu `20–28px`, nút trong chat `20px`, icon trong danh sách `16–18px`.

## 6. Chuyển động

- Transition mặc định `.4s` cho hover/active của dòng danh sách.
- Khung chat trên mobile trượt ngang `.4s`.
- Topbar và thanh nhập dùng `backdrop-filter: blur(7px)`.
- Tôn trọng `prefers-reduced-motion`.

## 7. Màn hình cần dựng (theo thứ tự)

1. Đăng nhập, đăng ký, 2FA/OTP, quên mật khẩu.
2. Khung chính: side menu + danh sách chat + khung chat (gồm trạng thái trống).
3. Tab Contacts (danh sách bạn nhóm theo chữ cái, yêu cầu kết bạn, thêm bạn).
4. Tab Profile và Settings (avatar, trạng thái, theme, ngôn ngữ, bảo mật, thiết bị).
5. Tab Calls (lịch sử cuộc gọi) và modal cuộc gọi audio/video, xem media.

Không dựng vì sản phẩm là chat 1-1: nhóm "Channels" và các nút tạo nhóm của template, tab Bookmark (để sau nếu cần tính năng lưu tin nhắn). Nhóm "Favourites" có thể giữ dưới dạng ghim hội thoại.

## 8. Quy tắc để không lệch giao diện

- Mọi màu, radius, shadow, kích thước lấy từ token ở mục 2, không dùng giá trị rời.
- Light và dark phải hoạt động đầy đủ cho mọi component ngay từ lần dựng đầu.
- Side menu luôn tối ở cả hai theme.
- Primary luôn là `#4eac6d`. Không thêm màu nhấn khác.
- Bubble gửi nhận khác nhau bằng nền và căn lề, không dùng bóng đổ nặng hay gradient.
- Trước khi coi một màn hình là xong, đối chiếu ảnh chụp với bản demo ở viewport desktop (1440px) và mobile (390px).

## 9. Việc còn thiếu để hoàn thiện spec

- Chưa chụp: modal cuộc gọi đến/đi, modal xem ảnh, menu 3 chấm, trạng thái hover/focus, tab Bookmark, màn đăng ký/quên mật khẩu/OTP.
- Xác nhận font cuối cùng (Poppins hay Be Vietnam Pro).
- Pattern nền khung chat: tạm bỏ, dùng nền trơn `body-bg`.
- Ảnh chụp gốc đã bị xóa cùng thư mục Playwright. Khi cần đối chiếu, mở trực tiếp trang demo và đăng nhập bằng tài khoản demo trang tự điền sẵn.
