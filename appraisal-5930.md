# Appraisals Template | RANKING TOOLS

## I. Definition

##### 1. Project size

| Type | Point | Description | Detail |
| --- | --- | --- | --- |
| 0 | 0 | Chưa thực hiện |  |
| A | 8 | 5. Dự án/ Function 250MM trở lên |  |
| B | 5 | 4. Dự án/ Function 150MM trở lên |  |
| C | 3 | 3. Dự án/ Function 50MM trở lên |  |
| D | 2 | 2. Dự án/ Function 20MM trở lên |  |
| E | 1 | 1. Dự án/ Function 5MM trở lên |  |

##### 2. Yes/No

| Type | Point | Description | Detail |
| --- | --- | --- | --- |
| 1 | 1 | Có thực hiện |  |
| 0 | 0 | Không thực hiện |  |

##### 3. Task level

| Type | Point | Description | Detail |
| --- | --- | --- | --- |
| No | 0 | 0. Chưa thực hiện |  |
| L1 | 1 | L1. CRUD (Tạo, Đọc, Cập nhật, Xóa) | Thực hiện các công việc liên quan đến các hoạt động cơ bản của việc tạo, đọc, cập nhật và xóa dữ liệu. Điều này thường bao gồm việc xây dựng một giao diện người dùng cơ bản để thực hiện các thao tác này. e.g: website giới thiệu sản phẩm, task lvl hiển thị danh sách tiêu đề sản phẩm dạng bảng trên website, front-end: call api trả về danh sách sản phẩm, backend: viết api query danh sách sản phẩm từ database và trả về, viết unit test cho phần code này. |
| L2 | 2 | L2. Các Task liên kết với nhau | Các công việc ở cấp độ này có mối quan hệ chặt chẽ hơn, chẳng hạn như kết hợp dữ liệu từ nhiều nguồn, thiết lập mối quan hệ giữa các đối tượng và thực hiện các tương tác phức tạp hơn giữa chúng. e.g: task lvl2 từ danh sách tên sản phẩm, tạo link để có thể popup ra màn hình edit/update/approve sản phẩm, viết tính năng trên màn hình detail sản phẩm này (update, approval) |
| L3 | 3 | L3. Quy trình kinh doanh/Mô-đun | Thực hiện các công việc tích hợp các quy trình kinh doanh phức tạp hơn vào hệ thống, thường thông qua quản lý quy trình công việc và quản lý trạng thái. e.g: task lvl3, viết module quản lý sản phẩm, tương tác giữa nhân viên đăng tin sản phẩm, bộ phận sales kiểm tra thông tin, nhận sét, chuyển trạng thái để delivery manager duyệt đăng sản phẩm với giá, các chương trình khuyến mãi đi kèm sản phẩm,... |
| L4 | 5 | L4. Tích hợp hệ thống | Thực hiện liên kết hệ thống với nhiều hệ thống khác, cả bên ngoài hoặc bên trong tổ chức. Điều này liên quan đến việc tích hợp dữ liệu và giao tiếp thông qua các API và giao thức khác nhau. e.g: task lvl4, tích hợp với cổng thanh toán bên ngoài, như google pay, gatepay, visas.... để thực hiện thanh toán order sản phẩm. Cần viết và tích hợp thuật toán xác thực chữ ký điện tử cho mỗi giao dịch thanh toán (RSA, ..), tuân thủ các security compliance khi viết tích hợp thanh toán như PCI DSS. |
| L5 | 8 | L5. Tối ưu hóa hiệu suất | Thực hiện tối ưu hóa hiệu suất của hệ thống. Điều này có thể bao gồm tối ưu hóa cơ sở dữ liệu, tăng tốc ứng dụng và quản lý tải. e.g: task lvl5, hệ thống phục vụ cho 1tr khách hàng, peak time 400.000 CCU trong mùa cao điểm black-friday năm trước. Hệ thống gặp vấn đề về tải và hiệu suất. Nhiệm vụ đặt ra là tối ưu hiệu xuất của cả hệ thống nhằm đáp ứng nhu cầu mua sắm trong năm nay, dự đoán peak sẽ chừng 600.000 CCU với lượng transactions cần giao tiếp với các hệ thống payments ngoài cao gấp 20 lần so với trung bình. |
| L6 | 13 | L6. Tự động hóa và Trí tuệ nhân tạo (AI) | Cấp độ cao nhất liên quan đến việc sử dụng tự động hóa và trí tuệ nhân tạo để cải thiện quy trình và đưa ra quyết định thông minh. Điều này có thể bao gồm tự động hóa quy trình kinh doanh, dự đoán và phân tích dữ liệu bằng AI. e.g: task lvl6, với dữ liệu 3 năm trước, cần dự đoán được nhu cầu mua sắm và chuẩn bị trước các mặt hàng cho mùa mua sắm black-friday trong năm nay. Với phương châm tối ưu profit, phục vụ nhu cầu khách hàng tối đa, và tối ưu quy trình delivery các order được đặt trong SLA tối đa 10 ngày (theo số liệu năm ngoái, lượng order tăng gấp 20 lần so với trung bình). |

