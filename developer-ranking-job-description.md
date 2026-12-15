# 1. Developer Ranking — Job Description (Ver 1.3, 31/10/2023)

Nguồn: Google Sheet `1nk1oG4W5H29pOUvULOeUuT-JIUuQtYa0qpmgYv7jJ3U` — 4 tab hiển thị: **1. Career Path**, **2. Job Description**, **3. Definition**, **Danh sách chứng chỉ**.

> **Cách thu thập & độ chính xác.** Chủ sheet đã tắt tải xuống/copy nên nội dung được chụp ảnh từng màn hình (chế độ View only) rồi chép lại bằng mắt — không export, không copy. Có thể có lỗi chép nhỏ. Các mô tả bị cắt ở mép ô trong sheet được đánh dấu "(bị cắt ở mép ô)". Sheet còn 11 tab ẩn (tên bắt đầu bằng "0") không được crawl. Ảnh gốc ở `output/sheet/shots/`.

---

## Tab 1. Career Path

### Mô tả năng lực theo Level rank

| Level | Mô tả |
|---|---|
| SE01 | Có thể thực hiện các tác vụ đơn giản liên quan đến các thao tác cơ bản của việc tạo, đọc, cập nhật và xóa dữ liệu (CRUD). Đối với Frontend thì có thể tạo được UI và gọi API để thực hiện các việc đó. |
| SE02 | Có thể thực hiện tác vụ CRUD cho các đối tượng phức tạp hơn, chẳng hạn như kết hợp dữ liệu từ nhiều nguồn, thiết lập mối quan hệ giữa các đối tượng. |
| SE03 | Có thể thực hiện các tác vụ yêu cầu tích hợp các quy trình kinh doanh phức tạp hơn vào hệ thống, thường thông qua quản lý luồng công việc (workflow) và quản lý trạng thái. Có thể quản lý một nhóm nhỏ (2-3 thành viên). |
| SE04 | Có thể tích hợp các hệ thống khác nhau (bên ngoài hoặc nội bộ), trao đổi dữ liệu thông qua API và các giao thức khác nhau. Có thể hướng dẫn (mentor) các thành viên khác. Có thể quản lý một nhóm (5-8 thành viên). Có chứng nhận quốc tế về ngôn ngữ lập trình chính. |
| SE05 | Có thể tối ưu hóa hiệu suất cho hệ thống (tối ưu hóa cơ sở dữ liệu, tăng tốc ứng dụng và quản lý tải). Làm việc với ít nhất 2 ngôn ngữ lập trình có chứng nhận quốc tế. Giải quyết vấn đề với tư duy lập trình độc lập. |
| SE06 | Có thể sử dụng Automation và AI để cải thiện quy trình và đưa ra quyết định; có thể bao gồm tự động hóa các quy trình kinh doanh, dự đoán và phân tích dữ liệu bằng AI. |

### Bảng điểm quy đổi Job Rank (điểm tối thiểu)

| Job Rank | Job Title | Point |
|---|---|---|
| SE01 (1.1) | Software Engineer 01 | >= 27 |
| SE01 (1.2) | Software Engineer 01 | >= 34 |
| SE02 (2.1) | Software Engineer 02 | >= 42 |
| SE02 (2.2) | Software Engineer 02 | >= 58 |
| SE03 (3.1) | Software Engineer 03 | >= 72 |
| SE03 (3.2) | Software Engineer 03 | >= 110 |
| SE04 (4.1) | Software Engineer 04 | >= 153 |
| SE04 (4.2) | Software Engineer 04 | >= 185 |
| SE05 (5.1) | Software Engineer 05 | >= 259 |
| SE05 (5.2) | Software Engineer 05 | >= 374 |
| SE06 (6.1) | Software Engineer 06 | >= 469 |

### Sơ đồ Career Path (đọc từ ảnh — vị trí căn hàng các nhánh chỉ mang tính tương đối)

| Nhánh | Chuỗi chức danh (thấp → cao) |
|---|---|
| Software Engineer | INTERN → SE01 → SE02 → SE03 → SE04 → SE05 → SE06 (Software Engineer 01…06) |
| Software Architect | SWA01 Associate Software Architect → SWA02 Software Architect → SWA03 Senior Software Architect |
| Solution Architect | SA01 Associate Solution Architect → SA02 Solution Architect → SA03 Senior Solution Architect → SA04 Principal Solution Architect → SA05 Chief Solution Architect |
| Enterprise Architect | EA01 Associate Enterprise Architect → EA02 Enterprise Architect → EA03 Senior Enterprise Architect |
| Project Manager | PM01 Associate Project Manager → PM02 Project Manager → PM03 Senior Project Manager → PM04 Principal Project Manager → PM05 Portfolio Manager |

Điểm rẽ nhánh trên sơ đồ: **SE03 → SWA01** và **SE03 → PM01**; **SWA01 → SA01**. Cột Detail Rank bên trái sơ đồ (dưới lên): 1.1, 1.2, 2.1, 2.2, 3.1, 3.2, 4.1, 4.2, 5.1, 5.2, 6.1 và các mức cao hơn ghi "TBD". Sơ đồ **không** ghi Junior/Middle/Senior và **không** có mức lương.

---

## Tab 2. Job Description

Mỗi dòng là một item đánh giá; các cột 1.1 … 6.1 là **mức yêu cầu tối thiểu** tại từng Detail Rank (SE01 = 1.1–1.2, SE02 = 2.1–2.2, SE03 = 3.1–3.2, SE04 = 4.1–4.2, SE05 = 5.1–5.2, SE06 = 6.1). Ô trống = không yêu cầu ở rank đó.

**Ký hiệu (header cột mô tả):** ◎ = yêu cầu thực hiện (Yes/No); A, B, C, D, E = yêu cầu thực hiện theo quy mô dự án; L1 → L6 = yêu cầu thực hiện theo mức độ phức tạp của dự án.

### 1. Task Execution

