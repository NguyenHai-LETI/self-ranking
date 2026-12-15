### 1. Task Execution — mức yêu cầu theo Detail Rank

Cột = Detail Rank: 1.1 | 1.2 | 2.1 | 2.2 | 3.1 | 3.2 | 4.1 | 4.2 | 5.1 | 5.2 | 6.1
(Cột 1.1–2.1 nhóm Software Engineer 01–02, 2.2–3.2 là SE02–SE03, ... theo header của sheet: SE01 = 1.1–1.2, SE02 = 2.1–2.2, SE03 = 3.1–3.2, SE04 = 4.1–4.2, SE05 = 5.1–5.2, SE06 = 6.1)

Ký hiệu: E/D/C/B/A = quy mô dự án hoặc đối tượng (E thấp nhất → A cao nhất); L1–L6 = Task level; ◎ = có thực hiện (Yes/No); ô trống = không yêu cầu ở rank đó.

| Row | Major Task | Middle Task | 1.1 | 1.2 | 2.1 | 2.2 | 3.1 | 3.2 | 4.1 | 4.2 | 5.1 | 5.2 | 6.1 |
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