##### 4. Task Level (cắt giao diện)

| Type | Point | Description | Detail |
| --- | --- | --- | --- |
| 0 | 0 | 0. Chưa thực hiện |  |
| L1 | 1 | L1. CRUD (Tạo, Đọc, Cập nhật, Xóa) | Cut cơ bản, dùng photoshop vạch các slides và export nó ra html/css/image/... |
| L2 | 2 | L2. Các Task liên kết với nhau | Có thể tái sử dụng: cái này hiểu là nếu cut từ file mockup, file draw design,... nó có các background, các line có thể định nghĩa bằng css. Thì với mức này, DEV đã biết quy hoạch hóa thành các component để tái tận dụng và giảm static resource khi chuyển đổi từ UI design -> html/css code |
| L3 | 3 | L3. Quy trình kinh doanh/Mô-đun | Áp dụng pattern, chuyên biệt cho pattern: MVP, MVVM, Atomic Design,... mức cao hơn. Khi bạn làm mức này, thì việc tăng trải nghiệm người dùng. Tái tận dụng, sử dụng linh hoạt, và gần như tái tổ hợp cấu trúc code cho phần static resource của dự án (front-end resources). Và lúc đó, các bạn junior, middle chỉ việc dùng |
| L4 | 5 | L4. Tích hợp hệ thống | Tối ưu hiệu suất: giữa một hình là một cái table, nhiều người dùng luôn table, nhiều người dùng div, ul, li, lo (danh sách) kết hợp với css/js, hay front-end framework để chuyển đổi. Tăng tốc độ Xử lý, mượt mà hơn, trải nghiệm tốt hơn. Nó lại là một đẳng cấp khác |

##### 5. Đào tạo cấp dưới

| Type | Point | Description | Detail |
| --- | --- | --- | --- |
| 0 | 0 | Chưa đào tạo |  |
| A | 8 | Đào tạo Solution Architect |  |
| B | 5 | Đào tạo cho Software Architect |  |
| C | 3 | Đào tạo cho Senior |  |
| D | 2 | Đào tạo Junior, Middle |  |
| E | 1 | Đối tượng Đào tạo fresher |  |

##### 6. Đào tạo dev

| Type | Point | Description | Detail |
| --- | --- | --- | --- |
| 0 | 0 | Chưa đào tạo |  |
| A | 8 | Đào tạo 2 DEV05 lên DEV06 |  |
| B | 5 | Đào tạo 2 DEV04 lên DEV05 |  |
| C | 3 | Đào tạo 2 DEV03 lên DEV04 |  |
| D | 2 | Đào tạo 2 DEV02 lên DEV03 |  |
| E | 1 | Đào tạo 2 DEV01 lên DEV02 |  |

##### 7. Skill level