| Dòng | Major Task | Middle Task | 1.1 | 1.2 | 2.1 | 2.2 | 3.1 | 3.2 | 4.1 | 4.2 | 5.1 | 5.2 | 6.1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 5 | Proposal | Nắm bắt yêu cầu sơ bộ của khách hàng | | | | | | | | | E | D | C |
| 6 | Proposal | Đưa ra giải pháp cho proposal | | | | | | | | | E | D | C |
| 7 | Proposal | Estimate khối lượng công việc (Giai đoạn proposal) | | | | | | | | | E | D | C |
| 8 | Specification | Tạo User Requirement | | | | | | | | | E | D | C |
| 9 | Specification | Tạo functional spec | | | | | | | | | E | D | C |
| 10 | Specification | Tạo non-functional spec | | | | | | | | | E | D | C |
| 11 | Design | Tạo Architecture Design cho project | | | | | | | | | E | D | C |
| 12 | Design | Kiểm thử kiến trúc (Architecture Evaluation) cho project | | | | | | | | | E | D | C |
| 13 | Design | Tạo Basic Design cho function | | | | | | | L2 | L3 | L3 | L4 | L4 |
| 14 | Design | Design UI/UX cho project | | | | | | | | | | | |
| 15 | Design | Tạo Detail Design cho function | | | | | L1 | L2 | L2 | L3 | L3 | L4 | L4 |
| 16 | Design | Tạo API design cho function | | | | | L1 | L2 | L2 | L3 | L3 | L4 | L4 |
| 17 | Design | Tạo Database design cho project/ cho container | | | | | | E | E | D | D | C | B |
| 18 | Code | Xây dựng Coding Standard | | | | | | ◎ | ◎ | ◎ | ◎ | ◎ | ◎ |
| 19 | Code | Xây dựng chiến lược implement dự án (sắp xếp thứ tự thực hiện chức năng, sắp xếp nhân sự phù hợp,...) | | | | | | | | | D | C | B |
| 20 | Code | Dựng khung (cấu trúc) source code | | | | | | | E | D | D | C | B |
| 21 | Code | Estimate khối lượng công việc (Giai đoạn code) | | | | L1 | L2 | L2 | L3 | L3 | L4 | L4 | L5 |
| 22 | Code | Thực hiện code chức năng | L1 | L2 | L2 | L3 | L3 | L4 | L4 | L4 | L5 | L5 | L6 |
| 23 | Code | Thực hiện cắt giao diện | L1 | L1 | L2 | L2 | L3 | L3 | L3 | L3 | L3 | L3 | L3 |
| 24 | Code | Unit test (White box test) | | L1 | L1 | L2 | L2 | L3 | L4 | L4 | L4 | L4 | L4 |
| 25 | Code | Test API (Black box test)/ Tích hợp API (đối với FE) | L1 | L1 | L2 | L3 | L3 | L3 | L4 | L4 | L4 | L4 | L5 |
| 26 | Code | Review code (cho level dưới hoặc tương đương) | | | | L1 | L2 | L3 | L4 | L4 | L4 | L4 | L5 |
| 27 | Code | Thực hiện refactor code theo Engineering Process | | | | | | L2 | L2 | L3 | L3 | L4 | L4 |
| 28 | Test | Thực hiện Non functional tests (load test, security test, stress test, ...) | | | | | | E | E | D | D | C | B |
| 29 | Test | Thực hiện Functional tests (smoke test, sanity test, integration test, regression test,...) | L1 | L1 | L2 | L2 | L3 | L3 | L3 | L4 | L4 | L4 | L5 |
| 30 | Test | Automation test | | | | | | | | | L2 | L3 | L4 |
| 31 | Technical issue | Tối ưu performance | | | | | | | | L3 | L3 | L4 | L4 |
| 32 | Technical issue | Fix bug khó | | | | | | | | | L3 | L4 | L4 |
| 33 | Setup Environment | Setup Development Environment | | | | | | E | E | E | D | C | C |
| 34 | Setup Environment | Setup Testing Environment | | | | | | E | E | E | D | C | C |
| 35 | Setup Environment | Setup Staging Environment | | | | | | | | | D | C | C |
| 36 | Setup Environment | Setup Production Environment | | | | | | | | | D | C | C |
| 37 | Setup Environment | Dựng CI/CD | | | | | | | | | | C | C |
| 38 | Other Tasks | Training (tài liệu, quy chuẩn và engineering process của dự án) | | | | | | ◎ | ◎ | ◎ | ◎ | ◎ | ◎ |
| 39 | Other Tasks | Đào tạo level up cho developer level N-2 | | | | | | E | E | E | D | C | B |
| 40 | Other Tasks | Tham gia đào tạo/seminar với vai trò là người phụ trách chính (PIC) | | | | | | | | | ◎ | ◎ | ◎ |
| 41 | Other Tasks | - Các sự kiện công nghệ cấp công ty | | | | | | | | | | | |
| 42 | Other Tasks | - Các Seminar/ Webinar về công nghệ mới | | | | | | | | | | | |
| 43 | Other Tasks | - Giảng viên đứng lớp các khóa đào tạo trong công ty | | | | | | | | | | | |
| 44 | Other Tasks | Tham gia xây dựng process, xây dựng giáo trình training | | | | | | | | | | ◎ | ◎ |
| 45 | Other Tasks | - Xây dựng 1 bộ giáo trình cho đối tượng từ senior trở lên | | | | | | | | | | | |
| 46 | Other Tasks | - Xây dựng 1 bộ giáo trình cho đối tượng từ Intern/Fresher tới Middle | | | | | | | | | | | |
| 47 | Other Tasks | - Xây dựng 1 bộ quy trình | | | | | | | | | | | |

**Mô tả từng task (cột Task Description):**