| Type | Point | Description | Detail |
| --- | --- | --- | --- |
| 0 | 0 | 0. No knowledge | Không có kiến thức |
| 1 | 1 | 1. Fundamental awareness | Có kiến thức chung hoặc một số hiểu biết về phương pháp kỹ thuật cơ bản và các khái niệm lý thuyết. |
| 2 | 2 | 2. Limited Experience | Có đủ kiến thức hiểu biết để có thể thảo luận về các thuật ngữ, khái niệm, nguyên tắc và các vấn đề liên quan. Thực hiện các công việc đơn giản & cần hỗ trợ trong quá trình thực hiện. |
| 3 | 3 | 3. Intermediate | Có đủ kiến thức để có thể thảo luận về cách áp dụng và tác động của những thay đổi đối với các quy trình, chính sách trong từng lĩnh vực. Hoặc: Có chứng chỉ chuyên môn Fundametal hoặc tương đương (theo danh sách chứng chỉ công ty đã define). |
| 4 | 5 | 4. Advanced | - Có đủ kiến thức để cung cấp các ý tưởng và quan điểm thực tế có liên quan về cải tiến quy trình để dễ dàng áp dụng trong thực tế. - Được công nhận trong tổ chức là "chuyên gia trả lời/một người để hỏi" khi những câu hỏi khó phát sinh liên quan đến kỹ năng này. Hoặc: Có chứng chỉ chuyên môn Associate hoặc level tương đương (theo danh sách chứng chỉ công ty đã define) - Có khả năng thực hiện thành công các công việc trong phạm vi năng lực. - Thực hiện công việc độc lập mà không cần có sự giúp đỡ quá nhiều. - Có khả năng thực hiện công việc trong một số trường hợp khó khăn. |
| 5 | 8 | 5. Expert | Được biết đến như một chuyên gia trong lĩnh vực này. - Có thể lập sơ đồ hoặc giải thích quy trình, các vấn đề liên quan một cách đầy đủ, chi tiết trong các cuộc thảo luận/thuyết trình để tăng cường sự hiểu biết giữa các thành viên. hoặc: Có chứng chỉ chuyên môn Profressional hoặc level tương đương (theo danh sách chứng chỉ công ty đã define) - đã thể hiện sự xuất sắc trong việc áp dụng năng lực này trên nhiều dự án hoặc trong tổ chức. - Có khả năng áp dụng năng lực trong các trường hợp khó khăn đáng kể. - Có thể cung cấp hướng dẫn, khắc phục sự cố và trả lời các câu hỏi liên quan đến lĩnh vực chuyên môn mà các kỹ năng Được sử dụng. |

##### 8. Certification

| Type | Point | Description | Detail |
| --- | --- | --- | --- |
| 0 | 0 | Chưa có chứng chỉ |  |
| 1 | 1 | Có 1 chứng chỉ level 1 |  |
| 2 | 2 | Có 1 chứng chỉ level 2 |  |
| 3 | 5 | Có từ 2 chứng chỉ level 2 hoặc 1 chứng chỉ level 3 |  |
| 4 | 8 | Có từ 2 chứng chỉ level 3 hoặc 1 chứng chỉ level 4 |  |

##### 9. Language Proficiency

| Type | Point | Description | Detail |
| --- | --- | --- | --- |
| 0 | 0 | 0. No Practical Proficiency | Không giao tiếp được |
| 1 | 1 | 1. Elementary Proficiency | Có thể giao tiếp cơ bản thuộc chủ đề quen thuộc như giới thiệu bản thân, giới thiệu về gia đình, công việc. Tương đương chứng chỉ: N5/ Topik 1-2/ Toeic <250/ IELTS <3.5 |
| 2 | 2 | 2. Limited working proficiency | Có thể giao tiếp các chủ đề khác nhau tuy nhiên trao đổi, thảo luận trong công việc còn hạn chế. Tương đương chứng chỉ: N4/ Topik 3/ Toeic 255 - 400/ IELTS 3.5 - 5.0 |
| 3 | 3 | 3. General Professional Proficiency | Có thể dễ dàng thảo luận về một loạt các chủ đề và gần như hoàn toàn hiểu những gì người khác đang trao đổi, thảo luận. Tương đương chứng chỉ: N3/ Topik 4/ Toeic 405 - 600/ IELTS 5.5 - 6.5 |
| 4 | 5 | 4. Full Professional Proficiency | Có thể tham gia vào tất cả các cuộc hội thoại một cách dễ dàng. Tương đương chứng chỉ: N2/ Topik 5/ Toeic 605 - 900/ IELTS 7.0 - 8.5 |
| 5 | 8 | 5. Native or Bilingual Proficiency | Có thể sử dụng ngôn ngữ như người bản xứ. Tương đương chứng chỉ: N1/ Topik 6/ Toeic >900/ IELTS >=9.0 |

##### 10. Years of experience

| Type | Point | Description | Detail |
| --- | --- | --- | --- |
| 0 | 0 | Chưa có kinh nghiệm |  |
| 1 | 1 | ~1 yr (có từ 1 đến dưới 2 năm kinh nghiệm) |  |
| 2 | 2 | 2-3 yrs (có từ 2 đến dưới 4 năm kinh nghiệm) |  |
| 3 | 3 | 4-6 yrs (có từ 4 đến dưới 7 năm kinh nghiệm) |  |
| 4 | 5 | 7-8 yrs (có từ 7 đến dưới 8 năm kinh nghiệm) |  |
| 5 | 8 | 8+ (Có từ 8 năm kinh nghiệm trở lên) |  |

##### 11. Cống hiến (5)

| Type | Point | Description | Detail |
| --- | --- | --- | --- |
| 1 | 5 | Có thực hiện/ tham gia |  |
| 0 | 0 | Không thực hiện/ tham gia |  |

##### 12. Cống hiến (2)

| Type | Point | Description | Detail |
| --- | --- | --- | --- |
| 1 | 2 | Có thực hiện/ tham gia |  |
| 0 | 0 | Không thực hiện/ tham gia |  |
Back
Edit

## II. Project

### Self Assessment

#### Init

2

#### Member Submit

3

#### AU & INT Review

4

#### APV Review

5

#### OD Review

6

#### Final

#### Overview

#### Information detail

Term
Tự đánh giá năng lực
Year
2026
Deadline Status
Member Ontime
Status
New
Role
Developer
Current Rank
SE01 (1.2)
Skill
Authorize Person
Interviewer
Approver
Trịnh Quốc Trung

#### Evaluation Period

Member's Assessment Deadline
Authorized Person’s Assessment Deadline
Interviewer’s Assessment Deadline
Approver’s Assessment Deadline
| Project Type | Project Name | Start Time | End Time | Total Calendar Effort(Man - Month) | Company-Department | Description |
| --- | --- | --- | --- | --- | --- | --- |
| No dataNo data |
Back
Edit

# III. Task Execution

## 1. Proposal

#### III. Task Execution

##### 1. Proposal

| Group | Sub-Group | Item | Member's Answer | Evidence | Assessor's Answer | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Proposal |  | Nắm bắt yêu cầu sơ bộ của khách hàng | Chưa thực hiện | N/A |  | N/A |
| Đưa ra giải pháp cho proposal | Chưa thực hiện | N/A |  | N/A |
| Estimate khối lượng công việc (Giai đoạn proposal) | Chưa thực hiện | N/A |  | N/A |
Back
Edit

## 2. Specification

#### III. Task Execution

##### 2. Specification

| Group | Sub-Group | Item | Member's Answer | Evidence | Assessor's Answer | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Specification |  | Tạo User Requirement | Chưa thực hiện | N/A |  | N/A |
| Tạo functional spec | Chưa thực hiện | N/A |  | N/A |
| Tạo non-functional spec | Chưa thực hiện | N/A |  | N/A |
Back
Edit

## 3. Design

#### III. Task Execution

##### 3. Design

| Group | Sub-Group | Item | Member's Answer | Evidence | Assessor's Answer | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Design |  | Tạo Architecture Design cho project | Chưa thực hiện | N/A |  | N/A |
| Kiểm thử kiến trúc (Architecture Evaluation) cho project | Chưa thực hiện | N/A |  | N/A |
| Tạo Basic Design cho function | 0. Chưa thực hiện | N/A |  | N/A |
| Design UI/UX cho project | Chưa thực hiện | N/A |  | N/A |
| Tạo Detail Design cho function | 0. Chưa thực hiện | N/A |  | N/A |
| Tạo API design cho function | 0. Chưa thực hiện | N/A |  | N/A |
| Tạo Database design cho project/ cho container | Chưa thực hiện | N/A |  | N/A |
Back
Edit

## 4. Code

#### III. Task Execution

##### 4. Code