- **[5] Nắm bắt yêu cầu sơ bộ của khách hàng** — Tham gia chính vào quá trình nắm bắt và khái quát tất cả các yêu cầu về nghiệp vụ và mong muốn của Khách hàng về hệ thống mà họ muốn xây dựng.
- **[6] Đưa ra giải pháp cho proposal** — Tham gia chính trong việc xây dựng, đưa ra giải pháp một cách nhanh chóng, hoàn thiện và đáp ứng được (tốt) các yêu cầu, mong muốn của Khách hàng về hệ thống sẽ triển khai.
- **[7] Estimate khối lượng công việc (Giai đoạn proposal)** — Tham gia chính vào quá trình estimate khối lượng công việc cơ bản của dự án; nhanh chóng đưa ra danh sách công việc cần phải làm (bao gồm các chức năng/cụm chức năng cơ bản, các chức năng nổi bật của hệ thống,... và không đi sâu vào chi tiết) trong dự án (về mặt technical) và estimate sơ bộ cho các phần việc đó.
- **[8] Tạo User Requirement** — Tham gia vào quá trình phân tích và hiểu User Requirement, output của task này là URD/ FRD/ user story/ product backlog. Bao gồm: (1) dựa trên yêu cầu (tài liệu yêu cầu) từ phía Khách hàng có thể hiểu rõ yêu cầu, mong muốn của họ cho chức năng/cụm chức năng đó, làm cơ sở cho task tiếp theo (design, code, test); (2) thực hiện Q&A để làm rõ những nội dung chưa rõ ràng với KH, giới hạn được scope trước khi phát triển; (3) nếu là Technical leader của dự án thì cần nắm rõ các nghiệp vụ chính mà Khách hàng yêu cầu, có thể đưa ra suggestion trong trường hợp logic nghiệp vụ phía Khách hàng phức tạp không cần thiết hoặc có vấn đề trong quá trình xử lý.
- **[9] Tạo functional spec** — Tham gia chính vào việc tạo tài liệu functional spec theo template đã được confirm (Khách hàng hoặc dự án confirm sử dụng tài liệu này).
- **[10] Tạo non-functional spec** — Tham gia chính vào việc tạo tài liệu non-functional spec theo template đã được confirm (Khách hàng hoặc dự án confirm sử dụng tài liệu này). Về chuyên môn task này sẽ do BA dự án đảm nhiệm, nhưng trong một số dự án đặc thù, các developers có thể tham gia viết spec cho một vài chức năng/cụm chức năng chuyên biệt cũng được tính là đã từng tạo non-functional spec.
- **[11] Tạo Architecture Design cho project** — Tham gia chính vào việc tạo tài liệu Architecture design cho một dự án (không phải là supporter 1 phần nào đó trong cả tài liệu SAD).
- **[12] Kiểm thử kiến trúc (Architecture Evaluation) cho project** — Tham gia chính vào việc triển khai xây dựng toàn bộ / 1 phần của project architecture để tiến hành thử nghiệm, đánh giá theo nhu cầu: tính khả thi, hiệu năng, tính ổn định, so sánh các giải pháp... Note: Thường áp dụng trong trường hợp kiến trúc sử dụng new technology mà NTQ chưa có kinh nghiệm và dự án đánh giá là có rủi ro/cần kiểm chứng. Evidence: phải có tài liệu report đã làm hoặc Task ID/ Project Plan.
- **[13] Tạo Basic Design cho function** — Tham gia chính vào việc tạo tài liệu Basic design dựa trên một template đã được confirm (Khách hàng hoặc dự án đề xuất template).
- **[14] Design UI/UX cho project** — Tham gia chính vào việc design UI/UX cho dự án, không bao gồm việc chỉ design thêm một vài màn hình như popup, dialog... dựa trên các màn hình đã có của hệ…(bị cắt ở mép ô)
- **[15] Tạo Detail Design cho function** — Tham gia chính vào việc tạo Detail design dựa trên một template đã được confirm (Khách hàng hoặc dự án confirm sử dụng tài liệu này).
- **[16] Tạo API design cho function** — Tham gia chính vào việc tạo API design dựa trên một template đã được confirm (Khách hàng hoặc dự án confirm sử dụng tài liệu này), cần bao gồm đầy đủ…(bị cắt ở mép ô)
- **[17] Tạo Database design cho project/ cho container** — Tham gia chính vào việc design database cho 1 cụm chức năng lớn (là một service riêng) hoặc cho cả một project (không phải là tạo thêm một vài tables…(bị cắt ở mép ô)
- **[18] Xây dựng Coding Standard** — Tham gia chính vào việc tạo tài liệu coding standard phù hợp cho dự án, dựa vào các tài liệu coding process, coding convention.
- **[19] Xây dựng chiến lược implement dự án (sắp xếp thứ tự thực hiện chức năng, sắp xếp nhân sự phù hợp,...)** — Thực hiện lên chiến lược thực hiện dự án (sắp xếp thứ tự thực hiện, sắp xếp nhân sự phù hợp với từng giai đoạn của dự án,...) cho cả dự án hoặc theo…(bị cắt ở mép ô)
- **[20] Dựng khung (cấu trúc) source code** — Tham gia chính vào việc dựng khung source code trong giai đoạn bắt đầu thực hiện dự án. Thực hiện chia tách package, lớp một cách phù hợp.
- **[21] Estimate khối lượng công việc (Giai đoạn code)** — Thực hiện đưa ra được danh sách các công việc cần phải làm một cách đầy đủ, bao gồm cả các chi tiết kĩ thuật quan trọng của dự án. Thực hiện estimation danh sách công việc này.
- **[22] Thực hiện code chức năng** — Thực hiện code chức năng, chạy được môi trường trên máy local.
- **[23] Thực hiện cắt giao diện** — Thực hiện cắt giao diện theo tài liệu UI Design/ Mockup màn hình. (Item điểm cộng cho FE)
- **[24] Unit test (White box test)** — Thực hiện viết unit test (có viết checklist hoặc test case) để đảm bảo chất lượng code và thực hiện unit test.
- **[25] Test API (Black box test)/ Tích hợp API (đối với FE)** — Thực hiện test api sử dụng postman hoặc công cụ tương đương.
- **[26] Review code (cho level dưới hoặc tương đương)** — Thực hiện review code của member khác theo Coding standard, Review checklist và kinh nghiệm.
- **[27] Thực hiện refactor code theo Engineering Process** — Thực hiện refactor code theo Engineering Process (tài liệu: Google Sheet Engineering Process, gid=2054668907). Trong trường hợp chưa áp dụng theo Engineering Process, việc refactor code cần làm group review và được PM/ Khách hàng approve thực hiện refactor.
- **[28] Thực hiện Non functional tests (load test, security test, stress test, ...)** — Viết test case và thực hiện nonfunctional tests hệ thống với một trong các kiểu non-functional test như: load test, security test, stress test...
- **[29] Thực hiện Functional tests (smoke test, sanity test, integration test, regression test,...)** — Viết test case hoặc test scenario và thực hiện functional test.
- **[30] Automation test** — Thực hiện viết test case theo kịch bản và sử dụng tool như jmeter, selenium,... để test chức năng.
- **[31] Tối ưu performance** — Thực hiện tối ưu performance, cải thiện một cách rõ rệt vấn đề về hiệu năng, ví dụ như tốc độ xử lí api, tốc độ load màn hình... Hiệu năng cải tiến cần đo đạc được để đánh giá mức độ cải thiện.
- **[32] Fix bug khó** — Xử lý/ đưa ra giải pháp cho các bug khó/ vấn đề kĩ thuật của dự án. Bug khó được tính theo level của bug trong dự án (độ complexity của bug). Trong trường hợp dự án không ghi nhận complexity của bug, member mô tả rõ bug để chứng minh độ khó. Một số vấn đề có thể xác định là khó: (a) vấn đề liên quan tới công nghệ mới của ngành/ NTQ chưa từng làm và có rất ít nguồn tham khảo, hỏi kinh nghiệm (cả trong nội bộ NTQ và bên ngoài); (b) xử lý nhiều dữ liệu, yêu cầu performance cao; (c) các bug thiếu tài liệu kĩ thuật…(bị cắt ở mép ô)
- **[33] Setup Development Environment** — Tham gia chính trong việc cài đặt môi trường phát triển (môi trường riêng, không phải trên máy tính cá nhân), chạy lên được ứng dụng và sử dụng môi trường này cho việc phát triển task, debugging.
- **[34] Setup Testing Environment** — Tham gia chính trong việc cài đặt môi trường testing phục vụ cho việc test chức năng, giúp tester truy cập hệ thống (app, web...) một cách dễ dàng. Có cơ chế phân biệt giữa các môi trường với nhau tránh sự nhầm lẫn.
- **[35] Setup Staging Environment** — Tham gia chính trong việc cài đặt môi trường staging (giống nhất có thể với prod), phục vụ cho việc test của khách hàng, giúp khách hàng kiểm định chất lượng.
- **[36] Setup Production Environment** — Đối với mobile: đẩy app lên store, nếu bị reject thì cần xem tại sao bị reject và tìm phương pháp đối ứng.
- **[37] Dựng CI/CD** — Tham gia chính trong việc cài đặt, test luồng CI/CD với yêu cầu tối thiểu là áp dụng được CD.
- **[38] Training (tài liệu, quy chuẩn và engineering process của dự án)** — Thực hiện tạo và training cho member trong dự án các tài liệu, quy chuẩn và engineering process của dự án.

### 2. Skill Proficiency

Giá trị là Skill level 0–5 (định nghĩa ở tab Definition). Lưu ý: dòng tiêu đề phụ của phần này trong sheet ghi các cột là `Lvl1.1, Lvl1.2, Lvl1.3, Lvl2.1, Lvl2.2, Lvl2.3, Lvl3.1, Lvl3.2, Lvl3.3, Lvl4.1, Lvl4.2` (không trùng nhãn với header Detail Rank ở dòng 2); các cột được đối chiếu theo vị trí với 1.1 … 6.1.

| Dòng | Skill Category | Skill Group | Skill Item | Knowledge Item | 1.1 | 1.2 | 2.1 | 2.2 | 3.1 | 3.2 | 4.1 | 4.2 | 5.1 | 5.2 | 6.1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 50 | Methodology | Software Design Methods | Design Methods | Object Oriented Design |   |   |   | 1 | 2 | 3 | 4 | 4 | 4 | 4 | 5 |
| 51 | Methodology | Software Design Methods | High Level Design | Architecture Design |   |   |   |   |   | 1 | 2 | 3 | 4 | 4 | 5 |
| 52 | Methodology | Software Design Methods | High Level Design | Architecture Design |   |   |   |   |   | 1 | 2 | 3 | 4 | 4 | 5 |
| 53 | Methodology | Software Design Methods | Patterns | Architecture Pattern |   |   |   |   |   | 1 | 2 | 3 | 4 | 4 | 5 |
| 54 | Methodology | Software Design Methods | Patterns | Architecture Pattern |   |   |   |   |   | 1 | 2 | 3 | 4 | 4 | 5 |
| 55 | Methodology | Software Design Methods | Patterns | Design Pattern |   |   |   |   | 1 | 2 | 2 | 3 | 4 | 5 | 5 |
| 56 | Methodology | Software Design Methods | Patterns | Design Pattern |   |   |   |   | 1 | 2 | 2 | 3 | 4 | 5 | 5 |
| 57 | Methodology | Software Design Methods | Patterns | Design Pattern |   |   |   |   | 1 | 2 | 2 | 3 | 4 | 5 | 5 |
| 58 | Methodology | Software Design Methods | Security | Security fundamentals |   |   |   |   | 1 | 2 | 2 | 2 | 3 | 4 | 5 |
| 59 | Methodology | Software Design Methods | Security | Network, protocol |   |   |   |   | 1 | 2 | 2 | 2 | 3 | 4 | 5 |
| 60 | Methodology | Software Design Methods | Security | Application |   |   |   |   | 1 | 2 | 2 | 2 | 3 | 4 | 5 |
| 61 | Methodology | Software Design Methods | Security | DB |   |   |   |   | 1 | 2 | 2 | 2 | 3 | 4 | 5 |
| 62 | Methodology | Software Design Methods | Object oriented Development | Object oriented Analysis and Design process |   |   |   | 1 | 1 | 2 | 2 | 2 | 3 | 4 | 5 |
| 63 | Methodology | Software Design Methods | Object oriented Development | UML basics |   |   |   | 1 | 1 | 2 | 2 | 2 | 3 | 4 | 5 |
| 64 | Methodology | Software Development Methods | Software Development Process | Software Development Process |   |   |   |   | 1 | 2 | 2 | 3 | 3 | 4 | 5 |
| 65 | Methodology | Software Development Methods | Software Development Process | Software Development Process |   |   |   |   | 1 | 2 | 2 | 3 | 3 | 4 | 5 |
| 66 | Methodology | Software Programming Methods | Coding | Coding | 2 | 2 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 | 5 |
| 67 | Methodology | Software Programming Methods | Debugging Methods | Debugging Methods | 1 | 2 | 2 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 68 | Methodology | Software Programming Methods | Refactoring methods | Code optimization Technique |   |   |   |   |   |   |   | 2 | 3 | 4 | 5 |
| 69 | Methodology | Software Programming Methods | Refactoring methods | Build optimization Technique |   |   |   | 1 | 2 | 2 | 3 | 3 | 4 | 4 | 5 |
| 70 | Methodology | Software Programming Methods | Optimization methods | Platform optimization Technique |   |   |   | 1 | 2 | 2 | 3 | 3 | 4 | 4 | 5 |
| 71 | Methodology | Software Programming Methods | Optimization methods | Database Access optimization Techniques |   |   |   |   |   |   | 1 | 2 | 3 | 4 | 5 |
| 72 | Methodology | Software Requirement Analysis | Requirements Analysis | Software Requirement Specifications Development (Functional Spec) |   |   |   | 1 | 2 | 2 | 3 | 3 | 4 | 4 | 5 |
| 73 | Methodology | Software Requirement Analysis | Requirements Analysis | Software Requirement Specifications Development (Non Functional Spec) |   |   |   | 1 | 2 | 2 | 3 | 3 | 4 | 4 | 5 |
| 74 | Methodology | Software Requirement Analysis | Estimation | Work Breakdown Structure |   |   |   |   |   | 1 | 2 | 2 | 3 | 4 | 5 |
| 75 | Methodology | Software Requirement Analysis | Estimation | Estimation Methods |   |   |   |   |   | 1 | 2 | 2 | 3 | 4 | 5 |
| 76 | Methodology | Software Quality Inspection | Testing | Testing Techniques |   |   |   |   | 1 | 2 | 2 | 3 | 3 | 4 | 5 |
| 77 | Methodology | Software Quality Inspection | Coding | Unit Testing | 1 | 2 | 2 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 78 | Methodology | Software Quality Inspection | Non-functional Testing | Performance Testing |   |   |   |   | 1 | 2 | 3 | 3 | 4 | 4 | 5 |
| 79 | Methodology | Software Quality Inspection | Non-functional Testing | Security testing |   |   |   |   | 1 | 2 | 3 | 3 | 4 | 4 | 5 |
| 80 | Methodology | Software Quality Inspection | Automation testing | Automation testing |   |   |   |   | 1 | 2 | 3 | 3 | 4 | 4 | 5 |
| 81 | Technology | Software Technology | Database Technology | Database Design |   |   |   |   | 1 | 2 | 2 | 3 | 3 | 4 | 5 |
| 82 | Technology | Software Technology | Database Technology | Database Languages |   |   |   |   | 1 | 2 | 2 | 3 | 3 | 4 | 5 |
| 83 | Technology | Software Technology | Database Technology | Database Administration |   |   |   |   | 1 | 2 | 2 | 3 | 3 | 4 | 5 |
| 84 | Technology | Software Technology | Low Level Design | API Design |   |   |   |   | 1 | 2 | 3 | 3 | 4 | 4 | 5 |
| 85 | Technology | Software Technology | Programming Technology | Programming Languages | 2 | 2 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 86 | Technology | Software Technology | Programming Technology | Programming Framework | 2 | 2 | 2 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 87 | Technology | Software Technology | Front-end Technology | Markup Languages (UI - HTML) | 2 | 2 | 2 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 88 | Technology | Software Technology | Front-end Technology | UI Framework | 2 | 2 | 2 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 89 | Technology | Software Technology | Front-end Technology | State management | 2 | 2 | 2 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 90 | Technology | Software Technology | Front-end Technology | CSS | 2 | 2 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 91 | Technology | Software Technology | Front-end Technology | Build tool | 2 | 2 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 92 | Technology | Software Technology | Front-end Technology | Testing | 1 | 2 | 2 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 93 | Technology | Software Technology | Front-end Technology | Performance Optimization |   | 2 | 2 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 94 | Technology | Software Technology | Front-end Technology | Web Accessibility | 2 | 2 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 95 | Technology | Software Technology | Front-end Technology | SEO | 1 | 2 | 2 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 96 | Technology | Software Technology | Front-end Technology | Documentation | 2 | 2 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 97 | Technology | Software Technology | Front-end Technology | Debugging and DevTools | 2 | 2 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 98 | Technology | Software Technology | Development Tools | Integrated Development Environment | 2 | 2 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 99 | Technology | Software Technology | Deployment Tools | Deployment | 2 | 2 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 100 | Technology | Software Technology | Development Tools | Configuration management tools | 2 | 2 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 101 | Technology | Software Technology | Computer Fundamentals | Data Structure | 2 | 2 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 102 | Technology | Software Technology | Computer Fundamentals | Algorithm | 2 | 2 | 3 | 3 | 3 | 3 | 4 | 4 | 4 | 5 | 5 |
| 103 | Technology | Software Technology | Cloud Computing Technology | Cloud Fundamentals |   |   |   |   |   | 1 | 1 | 2 | 2 | 3 | 4 |
| 104 | Technology | Software Technology | Cloud Computing Technology | Cloud Designing and Developing |   |   |   |   |   | 1 | 1 | 2 | 2 | 3 | 4 |
| 105 | Technology | Software Technology | Cloud Computing Technology | Cloud Deployment and Security |   |   |   |   |   | 1 | 1 | 2 | 2 | 3 | 4 |
| 106 | Technology | Software Technology | Cloud Computing Technology | Debugging Methods |   |   |   |   |   | 1 | 1 | 2 | 2 | 3 | 4 |
| 107 | Technology | Software Technology | Operating System (server), Middleware | Operating System (server) |   |   |   |   |   | 1 | 1 | 2 | 2 | 3 | 4 |
| 108 | Technology | Software Technology | Operating System (server), Middleware | Middleware |   |   |   |   |   | 1 | 1 | 2 | 2 | 3 | 4 |
| 109 | Soft Skill & Certificate | Personal Skills | Leadership | Leadership |   |   |   |   |   | 1 | 1 | 2 | 2 | 3 | 3 |
| 110 | Soft Skill & Certificate | Personal Skills | Communication | Effective communication | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 3 | 3 | 4 | 4 |
| 111 | Soft Skill & Certificate | Personal Skills | Management | Task & Time management | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 3 | 3 | 4 | 4 |
| 112 | Soft Skill & Certificate | Personal Skills | Problem solving | Problem solving | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 3 | 3 | 4 | 4 |
| 113 | Soft Skill & Certificate | Personal Skills | Teamwork | Teamwork | 1 | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 3 | 4 | 4 |
| 114 | Soft Skill & Certificate | Personal Skills | Developing Other | Developing Other |   |   |   |   |   | 1 | 2 | 2 | 3 | 3 | 4 |
| 115 | Soft Skill & Certificate | Language Skill | Foreign Language | Reading, Writing | 2 | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 3 | 4 | 4 |
| 116 | Soft Skill & Certificate | Language Skill | Foreign Language | Listening, Speaking |   |   |   |   |   |   | 1 | 1 | 2 | 3 | 3 |
| 117 | Soft Skill & Certificate | Certification | Software Engineering Certifications | Software Engineering Certifications |   |   |   |   |   |   |   | 1 | 1 | 2 | 2 |
| 118 | Soft Skill & Certificate | Year of Experiences | Year of Experiences | Year of Experiences | 1 | 1 | 1 | 2 | 2 | 2 | 3 | 3 | 4 | 4 | 5 |

**Mô tả từng Knowledge Item (cột Knowledge Item Description):**

- **[50] Design Methods — Object Oriented Design** — Có thể đánh giá dựa trên các mục sau: Object oriented concepts (object/class, inheritance, interface, encapsulation, polymorphism…); Object oriented design principles (Single responsibility, open closed, Liskov substitution…) …(bị cắt ở mép ô)
- **[51] High Level Design — Architecture Design** — Ứng dụng các mục sau để Design Architecture: Application architecture view; DB Schemas; Mối liên hệ giữa application package, database; Business flow; Data Model Design; Data Flow (giữa screens & DB/Files, Process & DB/File).
- **[52] High Level Design — Architecture Design** — Hiểu và áp dụng C4 Model để mô hình hoá kiến trúc dự án.
- **[53] Patterns — Architecture Pattern** — Có thể thiết kế, phát triển ứng dụng sử dụng một trong các loại Design Patterns… …(bị cắt ở mép ô)
- **[54] Patterns — Architecture Pattern** — Thiết kế, phát triển ứng dụng bằng cách sử dụng Microservices Architecture: API Gateway; Service Discovery; Distributed transaction; Communication between service; Logging.
- **[55] Patterns — Design Pattern** — Thực hiện thiết kế, phát triển application/component sử dụng ít nhất 1/2 các GoF (…) …(bị cắt ở mép ô) — các dòng 55, 56, 57 cùng mẫu, mỗi dòng một nhóm GoF pattern
- **[58] Security — Security fundamentals** — Có thể đánh giá dựa trên các mục sau: Thuật toán hashing, encryption (SHA, RSA, AES,…); OWASP Top Ten.
- **[59] Security — Network, protocol** — Có thể đánh giá dựa trên các mục sau: SSL; Firewall.
- **[60] Security — Application** — Có thể đánh giá dựa trên các mục sau: Authen/ Author: JWT, oAuth, SAML, openID, LDAP,…; XSS, CORS.
- **[61] Security — DB** — SQL injection.
- **[62] Object oriented Development — Object oriented Analysis and Design process** — Có thể đánh giá dựa trên các mục sau: Object oriented analysis process (Find the objects, organize the objects, Describe…); Object-oriented design process (Defining object life cycles, Defining class relations…) …(bị cắt ở mép ô)
- **[63] Object oriented Development — UML basics** — Biết cách sử dụng tất cả các diagrams sau: Structure diagrams: Class, Component, Deployment; Behavior diagrams: Use case, Sequence/Communication, Activity, State machine… (Nếu chỉ thành thạo 2,3 items thì chỉ tối đa được level 3).
- **[64] Software Development Process — Software Development Process** — Hiểu các đặc trưng, cách sử dụng; phân tích được ưu, nhược điểm của một trong… …(bị cắt ở mép ô)
- **[65] Software Development Process — Software Development Process** — Hiểu và lựa chọn được mô hình phát triển phần mềm phù hợp với dự án.
- **[66] Coding — Coding** — Phát triển một chương trình: sử dụng một ngôn ngữ lập trình cụ thể; bám sát với thiết kế; bám sát với Coding Standard, Coding Convention từ đó đảm bảo chương trình/ ứng dụng chạy đúng theo thiết kế, có hiệu năng tốt… …(bị cắt ở mép ô)
- **[67] Debugging Methods — Debugging Methods** — Ứng dụng các phương pháp Debugging, kĩ thuật Debugging và công cụ Debugging… …(bị cắt ở mép ô)
- **[68] Refactoring methods — Code optimization Technique** — Các level khác nhau của tối ưu hóa: tối ưu hóa thuật toán và cấu trúc dữ liệu, tối ưu hóa code… …(bị cắt ở mép ô)
- **[69] Refactoring methods — Build optimization Technique** — Tối ưu hiệu suất (development, runtime) bằng các kỹ thuật, config về Build level… …(bị cắt ở mép ô)
- **[70] Optimization methods — Platform optimization Technique** — Tối ưu hiệu suất code trên từng Platform (tận dụng các điểm mạnh của platform…) …(bị cắt ở mép ô)
- **[71] Optimization methods — Database Access optimization Techniques** — Thực hiện tối ưu hóa để cải thiện hiệu năng của đường truyền dữ liệu, sử dụng… (bị cắt): Optimize Database queries (bắt buộc); Change Indexing strategy (bắt buộc); Change schema; Use external cache; Database configuration.
- **[72] Requirements Analysis — Software Requirement Specifications Development (Functional Spec)** — Có thể đánh giá dựa trên các mục sau: Làm rõ user requirements, project scope and objectives; Xác định scenarios and use cases; Phân tích Functional Requirement; Tạo Software Specifications dựa trên requirements.
- **[73] Requirements Analysis — Software Requirement Specifications Development (Non Functional Spec)** — Có thể đánh giá dựa trên các mục sau: Làm rõ user requirements, project scope and objectives; Phân tích Non-functional Requirement; Tạo Software Specifications dựa trên requirements.
- **[74] Estimation — Work Breakdown Structure** — Hiểu và sử dụng được các phương pháp và công nghệ sau để tạo Work Breakdown Structure: Expert Judgement; Analogy; Top down (bắt buộc); Bottom up (bắt buộc).
- **[75] Estimation — Estimation Methods** — Hiểu và sử dụng được 1,2 phương pháp và kỹ thuật sau để ước lượng effort: 1. Top-Down Estimate; 2. Bottom-Up Estimate; 3. Analogous Estimate; 4. Parametric Estimate; 5. Three-point Estimate; 6. What-If Analysis.
- **[76] Testing — Testing Techniques** — Có thể đánh giá dựa trên các mục sau: Thiết kế Test Case; Xác định Spec; Setup Testing environment; Chuẩn bị dữ liệu test; Công cụ tối ưu hóa test… …(bị cắt ở mép ô)
- **[77] Coding — Unit Testing** — Bao gồm tạo Test case và Test data; tạo test script (nếu ứng dụng), thực hiện các… …(bị cắt ở mép ô)
- **[78] Non-functional Testing — Performance Testing** — Hiểu các phương pháp, kĩ thuật và công cụ để thực hiện ít nhất một trong các loại… …(bị cắt ở mép ô)
- **[79] Non-functional Testing — Security testing** — Có hiểu biết và sử dụng các công cụ để thực hiện ít nhất một trong các loại security… …(bị cắt ở mép ô)
- **[80] Automation testing — Automation testing** — Có hiểu biết và sử dụng các công cụ thực hiện automation test: Cucumber, Catalon… …(bị cắt ở mép ô)
- **[81] Database Technology — Database Design** — Có thể đánh giá dựa trên các mục sau: Context, logical, physical; Chuyển đổi entity relationship thành relational tables; Thực hiện chuẩn hóa dữ liệu; Chọn Database Management System; Chuyển đổi logical data model thành Tables/Collections (data element, data type, foreign keys, primary keys, constraints, indexes, partitions); 1NF, 2NF, 3NF, BCNF.
- **[82] Database Technology — Database Languages** — Có thể đánh giá dựa trên các mục sau: Data Definition Language (Create, Change, Delete database, schema, table,…); Data Manipulation Language (Add, Change, Delete, Query data); Transaction Control Language (Commit, Savepoint, rollback, Set transaction).
- **[83] Database Technology — Database Administration** — Có thể đánh giá dựa trên các mục sau: Các công việc admin như: tạo schema objects; Quản lý user security, database memory và storage; Data control language (Grant, Revoke); Backing up và Recover database; Import và Export data. (Level 3: biết 3/5 mục; Level 5: biết 5/5 mục)
- **[84] Low Level Design — API Design** — REST/RESTful, GraphQL, gRPC, SOAP…
- **[85] Programming Technology — Programming Languages** — Có thể đánh giá dựa trên các mục sau: Hiểu đặc tính, cách sử dụng của ít nhất một trong các ngôn ngữ lập trình sau: C#, Java, Javascript, PHP, Python,…; Sử dụng ngôn ngữ lập trình đó để phát triển phần mềm.
- **[86] Programming Technology — Programming Framework** — Có thể đánh giá dựa trên các mục sau: Hiểu biết về ít nhất một trong các framework: Laravel, .net, Spring, Django, ReactJS, Swift, Kotlin,…; Có thể sử dụng các framework trong việc phát triển phần mềm.
- **[87] Front-end Technology — Markup Languages (UI - HTML)** — Hiểu đặc tính, cách sử dụng của ít nhất một trong các Markup Language sau: HTML, XAML, Markdown…
- **[88] Front-end Technology — UI Framework** — Sử dụng một trong các UI Framework sau: Material Design, Ant Design, Flat UI…
- **[89] Front-end Technology — State management** — Sử dụng một trong các thư viện sau: Redux, Vuex, Zustand, React-query,… Single Store/Multi Store.
- **[90] Front-end Technology — CSS** — Hiểu biết về CSS Selector, properties, values…; Hiểu và biết cách áp dụng CSS layout, CSS animation,…; Hiểu và biết cách áp dụng SASS, SCSS, LESS,…; Hiểu về cách trình duyệt parse CSS.
- **[91] Front-end Technology — Build tool** — Hiểu và sử dụng được các build tool, biết cách các build tools hoạt động từ đó tối ưu hiệu năng trang web; Sử dụng được Gulp, Grunt cho các automation task.
- **[92] Front-end Technology — Testing** — Unit test, module test, end-to-end test; Hiểu và sử dụng được các testing libraries (Jest, Mocha, Cypress, Nightwatch…), mock api,…
- **[93] Front-end Technology — Performance Optimization** — Hiểu sâu cách trình duyệt hoạt động, cách trình duyệt parse HTML, CSS, JS cũng như cách các framework render HTML, CSS, JS; Nắm được các concept như code splitting, lazy load, web best practice; Hiểu và sử dụng các tool như Lighthouse, Webpage test,…
- **[94] Front-end Technology — Web Accessibility** — Có hiểu biết về Web Accessibility (Screen reader, keyboard,…).
- **[95] Front-end Technology — SEO** — Hiểu biết về SEO; Phân biệt được CSR, SSR, SSG, có hiểu biết về các framework như Next, nuxt, angular universal, gatsby, astro,…
- **[96] Front-end Technology — Documentation** — Biết cách viết documentation, guideline, version,…
- **[97] Front-end Technology — Debugging and DevTools** — Biết cách debug trên các trình duyệt khác nhau; Hiểu về sự khác nhau giữa các trình duyệt chrome, firefox, safari,…
- **[98] Development Tools — Integrated Development Environment** — Sử dụng các IDE phổ biến.
- **[99] Deployment Tools — Deployment** — Sử dụng VM, container technologies: Vagrant, docker, K8s, AWS ECS/EKS, Azure AKS,…
- **[100] Development Tools — Configuration management tools** — Sử dụng các configuration management tool phổ biến: Ansible, Terraform, CloudFormation,…
- **[101] Computer Fundamentals — Data Structure** — Hiểu và sử dụng cấu trúc dữ liệu: Array, Lists, Stacks, Queue, Heap, Binary Trees, Graphs,…
- **[102] Computer Fundamentals — Algorithm** — Hiểu và sử dụng các thuật toán: Search (sequential search, binary search, tree), Search Revisited (Red-black trees, AVL tree, Hash table), Complexity, Sorting (Bubble, Heap, Quick, Bin…), Graph (BFS, DFS, Dijkstra).
- **[103] Cloud Computing Technology — Cloud Fundamentals** — Có thể đánh giá dựa trên các mục sau: Cách thiết kế một cloud service; Database concepts; Planning & Design; Architectural trade-off decisions; File Storage, Messaging; Scalability.
- **[104] Cloud Computing Technology — Cloud Designing and Developing** — Có thể đánh giá dựa trên các mục sau: Cloud Designing và Developing (AWS hoặc tương đương); Xác định kĩ thuật phù hợp để code một cloud solution; Configure một Amazon Machine Image (AMI); Programming với APIs.
- **[105] Cloud Computing Technology — Cloud Deployment and Security** — Cloud Deployment: Nhận biết và thực hiện các quy trình an toàn để tối ưu hóa cloud deployment và maintenance; Cloud Security best practices; Shared Security Responsibility Model; AWS Platform Compliance; AWS Security Attributes (customer workloads down to physical layer). Security Services: AWS Identity và Access Management (IAM); Amazon Virtual Private Cloud (VPC), các mô hình CIA và AAA, ingress filtering, egress filtering.
- **[106] Cloud Computing Technology — Debugging Methods** — Có thể đánh giá dựa trên các mục sau: Cách khắc phục các sự cố thông tin thông thường; Các best practices của debugging.
- **[107] Operating System (server), Middleware — Operating System (server)** — Có thể đánh giá dựa trên các mục sau: Linux, Windows: basic commands, package manager tool.
- **[108] Operating System (server), Middleware — Middleware** — Biết các kiến thức về middlewares: Web Server (Nginx, Apache, IIS, Express…): Setup; Config; Monitoring; Troubleshooting.
- **[109] Leadership — Leadership** — Thiết lập mục tiêu cho team/ dự án; Nâng cao tinh thần teamwork, giao tiếp và hợp tác giữa các thành viên trong team; Tạo sự tin tưởng với các thành viên trong team; Tạo động lực cho các thành viên trong team, tạo sự khuyến khích cho các thành viên…; Quản lý được team phân tán …(bị cắt ở mép ô)
- **[110] Communication — Effective communication** — Viết Status Report, Issue Report,…; Hiểu và áp dụng các kĩ thuật để viết các tài liệu kĩ thuật như: user manual, SRS,…; Hiểu và sử dụng các kĩ thuật thuyết trình; Hiểu và sử dụng các kĩ thuật giao tiếp, lắng nghe và truyền đạt thông tin hiệu quả.
- **[111] Management — Task & Time management** — Quản lý thời gian và task hiệu quả: sắp xếp độ ưu tiên, sx task để tối ưu thời gian.
- **[112] Problem solving — Problem solving** — Sẵn sàng tham gia xử lý vấn đề. Áp dụng các phương pháp xử lý vấn đề.
- **[113] Teamwork — Teamwork** — Hợp tác với một team để cùng nhau hoàn thành một mục tiêu chung bằng cách h… …(bị cắt ở mép ô)
- **[114] Developing Other — Developing Other** — Thúc đẩy sự phát triển của các thành viên khác bằng cách tạo ra môi trường mở,… …(bị cắt ở mép ô)
- **[115] Foreign Language — Reading, Writing** — Đọc email, tài liệu, báo,… bằng ngoại ngữ; Viết email, tài liệu, spec bằng ngoại ngữ.
- **[116] Foreign Language — Listening, Speaking** — Nghe hiểu các cuộc hội thoại bằng ngôn ngữ nước ngoài; Trao đổi và thể hiện ý tưởng bằng ngôn ngữ nước ngoài.
- **[117] Software Engineering Certifications — Software Engineering Certifications** — Link tới tab "Danh sách chứng chỉ" (ô ghi: "List Danh sách Chứng chỉ").

---

## Tab 3. Definition

### 1. Job Rank

| Job Rank | Job Title |
|---|---|
| 1.1, 1.2 | Software Engineer 01 (SE01) |
| 2.1, 2.2 | Software Engineer 02 (SE02) |
| 3.1, 3.2 | Software Engineer 03 (SE03) |
| 4.1, 4.2 | Software Engineer 04 (SE04) |
| 5.1, 5.2 | Software Engineer 05 (SE05) |
| 6.1 | Software Engineer 06 (SE06) |

### 2. Task

**Task tính theo quy mô dự án**

| Loại | MM | Point |
|---|---|---|
| A | 250 | 8 |
| B | 150 | 5 |
| C | 50 | 3 |
| D | 20 | 2 |
| E | 5 | 1 |

**Task dạng Yes/No**

| Yes/No Option | Point |
|---|---|
| Yes | 1 |
| No | 0 |

**Task tính theo độ phức tạp**

| Loại | Point | Định nghĩa |
|---|---|---|
| L1 | 1 | CRUD cho đối tượng đơn giản |
| L2 | 2 | CRUD cho đối tượng phức tạp, có quan hệ với nhau |
| L3 | 3 | Thực hiện một luồng chức năng, có workflow và trạng thái |
| L4 | 5 | Chức năng có tương tác với các hệ thống bên ngoài |
| L5 | 8 | Chức năng cần tối ưu hóa, bao gồm tối ưu hóa DB, tăng tốc ứng dụng và quản lý tải |
| L6 | 13 | Chức năng áp dụng Automation và AI vào business của khách hàng |

**Other Task: làm giảng viên đứng lớp (theo đối tượng đào tạo)**

| Loại | Đối tượng đào tạo | Point |
|---|---|---|
| A | Solution Architect | 8 |
| B | Software Architect | 5 |
| C | Senior | 3 |
| D | Junior/Middle | 2 |
| E | Fresher | 1 |

**Số member đào tạo level up**

| Loại | Số member đào tạo | Point |
|---|---|---|
| A | DEV05 → DEV06 | 8 |
| B | DEV04 → DEV05 | 5 |
| C | DEV03 → DEV04 | 3 |
| D | DEV02 → DEV03 | 2 |
| E | DEV01 → DEV02 | 1 |

**Other Task: các hoạt động đóng góp khác**

| Contribution | Point |
|---|---|
| Sự kiện công nghệ cấp công ty | 5 |
| Seminar/ Webinar về công nghệ mới | 2 |
| Xây dựng 1 bộ giáo trình cho đối tượng từ senior trở lên | 5 |
| Xây dựng 1 bộ giáo trình cho đối tượng từ Intern/Fresher tới Middle | 2 |
| Xây dựng 1 bộ quy trình | 2 |

**Số năm kinh nghiệm**

| Số năm kinh nghiệm | Point |
|---|---|
| Chưa có kinh nghiệm | 0 |
| ~1 yr | 1 |
| 2-3 yrs | 2 |
| 4-6 yrs | 3 |
| 7-8 yrs | 4 |
| 8+ | 5 |

### 3. Skill Proficiency

| Skill level | Point |
|---|---|
| 0_No knowledge/experience | 0 |
| 1_Fundamental awareness | 1 |
| 2_Limited Experience | 2 |
| 3_Intermediate | 3 |
| 4_Advanced | 5 |
| 5_Expert | 8 |

Phần mô tả kiến thức/kinh nghiệm của từng level (chép tóm lược từ ảnh): 1 = có kiến thức chung/hiểu biết cơ bản về khái niệm; 2 = đủ hiểu biết để thảo luận về thuật ngữ, khái niệm, nguyên tắc, thực hiện việc đơn giản cần hỗ trợ; 3 = thực hiện thành công các công việc trong phạm vi năng lực, làm độc lập không cần nhiều trợ giúp; 4 = làm không cần trợ giúp, áp dụng được trong trường hợp khó, huấn luyện được người khác, là "người để hỏi" khi có câu hỏi khó; 5 = chuyên gia trong lĩnh vực, xuất sắc trên nhiều dự án/ tổ chức, có thể hướng dẫn, khắc phục sự cố và trả lời các câu hỏi chuyên môn.

### 4. Certification

| Loại | Số chứng chỉ | Point |
|---|---|---|
| 1 | 1 chứng chỉ level 1 | 1 |
| 2 | 1 chứng chỉ level 2 | 2 |
| 3 | 2 chứng chỉ level 2 hoặc 1 chứng chỉ level 3 | 5 |
| 4 | 1 chứng chỉ level specialty | 8 |

### 5. Language Proficiency

| Level | Point |
|---|---|
| 0_No Practical Proficiency | 0 |
| 1_Elementary Proficiency | 1 |
| 2_Limited working proficiency | 2 |
| 3_General Professional Proficiency | 3 |
| 4_Full Professional Proficiency | 5 |
| 5_Native or Bilingual Proficiency | 8 |

**Quy đổi theo chứng chỉ ngoại ngữ**

| Ngoại ngữ | 1_Elementary | 2_Limited working | 3_General Professional | 4_Full Professional | 5_Native/Bilingual |
|---|---|---|---|---|---|
| Tiếng Nhật | N5 | N4 | N3 | N2 | N1 |
| Tiếng Hàn | Topik 1-2 | Topik 3 | Topik 4 | Topik 5 | Topik 6 |
| Toeic | 0 - 250 | 255 - 400 | 405 - 600 | 605 - 900 | > 900 |
| Ielts | < 3.5 | 3.5 - 5 | 5.5 - 6.5 | 7.0 - 8.5 | >= 9.0 |

---

## Tab 4. Danh sách chứng chỉ

Cột Level là mức của chứng chỉ, dùng cho mục Certification ở tab Definition (1 chứng chỉ level 1 = 1 điểm, level 2 = 2 điểm, 2 chứng chỉ level 2 hoặc 1 chứng chỉ level 3 = 5 điểm, level specialty = 8 điểm). Cột "Loại" để trống nghĩa là sheet không ghi nhóm cho dòng đó. Dữ liệu thực nằm ở dòng 4–86 của sheet; các dòng sau đó trống.

| STT | Loại | Chứng chỉ | Category | Sub-category | Level |
|---|---|---|---|---|---|
| 1 |  | Microsoft Azure Fundamentals | Cloud |  | 1 |
| 2 |  | Microsoft Azure Developer Associate | Cloud |  | 1 |
| 3 |  | Microsoft Azure Administrator Associate | Cloud |  | 1 |
| 4 |  | Microsoft Azure Solutions Architect Expert | Cloud |  | 3 |
| 5 |  | DevOps Engineer Expert | Cloud | DevOps | 2 |
| 6 |  | AWS Cloud Practitioner | Cloud |  | 1 |
| 7 |  | AWS Solutions Architect Associate | Cloud |  | 2 |
| 8 |  | AWS Developer Associate | Cloud |  | 1 |
| 9 |  | AWS SysOps Administrator Associate | Cloud |  | 1 |
| 10 |  | AWS Solutions Architect Professional | Cloud |  | 3 |
| 11 |  | AWS DevOps Engineer Professional | Cloud | DevOps | 2 |
| 12 |  | AWS Security Specialty | Cloud | Security | 2 |
| 13 |  | Google Cloud Associate Cloud Engineer (ACE) | Cloud |  | 1 |
| 14 |  | Professional Cloud Architect | Cloud |  | 2 |
| 15 |  | Professional Data Engineer | Cloud | Big Data | 2 |
| 16 |  | Kubernetes KCNA | Cloud |  | 2 |
| 17 |  | Kubernetes CKA | Cloud |  | 2 |
| 18 |  | Kubernetes CKAD | Cloud |  | 2 |
| 19 |  | Kubernetes CKS | Cloud | Security | 2 |
| 20 |  | FreeCodeCamp |  |  | 1 |
| 21 |  | Oracle Database Administration 2019 Certified Professional | Database |  | 1 |
| 22 |  | Oracle Certified Expert, Oracle Database 12c: RAC and Grid Infrastructure Administrator (upgrade) | Database |  | 2 |
| 23 |  | Oracle Database Administration 2019 Certified Professional (Upgrade from 10g, 11g, 12c, 12cR2 OCP) | Database |  | 2 |
| 24 |  | AWS Advanced Networking Specialty | Cloud | Network | 2 |
| 25 |  | AWS Cloud practitioner | Cloud | Cloud | 1 |
| 26 |  | AWS Data Analytics Specialty | Cloud | Big Data | 3 |
| 27 |  | AWS Database Specialty | Cloud | Database | 3 |
| 28 |  | AWS Machine Learning Specialty | Cloud | Machine Learning | 3 |
| 29 |  | AWS SAP on AWS Specialty | Cloud | SAP | 3 |
| 30 | Azure | Customer Data Platform Specialty | Cloud | CDP | 1 |
| 31 | Azure | Azure Data Scientist Associate | Cloud | Big Data | 1 |
| 32 | Azure | Azure Security Engineer Associate | Cloud | Security | 1 |
| 33 | Azure | Azure for SAP Workloads Specialty | Cloud | SAP | 2 |
| 34 | Azure | Azure AI Engineer Associate | Cloud | Machine Learning | 2 |
| 35 | Azure | Azure Database Administrator Associate | Cloud | Database | 1 |
| 36 | Azure | Azure Stack Hub Operator Associate | Cloud |  | 1 |
| 37 | Azure | Azure Enterprise Data Analyst Associate | Cloud | Big Data | 2 |
| 38 | Azure | Azure Support Engineer for Connectivity Specialty | Cloud | Network | 1 |
| 39 | Azure | Azure Network Engineer Associate | Cloud | Network | 1 |
| 40 | Azure | Azure Data Engineer Associate | Cloud | Big Data | 1 |
| 41 | Java | Java SE 8 Programmer I 1Z0-808 | Programming |  | 1 |
| 42 | Java | Java SE 8 Programmer II 1Z0-809 | Programming |  | 1 |
| 43 | Java | Java SE 11 Developer 1Z0-819 | Programming |  | 1 |
| 44 | Java | Java SE 17 Developer 1Z0-829 | Programming |  | 1 |
| 45 | C | CLA – C Certified Associate Programmer | Programming |  | 1 |
| 46 | C | CLP – C Certified Professional Programmer | Programming |  | 2 |
| 47 | C++ | CLA – C++ Certified Associate Programmer | Programming |  | 1 |
| 48 | C++ | CLP – C++ Certified Professional Programmer | Programming |  | 2 |
| 49 | PHP | Zend Certified PHP Engineer | Programming |  | 2 |
| 50 |  | MCSA: SQL Server 2012/2014 | Database |  | 1 |
| 51 |  | MCSA: SQL 2016 BI Development | Database |  | 1 |
| 52 |  | MCSE: Data Management and Analytic | Database |  | 1 |
| 53 |  | MCSA: SQL 2016 Database Administration | Database |  | 1 |
| 54 |  | MCSA: SQL 2016 Database Development | Database |  | 1 |
| 55 | MySQL | Oracle Certified Professional MySQL 5.7 Database Administrator | Database |  | 1 |
| 56 | MySQL | Oracle Certified Professional MySQL 8.0 Database Administrator | Database |  | 1 |
| 57 | MySQL | MySQL 2021 Certified Implementation Specialist | Database |  | 1 |
| 58 | MySQL | MySQL 8.0 Database Developer Oracle Certified Professional | Database | Programming | 1 |
| 59 | PostgreSQL | PostgreSQL Associate Certification | Database |  | 1 |
| 60 | PostgreSQL | PostgreSQL Professional Certification | Database |  | 1 |
| 61 | IBM DB2 | IBM Associate Certified DBA – Db2 12 for z/OS Fundamentals | Database |  | 1 |
| 62 | Google Cloud | Cloud Digital Leader | Cloud |  | 1 |
| 63 | Google Cloud | Professional Cloud Developer | Cloud |  | 2 |
| 64 | Google Cloud | Professional Cloud DevOps Engineer | Cloud | DevOps | 2 |
| 65 | Google Cloud | Professional Cloud Security Engineer | Cloud | Security | 2 |
| 66 | Google Cloud | Professional Cloud Network Engineer | Cloud | Network | 2 |
| 67 | Google Cloud | Professional Machine Learning Engineer | Cloud | Machine Learning | 3 |
| 68 | Google Cloud | Professional Cloud Database Engineer | Cloud | Database | 2 |
| 69 | Oracle Cloud (2022) | Oracle Cloud Infrastructure Certified Foundations Associate | Cloud |  | 1 |
| 70 | Oracle Cloud (2022) | Oracle Cloud Infrastructure Certified Architect Associate | Cloud |  | 1 |
| 71 | Oracle Cloud (2022) | Oracle Data Management Foundations Certified Associate | Cloud |  | 1 |
| 72 | Oracle Cloud (2022) | Oracle Cloud Infrastructure Certified Developer Professional | Cloud |  | 2 |
| 73 | Oracle Cloud (2022) | Oracle Cloud Operations Professional | Cloud |  | 2 |
| 74 | Oracle Cloud (2022) | Oracle Cloud Infrastructure Architect Professional | Cloud |  | 2 |
| 75 | Oracle Cloud (2022) | Oracle Cloud Infrastructure Data Science 2022 Certified Professional | Cloud | Big Data | 2 |
| 76 | Oracle Cloud (2022) | Oracle Cloud Infrastructure Security Professional | Cloud | Security | 2 |
| 77 | Oracle Cloud (2022) | Oracle Cloud Infrastructure DevOps Certified Professional | Cloud | DevOps | 2 |
| 78 |  | IBM Data Science Professional Certificate | Big Data |  | 3 |
| 79 |  | IBM Data Analyst Professional Certificate | Big Data |  | 3 |
| 80 |  | Open Certified Data Scientist – Certified Data Scientist | Big Data |  | 3 |
| 81 |  | Open Certified Data Scientist – Master Certified Data Scientist | Big Data |  | 3 |
| 82 |  | Open Certified Data Scientist – Distinguished Certified Data Scientist | Big Data |  | 3 |
| 83 |  | Associate Certified Analytics Professional (aCAP) | Big Data |  | 2 |

Tổng cộng 83 chứng chỉ.

---

Nguồn: <https://docs.google.com/spreadsheets/d/1nk1oG4W5H29pOUvULOeUuT-JIUuQtYa0qpmgYv7jJ3U/edit> — chụp và chép lại từ chế độ xem ngày 2026-12-15.