| Group | Sub-Group | Item | Member's Answer | Evidence | Assessor's Answer | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Code |  | Xây dựng Coding Standard | Không thực hiện | N/A |  | N/A |
| Xây dựng chiến lược implement dự án (sắp xếp thứ tự thực hiện chức năng, sắp xếp nhân sự phù hợp,...) | Chưa thực hiện | N/A |  | N/A |
| Dựng khung (cấu trúc) soure code | Chưa thực hiện | N/A |  | N/A |
| Estimate khối lượng công việc (Giai đoạn code) | L2. Các Task liên kết với nhau | Estimate khối lượng công việc trong các dự án khác nhau thuộc CIPPO |  | N/A |
| Thực hiện code chức năng | L4. Tích hợp hệ thống | Tích hợp hệ thống thanh toán Fincode vào dự án Wakeatte |  | N/A |
| Thực hiện cắt giao diện | 0. Chưa thực hiện | N/A |  | N/A |
| Unit test (White box test) | 0. Chưa thực hiện | N/A |  | N/A |
| Test API (Black box test)/ Tích hợp API (đối với FE) | 0. Chưa thực hiện | N/A |  | N/A |
| Review code (cho level dưới hoặc tương đương) | 0. Chưa thực hiện | N/A |  | N/A |
| Thực hiện refactor code theo Engineering Process | L2. Các Task liên kết với nhau | Refactor code dự án Wakeatte |  | N/A |
Back
Edit

## 5. Test

#### III. Task Execution

##### 5. Test

| Group | Sub-Group | Item | Member's Answer | Evidence | Assessor's Answer | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Test |  | Thực hiện Non functional tests (load test, security test, stress test, ...) | Chưa thực hiện | N/A |  | N/A |
| Thực hiện Functional tests (smoke test, sanity test, integration test, regression test,...) | L2. Các Task liên kết với nhau | Thực hiện Sanity Test và Integration Test trong dự án Cục Tiêu Dùng và Wakeatte thuộc CIPPO |  | N/A |
| Automation test | 0. Chưa thực hiện | N/A |  | N/A |
Back
Edit

## 6. Technical issue

#### III. Task Execution

##### 6. Technical issue

| Group | Sub-Group | Item | Member's Answer | Evidence | Assessor's Answer | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Technical issue |  | Tối ưu performance | L1. CRUD (Tạo, Đọc, Cập nhật, Xóa) | Tối ưu performance của các task thống kê trong dự án Wakeatte |  | N/A |
| Fix bug khó | 0. Chưa thực hiện | N/A |  | N/A |
Back
Edit

## 7. Setup Environment

#### III. Task Execution

##### 7. Setup Environment

| Group | Sub-Group | Item | Member's Answer | Evidence | Assessor's Answer | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Setup Environment |  | Setup Development Environment | Chưa thực hiện | N/A |  | N/A |
| Setup Testing Environment | Chưa thực hiện | N/A |  | N/A |
| Setup Staging Environment | Chưa thực hiện | N/A |  | N/A |
| Setup Production Environment | Chưa thực hiện | N/A |  | N/A |
| Dựng CI/CD | Chưa thực hiện | N/A |  | N/A |
Back
Edit

## 8. Other Tasks

#### III. Task Execution

##### 8. Other Tasks

| Group | Sub-Group | Item | Member's Answer | Evidence | Assessor's Answer | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Training (tài liệu, quy chuẩn và engineering process của dự án) |  | Training (tài liệu, quy chuẩn và engineering process của dự án) | Không thực hiện | N/A |  | N/A |
| Đào tạo level up cho developer level N-2 |  | Đào tạo level up cho developer level N-2 | Chưa đào tạo | N/A |  | N/A |
| Tham gia đào tạo/seminar với vai trò là người phụ trách chính (PIC) |  | Tham gia các sự kiện công nghệ cấp công ty | Không thực hiện/ tham gia | N/A |  | N/A |
| Tham gia các Seminar/ Webinar về công nghệ mới | Không thực hiện/ tham gia | N/A |  | N/A |
| Là giảng viên đứng lớp các khóa đào tạo trong công ty | Chưa đào tạo | N/A |  | N/A |
| Tham gia xây dựng process, xây dựng giáo trình training |  | Xây dựng 1 bộ giáo trình cho đối tượng từ senior trở lên | Không thực hiện/ tham gia | N/A |  | N/A |
| Xây dựng 1 bộ giáo trình cho đối tượng từ Intern/Fresher tới Middle | Không thực hiện/ tham gia | N/A |  | N/A |
| Xây dựng 1 bộ quy trình | Không thực hiện/ tham gia | N/A |  | N/A |
Back
Edit

# IV. Skill Proficiency

## 1. Methodology

#### IV. Skill Proficiency

##### 1. Methodology

| Group | Sub-Group | Item | Member's Answer | Evidence | Assessor's Answer | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Software Design Methods |  | Design Methods (Object Oriented Design) | 1. Fundamental awareness | N/A |  | N/A |
| High Level Design (Architecture Design 1) | 1. Fundamental awareness | N/A |  | N/A |
| High Level Design (Architecture Design 2) | 1. Fundamental awareness | N/A |  | N/A |
| Patterns (Architecture Pattern 1) | 0. No knowledge | N/A |  | N/A |
| Patterns (Architecture Pattern 2) | 0. No knowledge | N/A |  | N/A |
| Patterns (Design Pattern 1) | 0. No knowledge | N/A |  | N/A |
| Patterns (Design Pattern 2) | 0. No knowledge | N/A |  | N/A |
| Patterns (Design Pattern 3) | 0. No knowledge | N/A |  | N/A |
| Security (Security fundamentals) | 2. Limited Experience | N/A |  | N/A |
| Security (Network, protocol) | 2. Limited Experience | N/A |  | N/A |
| Security (Application) | 3. Intermediate | N/A |  | N/A |
| Security (DB) | 2. Limited Experience | N/A |  | N/A |
| Object oriented Development (Object oriented Analysis and Design process) | 1. Fundamental awareness | N/A |  | N/A |
| Object oriented Development (UML basics) | 1. Fundamental awareness | N/A |  | N/A |
| Software Development Methods |  | Software Development Process (Software Development Process 1) | 2. Limited Experience | N/A |  | N/A |
| Software Development Process (Software Development Process 2) | 2. Limited Experience | N/A |  | N/A |
| Software Programming Methods |  | Coding | 3. Intermediate | N/A |  | N/A |
| Debugging Methods | 2. Limited Experience | N/A |  | N/A |
| Refactoring methods (Code optimization Technique 1) | 3. Intermediate | N/A |  | N/A |
| Refactoring methods (Build optimization Technique) | 2. Limited Experience | N/A |  | N/A |
| Optimization methods (Platform optimization Technique) | 2. Limited Experience | N/A |  | N/A |
| Optimization methods (Database Access optimization Techniques) | 2. Limited Experience | N/A |  | N/A |
| Software Requirement Analysis |  | Requirements Analysis (Software Requirement Specifications Development(Funtioncal Spec)) | 3. Intermediate | N/A |  | N/A |
| Requirements Analysis (Software Requirement Specifications Development(Non Funtioncal Spec)) | 3. Intermediate | N/A |  | N/A |
| Estimation (Work Breakdown Structure) | 2. Limited Experience | N/A |  | N/A |
| Estimation (Estimation Methods) | 2. Limited Experience | N/A |  | N/A |
| Software Quality Inspection |  | Testing (Testing Techniques) | 2. Limited Experience | N/A |  | N/A |
| Coding (Unit Testing) | 2. Limited Experience | N/A |  | N/A |
| Non-functional Testing (Performance Testing) | 2. Limited Experience | N/A |  | N/A |
| Non-functional Testing (Security testing) | 2. Limited Experience | N/A |  | N/A |
| Automation testing | 2. Limited Experience | N/A |  | N/A |
Back
Edit

## 2. Technology

#### IV. Skill Proficiency

##### 2. Technology

| Group | Sub-Group | Item | Member's Answer | Evidence | Assessor's Answer | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Software Technology |  | Database Technology (Database Design) | 2. Limited Experience | N/A |  | N/A |
| Database Technology (Database Languages) | 3. Intermediate | N/A |  | N/A |
| Database Technology (Database Administration) | 2. Limited Experience | N/A |  | N/A |
| Low Level Design (API Design) | 2. Limited Experience | N/A |  | N/A |
| Programming Technology (Programming Languages) | 3. Intermediate | N/A |  | N/A |
| Programming Technology (Programming Framework) | 3. Intermediate | N/A |  | N/A |
| Front-end Technology (Markup Languages (UI - HTML)) | 2. Limited Experience | N/A |  | N/A |
| Front-end Technology (UI Framework/Front-end Pattern) | 1. Fundamental awareness | N/A |  | N/A |
| Front-end Technology (State management) | 1. Fundamental awareness | N/A |  | N/A |
| Front-end Technology (CSS) | 2. Limited Experience | N/A |  | N/A |
| Front-end Technology (Build tool) | 2. Limited Experience | N/A |  | N/A |
| Front-end Technology (Testing) | 2. Limited Experience | N/A |  | N/A |
| Front-end Technology (Performance Optimization) | 2. Limited Experience | N/A |  | N/A |
| Front-end Technology (Web Accessibility) | 2. Limited Experience | N/A |  | N/A |
| Front-end Technology (SEO) | 0. No knowledge | N/A |  | N/A |
| Front-end Technology (Documentation) | 1. Fundamental awareness | N/A |  | N/A |
| Front-end Technology (Debugging and DevTools) | 2. Limited Experience | N/A |  | N/A |
| Development Tools (Integrated Development Environment) | 3. Intermediate | N/A |  | N/A |
| Deployment Tools (Deployment) | 2. Limited Experience | N/A |  | N/A |
| Development Tools (Configuration management tools) | 1. Fundamental awareness | N/A |  | N/A |
| Computer Fundamentals (Data Structure) | 2. Limited Experience | N/A |  | N/A |
| Computer Fundamentals (Algorithm) | 2. Limited Experience | N/A |  | N/A |
| Cloud Computing Technology (Cloud Foundation) | 2. Limited Experience | N/A |  | N/A |
| Cloud Computing Technology (Cloud Designing and Developing) | 1. Fundamental awareness | N/A |  | N/A |
| Cloud Computing Technology (Cloud Deployment and Security) | 1. Fundamental awareness | N/A |  | N/A |
| Cloud Computing Technology (Debugging Methods) | 0. No knowledge | N/A |  | N/A |
| Operating System (server) | 2. Limited Experience | N/A |  | N/A |
| Middleware | 2. Limited Experience | N/A |  | N/A |
Back
Edit

## 3. Soft Skill

#### IV. Skill Proficiency

##### 3. Soft Skill

| Group | Sub-Group | Item | Member's Answer | Evidence | Assessor's Answer | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Personal Skills |  | Leadership | 0. No knowledge | N/A |  | N/A |
| Communication (Effective communication) | 3. Intermediate | N/A |  | N/A |
| Management (Task & Time management) | 3. Intermediate | N/A |  | N/A |
| Problem solving | 3. Intermediate | N/A |  | N/A |
| Teamwork | 3. Intermediate | N/A |  | N/A |
| Developing Other | 2. Limited Experience | N/A |  | N/A |
| Language Skill |  | Foreign Language (Reading, Writing) | 3. General Professional Proficiency | N/A |  | N/A |
| Foreign Language (Listening, Speaking) | 2. Limited working proficiency | N/A |  | N/A |
Back
Edit

## 4. Cetification

#### IV. Skill Proficiency

##### 4. Cetification

| Group | Sub-Group | Item | Member's Answer | Evidence | Assessor's Answer | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Cetification |  | Cetification | Chưa có chứng chỉ | N/A |  | N/A |
Back
Edit

## 5. Year of Experiences

#### IV. Skill Proficiency

##### 5. Year of Experiences

| Group | Sub-Group | Item | Member's Answer | Evidence | Assessor's Answer | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Year of Experiences |  | Year of Experiences | Chưa có kinh nghiệm | N/A |  | N/A |
Back
Edit

## V. Summary

#### IV. Summary

##### 1. Overall Point

Current career path: Developer
Bảng quy đổi Job Rank - Job Title của Developer:
| Job Rank | Member Assessment | Assessor Assessment | Approver Assessment |
| --- | --- | --- | --- |
| Point | Rank | Point | Rank | Point | Rank |
| Developer | 66.94 | SE02 (2.2) | 0.00 |  | 0.00 |  |
Back
Edit

## VI. Skill Gap Analysis

#### V. Skill Gap Analysis

Developer
Rank: SE02 (2.2)
Simulated Results
| Category | Group | Sub-Group | Item | Achieved | Required forSE02 (2.2) | Gap with SE02 (2.2) | Note |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Category | Group | Sub-Group | Item | Achieved | Required forSE02 (2.2) | Gap with SE02 (2.2) | Note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Skill Proficiency |  |  |  |  |  |  |  |
Back
Edit

## VII. Assessment History

#### VI. Assessment History

| Time | User | Status | Note |
| --- | --- | --- | --- |
| No dataNo data |
Back
Edit


---

Nguồn: <https://ranking.ntq.solutions/appraisal/5930> — clone lúc 2026-12-10T04:59:30.079Z
