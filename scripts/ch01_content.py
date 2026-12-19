"""Textbook-grade Chapter 1 (ch01_fundamentals) content builder for Học viện NCKH 2027.

Every fact, number, citation, and methodological rule is synchronized 100% with:
- THUYET-MINH-2027-HO-SY-HOANG-MINH.docx (CS8b §§1–19 & Appendix)
- data/nckh_bundle.json (sec-1..sec-8, model, sampling, council)
"""
from __future__ import annotations


def build_ch01_fundamentals() -> dict:
    """Return enriched schema v2 payload for ch01_fundamentals."""
    chapter_toc = [
        {"id": "sec-context", "num": "I", "title": "Bối cảnh & Tình huống mở đầu"},
        {"id": "sec-title", "num": "II", "title": "Giải phẫu tên đề tài & QĐ 2835"},
        {"id": "sec-literature", "num": "III", "title": "Tổng quan nghiên cứu & 3 khoảng trống"},
        {"id": "sec-scope", "num": "IV", "title": "Mục tiêu, đối tượng & phạm vi"},
        {"id": "sec-concepts", "num": "V", "title": "Bản đồ 6 khái niệm nền tảng NCKH"},
        {"id": "sec-onion", "num": "VI", "title": "Củ hành nghiên cứu Saunders (6 lớp)"},
        {"id": "sec-discipline", "num": "VII", "title": "Kỷ luật phát ngôn: 5 Nên nói / Cấm nói"},
        {"id": "sec-practice", "num": "VIII", "title": "Luyện phản xạ & Tự kể 45 giây"},
    ]

    context_essay = {
        "kicker": "CS8b §11 · Tính cấp thiết năm 2027",
        "title": "Vì sao nhóm mình làm đề tài này ngay trong năm 2027?",
        "paragraphs": [
            "Nếu bước vào bất kỳ giảng đường nào của Khoa Kinh tế hôm nay, bạn sẽ thấy phần lớn sinh viên đều đã từng mở ChatGPT, Gemini hay Copilot để tìm ý tưởng, tóm tắt tài liệu, gợi ý dàn ý báo cáo hoặc chỉnh sửa câu chữ. Ở tầm vĩ mô, chuyển đổi số và năng lực trí tuệ nhân tạo đã trở thành yêu cầu chính sách rõ ràng: Nghị quyết số 57-NQ/TW (22/12/2024) đặt trọng tâm phát triển nhân lực cho chuyển đổi số quốc gia; Nghị quyết số 71-NQ/TW (22/8/2025) định hướng rèn luyện năng lực số và AI gắn với trải nghiệm nghề nghiệp; còn Miền VI trong Khung năng lực số theo Thông tư số 02/2025/TT-BGDĐT yêu cầu người học phải biết hiểu, sử dụng và đánh giá AI một cách có trách nhiệm.",
            "Tuy vậy, dùng AI thường xuyên không tự động đồng nghĩa với dùng AI có năng lực. Khi chuẩn bị một bản phân tích thị trường hay một báo cáo thực tập, sinh viên vẫn là người chịu trách nhiệm cuối cùng về số liệu, lập luận và quyết định của mình. Biết gõ một câu hỏi vào khung chat không thay thế được việc nhận diện mình đang thiếu thông tin gì, đặt câu lệnh chính xác, đối chiếu gợi ý của máy với nguồn dữ liệu gốc và tự học để thích ứng khi yêu cầu tuyển dụng thay đổi. Vì thế, thay vì mặc định rằng 'cứ dùng AI nhiều thì sẽ vững nghề nghiệp hơn', khoa học đòi hỏi chúng ta phải kiểm chứng từng thành phần năng lực xem chúng liên hệ với khả năng thích ứng nghề nghiệp ra sao.",
            "Nhìn thẳng vào thực tế tại Trường Đại học Tây Nguyên, khảo sát của Lý Ngọc Tuyên và cộng sự (2024) trên 1.115 sinh viên tốt nghiệp năm 2023 cho thấy tỷ lệ có việc làm chung đạt 87,1%, và riêng tại Khoa Kinh tế có 73,4% (210/286 người) làm đúng chuyên ngành. Con số đó rất đáng khích lệ, nhưng nó chỉ chụp lại bức ảnh sau khi sinh viên đã ra trường. Khoa Kinh tế, Bộ môn Quản trị Kinh doanh và Phòng Công tác Sinh viên vẫn chưa có dữ liệu đo lường ngay khi sinh viên K23–K25 còn ngồi trên ghế nhà trường: các bạn đang mạnh hay yếu ở kỹ năng đặt câu lệnh, tự học với AI hay kiểm chứng phản biện thông tin? Nếu thiếu dữ liệu thực chứng này, mọi buổi tập huấn kỹ năng AI cho sinh viên rất dễ dừng lại ở thao tác bấm nút bề nổi, chưa chạm đúng nhu cầu chuẩn bị trước kỳ thực tập và tốt nghiệp.",
        ],
        "source_refs": [
            {"section_id": "sec-5", "label": "Đọc nguyên văn CS8b §11 · Tính cấp thiết"},
            {"section_id": "sec-4", "label": "Xem tài liệu §10 (NQ 57, NQ 71, TT 02/2025, Lý Ngọc Tuyên 2024)"},
        ],
    }

    case_analysis = {
        "title": "Phân tích sâu tình huống hai sinh viên cùng mở ChatGPT mỗi ngày",
        "paragraphs": [
            "Nhìn bề ngoài, cả hai sinh viên QTKD trong câu chuyện mở đầu đều tốn khoảng thời gian tương đương nhau trên công cụ AI tạo sinh. Nhưng nếu bóc tách hành vi của họ dưới lăng kính học thuật của đề tài, khoảng cách hiện ra ở bốn thao tác cụ thể. Người thứ nhất chỉ sao chép đề bài dán vào khung chat rồi chép nguyên văn câu trả lời nộp bài: bạn ấy bỏ qua bước xác định vấn đề cần giải quyết, không thiết kế ngữ cảnh câu lệnh, không biến phản hồi của máy thành kiến thức của mình và cũng không kiểm chứng lại số liệu hay lập luận.",
            "Ngược lại, người thứ hai vận hành cả bốn thành phần mà thang đo GenAI-LLs (Gümüş & Kara, 2025) gọi tên: (1) xác định phần việc nào cần AI gợi ý cấu trúc và phần nào phải tự đọc số liệu gốc — đó là Phân tích nhu cầu (NA); (2) diễn đạt yêu cầu rõ ràng về bối cảnh, tiêu chí và tinh chỉnh qua nhiều lượt — đó là Kỹ năng câu lệnh và ngôn ngữ (PLS); (3) nhờ AI phản hồi bài nháp để tự nhận ra lỗ hổng và điều chỉnh kế hoạch ôn tập — đó là Tự chủ học tập với GenAI (AL); và (4) đặt câu hỏi nghi vấn, đối chiếu trích dẫn và phát hiện thiên lệch trước khi tin dùng — đó là Tư duy phản biện với GenAI (CT).",
            "Tuy nhiên, người làm khoa học tuyệt đối không dừng ở cảm giác 'chắc bạn thứ hai sẽ dễ xin việc hơn'. Thước đo kết quả của đề tài không phải số lần dùng AI hay việc đã ký hợp đồng lao động chưa, mà là Khả năng thích ứng nghề nghiệp (Career Adaptability — CA) gồm 4 nguồn lực tâm lý tự điều chỉnh (Quan tâm, Kiểm soát, Tò mò, Tự tin) đo qua 12 mục CAAS-SF. Câu hỏi nghiên cứu thực sự của nhóm là: từng thành phần NA, PLS, AL, CT liên hệ như thế nào với điểm CA của sinh viên Khoa Kinh tế ĐHTN sau khi đã kiểm soát các đặc điểm nền (giới tính, khóa, ngành và GPA hệ 4)?",
        ],
        "observations": [
            {"label": "Điều quan sát được trực tiếp", "text": "Cả hai bạn đều sử dụng GenAI hằng ngày, nhưng khác nhau ở cách chọn việc cho AI (NA), viết lệnh (PLS), tự học qua phản hồi (AL) và kiểm chứng đầu ra (CT)."},
            {"label": "Điều KHÔNG được đoán mò", "text": "Tình huống ví dụ chưa chứng minh bạn thứ hai có điểm thích ứng nghề nghiệp (CA) cao hơn, càng không chứng minh việc dùng AI 'gây ra' sự thích ứng tốt hơn. Điều đó phải đợi dữ liệu khảo sát ≥ 160 phiếu hợp lệ kiểm định."},
        ],
        "takeaway": "Ghi nhớ cốt lõi: Đề tài đo NĂNG LỰC sử dụng GenAI (4 thành phần kỹ năng) và mối liên hệ với NGUỒN LỰC THÍCH ỨNG NGHỀ NGHIỆP (CA) ngay khi sinh viên còn đang học — không đo tần suất bấm ChatGPT, không đo ý định sử dụng, và chưa đo tỷ lệ có việc làm sau tốt nghiệp.",
    }

    three_questions = [
        {
            "q": "1. Nhóm mình muốn tìm hiểu điều gì?",
            "a": "Từng thành phần năng lực sử dụng AI tạo sinh (**NA** Phân tích nhu cầu · **PLS** Câu lệnh & ngôn ngữ · **AL** Tự chủ học tập · **CT** Tư duy phản biện) liên hệ ra sao với **khả năng thích ứng nghề nghiệp (CA)** của sinh viên sau khi điều chỉnh các đặc điểm nền (giới tính, khóa học, ngành đào tạo, GPA hệ 4)?",
        },
        {
            "q": "2. Nhóm mình khảo sát ai?",
            "a": "Khung chọn mẫu gồm **1.639 SV chính quy K23–K25** (31 lớp) thuộc **08 ngành Khoa Kinh tế ĐHTN** lập trước sàng lọc. Đối tượng đủ điều kiện là sinh viên thuộc khung trên **đã từng sử dụng AI tạo sinh trong học tập** (tiêu chí thông báo qua kênh lớp & đối chiếu Phần I–III khi làm sạch), hướng tới mục tiêu **≥ 160 phiếu hợp lệ**.",
        },
        {
            "q": "3. Nhóm mình kiểm tra bằng cách nào?",
            "a": "Chuyển ngữ chuẩn hóa 28 mục thang đo (16 mục GenAI-LLs + 12 mục CAAS-SF) qua 5 bước → phỏng vấn nhận thức & thử **n = 30** trước 01/03/2027 → thu phiếu phân tầng cụm lớp 08 ngành (9 chính + tối đa 7 dự phòng) từ 01/03–01/04/2027 → phân tích trên **IBM SPSS Statistics 26.0** qua 3 chặng (Cronbach's Alpha → EFA PAF + Promax tách riêng từng thang → OLS 2 khối khám phá).",
        },
    ]

    title_anatomy = {
        "intro": "Một tên đề tài chuẩn không phải để 'nghe cho hay', mà đóng vai trò như một bản hợp đồng khóa chặt biến giải thích, biến kết quả, đối tượng và không gian nghiên cứu. Hãy giải phẫu từng cụm từ trong tên chính thức của Thuyết minh CS8b §1:",
        "segments": [
            {
                "part": "Ảnh hưởng của … đến …",
                "role": "Quan hệ nghiên cứu",
                "meaning": "Xác định hướng xem xét vai trò giải thích của nhóm biến X lên biến Y trong mô hình hồi quy OLS khám phá. Tuy nhiên, vì thu phiếu một đợt (cắt ngang), khi phát biểu kết quả chỉ kết luận 'liên hệ / giải thích thống kê', không khẳng định nhân quả tuyệt đối.",
                "diff": "Tên ban đầu trên QĐ 2835 dùng chữ 'và' (mơ hồ chiều tác động); bản CS8b chỉnh thành 'Ảnh hưởng của … đến …'.",
            },
            {
                "part": "năng lực sử dụng trí tuệ nhân tạo tạo sinh",
                "role": "Nhóm biến độc lập (X)",
                "meaning": "Không phải thái độ hay ý định dùng AI, mà là 4 thành phần năng lực hành vi cá nhân khi học tập với GenAI: NA (Phân tích nhu cầu), PLS (Kỹ năng câu lệnh & ngôn ngữ), AL (Tự chủ học tập) và CT (Tư duy phản biện), đo bằng 16 mục chọn lọc từ GenAI-LLs.",
                "diff": "Giữ nguyên khái niệm năng lực sử dụng GenAI, phân biệt dứt khoát với HĐ 2 (pháp luật bản quyền) và HĐ 3 (ý định sử dụng).",
            },
            {
                "part": "khả năng thích ứng nghề nghiệp",
                "role": "Biến phụ thuộc (Y)",
                "meaning": "Là Career Adaptability theo Lý thuyết Kiến tạo nghề nghiệp (Savickas): nguồn lực tâm lý giúp sinh viên chủ động chuẩn bị và tự điều chỉnh trước biến động nghề nghiệp (Quan tâm, Kiểm soát, Tò mò, Tự tin), đo bằng 12 mục CAAS-SF.",
                "diff": "QĐ 2835 ghi 'mức độ sẵn sàng nghề nghiệp' (Career Readiness). Nhóm đã đổi sang 'khả năng thích ứng nghề nghiệp' cho khớp chuẩn học thuật với thang CAAS-SF.",
            },
            {
                "part": "của sinh viên Khoa Kinh tế, Trường Đại học Tây Nguyên",
                "role": "Đối tượng & Không gian",
                "meaning": "Khoanh vùng rõ vào sinh viên chính quy K23–K25 thuộc 08 ngành của Khoa Kinh tế ĐHTN đã từng sử dụng GenAI trong học tập (khung 1.639 SV / 31 lớp). Không suy rộng kết quả ra toàn Trường.",
                "diff": "QĐ 2835 ghi rộng 'sinh viên Trường ĐHTN'. Thu hẹp về Khoa Kinh tế giúp mẫu phân tầng Hamilton khả thi trong 12 tháng và 15 triệu đồng.",
            },
        ],
        "cs10_rule": "Nguyên tắc trước Hội đồng: Nhóm đã nộp hồ sơ minh chứng cho Khoa theo tên mới CS8b, nhưng QĐ 2835 (18/12/2026) vẫn in tên cũ đăng ký ban đầu. Do đó tại buổi họp xét duyệt, Chủ nhiệm PHẢI chủ động xin phép Hội đồng cho trình bày theo tên mới và kính đề nghị Thư ký ghi nhận điều chỉnh này vào Biên bản họp CS10 (tuyệt đối không nói 'đã được Hội đồng duyệt tên mới rồi').",
        "source_refs": [
            {"section_id": "sec-1", "label": "Xem CS8b §1 · Tên đề tài"},
            {"section_id": "sec-7", "label": "Xem CS8b §13 · Phạm vi đối tượng"},
        ],
    }

    literature_overview = {
        "intro": "Không có nghiên cứu khoa học nào đứng trên khoảng không. Phần tổng quan trong CS8b §10 cho thấy đề tài của nhóm đứng trên vai của các công trình đi trước ở cả Việt Nam lẫn quốc tế — đồng thời chỉ ra chính xác phần việc còn bỏ ngỏ mà chưa công trình nào làm.",
        "narrative_paragraphs": [
            "Ở trong nước, các công trình gần nhất đã chứng minh mối quan tâm lớn dành cho năng lực số và AI của sinh viên kinh tế, nhưng vẫn để lại khoảng trống rõ ràng về cấu trúc đo lường và đối tượng. Nguyễn Văn Thủy (2023) khảo sát 240 cựu sinh viên khối kinh tế tại Hà Nội bằng EFA và SEM, ghi nhận năng lực số liên hệ dương với khả năng thích ứng nghề nghiệp (β = 0,242), song chỉ đo năng lực số tổng quát trên người đã tốt nghiệp. Đỗ Văn Hùng và cộng sự (2026) xây dựng thang đo năng lực AI 26 mục rất tin cậy trên 843 sinh viên tại Hà Nội (α = 0,950), nhưng mới dừng ở mức đo năng lực AI chung chứ chưa gắn với thích ứng nghề nghiệp. Trần Nam Quốc và cộng sự (2026) phân tích 151 sinh viên kinh tế – tài chính bằng OLS và PLS-SEM (hệ số chưa chuẩn hóa 0,3508), nhưng gộp năng lực AI thành một biến tổng và đo sự sẵn sàng cho công việc thay vì thích ứng nghề nghiệp. Trần Gia Huy và cộng sự (2026) bàn sâu về vận dụng GenAI ở sinh viên kinh tế nhưng là bài tổng hợp lý luận, chưa khảo sát định lượng. Riêng tại ĐHTN, Lý Ngọc Tuyên và cộng sự (2024) cung cấp bức tranh việc làm sau tốt nghiệp (87,1% toàn trường; 73,4% đúng ngành ở Khoa Kinh tế), nhưng không đo GenAI hay nguồn lực thích ứng khi sinh viên còn đang học.",
            "Ở bình diện quốc tế, cần tách rạch ròi hai nhóm tài liệu trong CS8b §10.1.2: nhóm cung cấp công cụ đo lường và nhóm cung cấp bằng chứng về mối liên hệ. Về đo lường, Ng và cộng sự (2021) đặt khung 4 khía cạnh năng lực AI chung; Savickas và Porfeli (2012) cùng Maggiori, Rossier và Savickas (2017) xác lập thang CAAS (24 mục) và bản rút gọn CAAS-SF (12 mục) đo 4 chữ C của khả năng thích ứng nghề nghiệp, đồng thời phân biệt rạch ròi Career Adaptability với Career Readiness; Gümüş và Kara (2025) công bố thang GenAI-LLs bản gốc 29 mục (α = 0,917) gồm 4 thành phần NA, PLS, AL, CT — được Peculea (2026) thử thích ứng trên 138 sinh viên kỹ thuật ở Romania (giải thích 61,30% phương sai) nhưng cách gom nhân tố lệch bản gốc nên khuyến nghị kiểm định lại trên mẫu lớn, độc lập.",
            "Về bằng chứng thực nghiệm, tổng quan hệ thống PRISMA của Reicho và cộng sự (2026) từ 538 lọc còn 206 công trình cho thấy mảng GenAI trong giáo dục và kinh doanh hiện vẫn nặng lý thuyết, thiếu dữ liệu thực nghiệm. Một số khảo sát gần đây bắt đầu lấp khoảng trống đó nhưng đều có độ vênh nhất định so với bài toán của chúng ta: Habie và cộng sự (2025, 342 SV Indonesia, β = 0,165) đo sự sẵn sàng trong nền kinh tế gig bằng CAAS điều chỉnh; Prameswari và cộng sự (2026, 250 Gen Z Indonesia, β = 0,317) xem năng lực AI là biến trung gian nhưng vẫn đo AI nói chung; Jadjuli và cộng sự (2026, 336 SV Philippines) ghi nhận hồi quy 3 thành phần năng lực AI lên sẵn sàng tuyển dụng chưa đạt ý nghĩa tổng thể (p = 0,618); Testa, Apuzzo và Pittaway (2026, 339 SV kinh tế – quản trị tại Ý) dùng thang CAAS nhưng mới đo năng lực AI chung; còn Huang (2026, 526 SV TVET có thực tập tại Đài Loan) dùng GenAI literacy tự đánh giá ở mức tổng quát chứ chưa tách riêng tác động của từng thành phần NA, PLS, AL, CT. Vì khác biệt về thang đo, đối tượng và bối cảnh, nhóm tuyệt đối không mượn kết quả của các bài trước để tuyên bố H1–H4 đã đúng sẵn.",
        ],
        "studies": [
            {"group": "Trong nước", "author": "Nguyễn Văn Thủy (2023)", "sample": "240 SV đã tốt nghiệp (Hà Nội)", "measure_find": "Năng lực số → Thích ứng nghề nghiệp (SEM, β = 0,242)", "gap": "Đo năng lực số nói chung; khảo sát người đã tốt nghiệp."},
            {"group": "Trong nước", "author": "Đỗ Văn Hùng & cs. (2026)", "sample": "843 SV (EFA 420 / CFA 423)", "measure_find": "Thang năng lực AI 26 mục (α = 0,950)", "gap": "Đo AI chung, chưa kiểm định liên hệ với thích ứng nghề nghiệp."},
            {"group": "Trong nước", "author": "Trần Nam Quốc & cs. (2026)", "sample": "151 SV kinh tế – tài chính", "measure_find": "Năng lực AI tổng hợp → Sẵn sàng công việc (OLS b = 0,3508)", "gap": "Chưa tách 4 thành phần GenAI; biến kết quả là sẵn sàng công việc."},
            {"group": "Trong nước", "author": "Lý Ngọc Tuyên & cs. (2024)", "sample": "1.115 SV tốt nghiệp ĐHTN 2023", "measure_find": "87,1% có việc làm; Khoa KT 73,4% đúng ngành", "gap": "Số liệu việc làm hậu tốt nghiệp, không đo GenAI hay CA khi đang học."},
            {"group": "Quốc tế (Thang đo)", "author": "Savickas & Porfeli (2012); Maggiori & cs. (2017)", "sample": "13 quốc gia (CAAS 24 → CAAS-SF 12)", "measure_find": "Chuẩn hóa 4 chữ C của Khả năng thích ứng nghề nghiệp", "gap": "Cơ sở thang CAAS-SF (12 mục) dùng trực tiếp trong đề tài."},
            {"group": "Quốc tế (Thang đo)", "author": "Gümüş & Kara (2025); Peculea (2026)", "sample": "GenAI-LLs (29 mục gốc, α=0,917); Romania n=138", "measure_find": "4 thành phần NA, PLS, AL, CT; Peculea ghi nhận 61,30% phương sai", "gap": "Nhóm rút gọn còn 16 mục kỹ năng cá nhân nên phải chuẩn hóa & kiểm định lại."},
            {"group": "Quốc tế (Thực nghiệm)", "author": "Testa & cs. (2026); Huang (2026)", "sample": "339 SV kinh tế Ý; 526 SV TVET Đài Loan", "measure_find": "AI/GenAI liên hệ dương với CA (qua sẵn sàng AI / tự tin công nghệ)", "gap": "Đo năng lực AI/GenAI ở mức tổng quát, chưa phân tách ảnh hưởng riêng 4 thành phần."},
        ],
        "gaps": [
            {
                "num": "Khoảng trống 1 · Công cụ đo lường",
                "claim": "Trong phạm vi tìm kiếm của nhóm, chưa có công trình trong nước nào kế thừa đồng bộ cả 4 thành phần năng lực GenAI-LLs (NA, PLS, AL, CT) kết hợp với thang CAAS-SF đo khả năng thích ứng nghề nghiệp cho sinh viên tại khu vực Tây Nguyên.",
                "response": "Đề tài chuyển ngữ xuyên văn hóa 05 bước (dịch xuôi, dịch ngược Brislin 1970, CVI Polit & Beck 2006, phỏng vấn nhận thức n = 30) bộ 16 mục GenAI-LLs + 12 mục CAAS-SF để kiểm định trên mẫu Khoa Kinh tế ĐHTN.",
            },
            {
                "num": "Khoảng trống 2 · Dữ liệu thực chứng",
                "claim": "Các nghiên cứu quốc tế khác nhau về đối tượng (kỹ thuật, gig economy, sau thực tập) và phần lớn đo AI như một biến gộp; chưa có bằng chứng thực nghiệm tách riêng ảnh hưởng của từng thành phần NA, PLS, AL, CT lên CA ở sinh viên khối kinh tế vùng Tây Nguyên.",
                "response": "Đề tài dùng hồi quy OLS 2 khối đưa 4 đặc điểm nền (giới tính, khóa, ngành, GPA hệ 4) vào Khối 1 trước, rồi mới đánh giá đóng góp riêng của NA, PLS, AL, CT ở Khối 2.",
            },
            {
                "num": "Khoảng trống 3 · Giải pháp đào tạo đặc thù",
                "claim": "Chưa có đề xuất đồng bộ gắn việc rèn luyện 4 kỹ năng GenAI cụ thể với hỗ trợ thích ứng nghề nghiệp ngay khi sinh viên đang học tại Khoa Kinh tế ĐHTN.",
                "response": "Cam kết chuyển giao 02 báo cáo thực chứng cho Khoa Kinh tế, Bộ môn QTKD và Phòng CTSV để thiết kế workshop AI và tư vấn nghề nghiệp sát thực tế.",
            },
        ],
        "source_refs": [
            {"section_id": "sec-4", "label": "Đọc toàn văn CS8b §10 · Tổng quan & 34 nguồn"},
        ],
    }

    scope_and_objectives = {
        "overall": "Đánh giá mức độ ảnh hưởng của năng lực sử dụng trí tuệ nhân tạo tạo sinh (qua 4 thành phần) đến khả năng thích ứng nghề nghiệp của sinh viên Khoa Kinh tế, Trường Đại học Tây Nguyên; từ đó đề xuất các khuyến nghị nâng cao năng lực GenAI nhằm cải thiện khả năng thích ứng nghề nghiệp trước yêu cầu thị trường lao động số.",
        "specific": [
            "Mục tiêu 1 (ND1): Góp phần hệ thống hóa cơ sở lý luận và thực tiễn về năng lực sử dụng AI tạo sinh và khả năng thích ứng nghề nghiệp của sinh viên.",
            "Mục tiêu 2 (ND2): Đánh giá thực trạng năng lực sử dụng AI tạo sinh và khả năng thích ứng nghề nghiệp của sinh viên Khoa Kinh tế, Trường Đại học Tây Nguyên.",
            "Mục tiêu 3 (ND3): Xác định mức độ ảnh hưởng của các thành phần năng lực sử dụng AI tạo sinh đến khả năng thích ứng nghề nghiệp của sinh viên Khoa Kinh tế, ĐHTN (khi đủ điều kiện đo lường và ước lượng).",
            "Mục tiêu 4 (ND4): Đề xuất các khuyến nghị nâng cao năng lực sử dụng AI tạo sinh, qua đó cải thiện khả năng thích ứng nghề nghiệp của sinh viên Khoa Kinh tế, ĐHTN.",
        ],
        "distinctions_three": [
            {"role": "Đối tượng nghiên cứu", "desc": "Mối liên hệ ảnh hưởng của năng lực sử dụng trí tuệ nhân tạo tạo sinh đến khả năng thích ứng nghề nghiệp của sinh viên Khoa Kinh tế, ĐHTN."},
            {"role": "Đối tượng khảo sát", "desc": "Sinh viên đại học chính quy khóa K23–K25 đang học tại 08 ngành Khoa Kinh tế ĐHTN và đã từng sử dụng AI tạo sinh trong học tập (khung chọn mẫu 1.639 SV / 31 lớp lập trước khi sàng lọc)."},
            {"role": "Đơn vị phân tích", "desc": "Từng cá nhân sinh viên trả lời phiếu hợp lệ. Lớp học chỉ là cụm (cluster) dùng để rút mẫu chứ không phân tích ở cấp lớp."},
        ],
        "scope_dims": [
            {"dim": "Phạm vi nội dung", "detail": "04 thành phần năng lực GenAI (NA, PLS, AL, CT — 16/29 mục GenAI-LLs) và Khả năng thích ứng nghề nghiệp (CA — 12 mục CAAS-SF), tổng cộng 28 biến quan sát Likert 5 mức + 06 câu bổ sung mô tả (Câu 29–34) + 04 nhóm biến kiểm soát (giới tính, khóa, ngành, GPA hệ 4). Không có biến trung gian hay biến điều tiết."},
            {"dim": "Phạm vi không gian", "detail": "Khoa Kinh tế, Trường Đại học Tây Nguyên (số 567 Lê Duẩn, phường Ea Kao, tỉnh Đắk Lắk), bao phủ trọn 08 ngành đào tạo: Kinh tế, Kinh tế phát triển, Quản trị kinh doanh, Kinh doanh thương mại, Tài chính – Ngân hàng, Công nghệ tài chính, Kế toán và Kinh tế nông nghiệp. Không suy rộng cho toàn Trường."},
            {"dim": "Phạm vi thời gian", "detail": "Thực hiện đề tài 12 tháng: từ tháng 01/2027 đến tháng 12/2027. Số liệu thứ cấp: giai đoạn 2023–2026. Khảo sát thử n = 30 hoàn tất trước 01/03/2027. Thu thập số liệu sơ cấp chính thức: 01/03/2027 – 01/04/2027."},
        ],
        "why_k23_k25": "Vì sao không khảo sát năm nhất K26? CS8b §13.1b nêu rõ: K23–K25 là các khóa đã có thời gian làm quen với học tập đại học và học phần chuyên ngành nên có trải nghiệm thực tế để đánh giá thích ứng nghề nghiệp. Đây là lựa chọn phạm vi nghiên cứu có chủ đích, KHÔNG phải nhận định rằng sinh viên năm nhất K26 chưa biết dùng AI tạo sinh.",
        "cleaning_rule": "Quy tắc lọc đối tượng không gây bẫy (§14.2b): Phiếu khảo sát KHÔNG đặt câu hỏi lọc ở đầu phiếu. Thay vào đó, nhóm thông báo rõ tiêu chí đối tượng ('SV K23–K25 đã từng sử dụng GenAI trong học tập') khi gửi link qua kênh từng lớp, rồi đối chiếu thông tin khóa/ngành ở Phần I cùng dữ liệu trả lời Phần II–III ở bước làm sạch để chỉ đưa các phiếu đủ điều kiện Mục 13 vào phân tích. Lưu ý không đánh đồng câu 30 ('không dùng trong 30 ngày qua') với 'chưa từng sử dụng trong học tập'.",
        "source_refs": [
            {"section_id": "sec-6", "label": "Xem CS8b §12 · Mục tiêu"},
            {"section_id": "sec-7", "label": "Xem CS8b §13 · Đối tượng & Phạm vi"},
            {"section_id": "sec-8", "label": "Xem CS8b §14.2b · Thu phiếu & chọn mẫu"},
        ],
    }

    intro = (
        "Bài 1 được biên soạn như một chương giáo trình nhập môn hoàn chỉnh: ngay cả người chưa từng làm NCKH bao giờ đọc từ đầu đến cuối vẫn nắm trọn bối cảnh, tên đề tài, tổng quan 34 nguồn, phạm vi 8 ngành và 6 khái niệm cốt lõi trước khi bước sang Bài 2."
    )

    onion_layers = [
        {
            "id": "philosophy",
            "ring": 1,
            "name": "Triết lý nghiên cứu",
            "options": "Thực chứng (Positivism) · Diễn giải · Thực dụng",
            "ours": "Thực chứng (Positivism): coi năng lực GenAI và khả năng thích ứng nghề nghiệp có thể đo lường gián tiếp bằng thang điểm chuẩn hóa trên bảng hỏi và kiểm định bằng công cụ thống kê.",
            "plain": "Tin rằng muốn trả lời câu hỏi xã hội khách quan thì phải đi thu con số đo đếm được thay vì chỉ đoán theo cảm nhận chủ quan.",
            "rationale": "Trong đề tài kinh tế – quản trị, thực chứng phù hợp khi ta cần đánh giá mức độ liên hệ trên mẫu hàng trăm sinh viên với quy tắc kiểm định lặp lại được.",
            "limit": "Đo lường tự báo cáo vẫn chịu sai lệch nhận thức chủ quan của người điền phiếu và thiên lệch phương pháp chung (CMB).",
        },
        {
            "id": "approach",
            "ring": 2,
            "name": "Cách tiếp cận lý thuyết",
            "options": "Diễn dịch (Deductive) · Quy nạp (Inductive)",
            "ours": "Diễn dịch (Deductive): đi từ hai lý thuyết nền quốc tế đã công bố (CCT của Savickas và SCCT của Lent–Brown–Hackett) → đặt 4 giả thuyết H1–H4 → thu số liệu tại Khoa Kinh tế để kiểm chứng.",
            "plain": "Không đi mò mẫm từ con số 0 rồi tự bịa lý thuyết, mà đứng trên khung lý thuyết có sẵn, đặt dự đoán có căn cứ trước rồi mới đi thu dữ liệu kiểm tra.",
            "rationale": "Cấu trúc thang CAAS-SF và GenAI-LLs đều đã có nền tảng lý thuyết rõ ràng nên cách đi diễn dịch giúp mô hình chặt chẽ và không bị lan man.",
            "limit": "CS8b dùng SCCT để lý giải kỳ vọng mối liên hệ dương chứ đề tài không kiểm định trực tiếp biến trung gian tâm lý của SCCT.",
        },
        {
            "id": "choice",
            "ring": 3,
            "name": "Lựa chọn phương pháp",
            "options": "Định lượng · Định tính · Hỗn hợp",
            "ours": "Định lượng là chủ đạo (khảo sát Likert 5 mức, mục tiêu ≥ 160 phiếu hợp lệ trên IBM SPSS Statistics 26.0), có kết hợp bước phỏng vấn nhận thức thử nghiệm trên n = 30 SV trước 01/03/2027 để rà độ rõ nghĩa của từ ngữ.",
            "plain": "Dùng con số để kiểm định giả thuyết trên quy mô 8 ngành, nhưng trước khi phát phiếu thật phải ngồi hỏi thử 30 bạn để chắc chắn câu chữ tiếng Việt không bị hiểu nhầm.",
            "rationale": "Phỏng vấn nhận thức ở bước thử nghiệm là quy trình chuẩn hóa thang đo xuyên văn hóa (Beaton và cs., 2000; Johanson & Brooks, 2010), giúp phiếu sạch nghĩa chứ KHÔNG biến đề tài thành thiết kế hỗn hợp (Mixed Methods) hai pha.",
            "limit": "30 phiếu khảo sát thử chỉ dùng rà chữ và sơ bộ độ hiểu — tuyệt đối không dùng chạy EFA và không gộp chung vào tập ≥ 160 phiếu chính.",
        },
        {
            "id": "strategy",
            "ring": 4,
            "name": "Chiến lược nghiên cứu",
            "options": "Khảo sát (Survey) · Thực nghiệm · Tình huống · Lưu trữ",
            "ours": "Khảo sát bằng bảng hỏi cấu trúc tự điền trực tuyến phát theo cụm lớp phân tầng 08 ngành (9 lớp chính + tối đa 7 lớp dự phòng theo chỉ tiêu Hamilton 160).",
            "plain": "Phát cùng một bộ câu hỏi chuẩn hóa cho các lớp sinh viên được bốc thăm đại diện từng ngành, không can thiệp hay chia lớp thí nghiệm – đối chứng.",
            "rationale": "Khảo sát phân tầng theo cụm lớp bảo đảm độ phủ đủ cả 08 ngành (từ ngành đông như Kế toán 349 SV đến ngành nhỏ như Công nghệ tài chính 51 SV) và khả thi trong 1 tháng (01/03–01/04/2027).",
            "limit": "Phụ thuộc vào tỷ lệ phản hồi của các lớp trúng thăm; nếu không đủ căn cứ xác suất đồng đều thì không phóng đại tính đại diện hay suy rộng toàn Trường.",
        },
        {
            "id": "time",
            "ring": 5,
            "name": "Khung thời gian",
            "options": "Cắt ngang (Cross-sectional) · Dọc (Longitudinal)",
            "ours": "Cắt ngang (Cross-sectional): đo đồng thời cả năng lực GenAI (X) lẫn khả năng thích ứng nghề nghiệp (Y) tại một đợt duy nhất (01/03–01/04/2027).",
            "plain": "Giống như chụp một bức ảnh toàn cảnh trong tháng 3/2027 — thấy hai biến số đi cùng nhau tại thời điểm đó chứ chưa quay phim nhiều năm để biết cái nào sinh ra cái nào.",
            "rationale": "Phù hợp quỹ thời gian 12 tháng của đề tài sinh viên (thời gian còn lại dùng để chuẩn hóa thang đo, xử lý SPSS, tổ chức hội thảo T9 và nghiệm thu T11–T12/2027).",
            "limit": "Thiết kế cắt ngang tại 1 thời điểm KHÔNG cho phép khẳng định trình tự thời gian hay quan hệ nhân quả tuyệt đối (CS8b §14.1).",
        },
        {
            "id": "technique",
            "ring": 6,
            "name": "Kỹ thuật & Phân tích",
            "options": "IBM SPSS 26.0 · Microsoft Excel · EFA (PAF + Promax) · OLS 2 khối",
            "ours": "Làm sạch và mã hóa trên Excel; phân tích trên IBM SPSS Statistics 26.0 theo 3 chặng: Cronbach's Alpha (mốc tham khảo α ≥ 0,70; CITC ≥ 0,30) → EFA tách riêng từng thang (PAF + xoay Promax + đối chiếu Horn 1965) → Hồi quy OLS 2 khối khám phá (kiểm tra VIF, đồ thị phần dư, phần dư chuẩn hóa, Cook).",
            "plain": "Kiểm tra xem câu hỏi có đáng tin và có gom đúng nhóm hay không trước, rồi mới đưa vào mô hình hồi quy tách phần ảnh hưởng nền (như GPA) ra khỏi 4 kỹ năng AI.",
            "rationale": "EFA tách riêng GenAI-LLs (16 mục → tỷ lệ 10:1 ở n=160) và CAAS-SF (12 mục → 13,3:1) giúp tránh trộn lẫn biến X và biến Y. Khi dữ liệu cụm lớp chưa đủ điều kiện suy luận độc lập, không dùng Durbin–Watson làm kiểm định chính và không báo cáo p-value/KTC 95% mặc định (§14.2d).",
            "limit": "Nếu một thành phần không tách được cấu trúc đo lường ổn định ở bước Alpha/EFA thì dừng diễn giải riêng biến đó thay vì ép chạy tiếp.",
        },
    ]

    core_lessons = [
        {
            "id": "lesson-science",
            "title": "1. Nghiên cứu khoa học (NCKH) là gì — và khác gì với 'làm bài tập nhóm'?",
            "plain": "NCKH đơn giản là cách trả lời một câu hỏi có thật bằng **quy trình minh bạch, có bằng chứng và người khác kiểm tra lại được**, không dựa vào 'em nghĩ là' hay 'nghe bạn bảo thế'.",
            "paragraphs": [
                "Nhiều sinh viên mới nghe hai chữ 'nghiên cứu khoa học' thường hình dung một thứ gì đó xa vời trong phòng thí nghiệm. Thực chất, bản chất của NCKH trong kinh tế và quản trị (theo giáo trình của GS.TS. Nguyễn Đình Thọ) là một chuỗi hành động có hệ thống: đặt ra câu hỏi rõ ràng, thu thập thông tin bằng công cụ đo chuẩn xác, phân tích bằng quy tắc thống kê công khai và chỉ kết luận đúng chừng mực mà dữ liệu cho phép.",
                "Điểm phân biệt NCKH với một bài tiểu luận thông thường nằm ở **tính kiểm chứng và tính liêm chính**. Khi viết tiểu luận, ta có thể trích vài nhận định rồi kết luận theo cảm tính. Nhưng trong NCKH cấp cơ sở, mọi con số trong báo cáo đều phải truy ngược được về từng dòng dữ liệu gốc trên Excel/SPSS, từng câu hỏi trong phụ lục tr. 21–26 và từng quy trình chọn mẫu trong Mục 14. Thậm chí nếu dữ liệu thật sau này cho thấy một giả thuyết không được ủng hộ, việc báo cáo trung thực kết quả đó vẫn là một đóng góp khoa học có giá trị.",
            ],
            "academic": "GS.TS. Nguyễn Đình Thọ (Phương pháp NCKH trong kinh doanh): NCKH là quá trình thu thập, phân tích và diễn giải thông tin một cách có hệ thống nhằm giải quyết vấn đề quản trị thực tiễn hoặc mở rộng tri thức khoa học.",
            "in_ours": "Thay vì đoán miệng 'sinh viên dùng ChatGPT giỏi thì chắc chắn tự tin đi xin việc hơn', nhóm thiết kế bảng hỏi 28 mục chuẩn hóa, lập khung chọn mẫu 1.639 SV K23–K25 ở 08 ngành, thu ≥ 160 phiếu hợp lệ và chạy quy trình 3 chặng trên IBM SPSS Statistics 26.0.",
            "distinction": {
                "left_title": "Bài tiểu luận / cảm nhận cá nhân",
                "left_text": "Chọn ví dụ thuận ý mình để chứng minh điều mình tin sẵn; không cần công bố cách lấy mẫu hay sai số.",
                "right_title": "Đề tài NCKH chuẩn mực",
                "right_text": "Công khai trước giả thuyết, thang đo, khung mẫu, cách làm sạch dữ liệu và sẵn sàng chấp nhận kết quả dù khác kỳ vọng ban đầu.",
            },
            "source_refs": [{"section_id": "sec-8", "label": "Xem CS8b §14 · Quy trình khoa học"}],
        },
        {
            "id": "lesson-type",
            "title": "2. Nghiên cứu cơ bản vs. Nghiên cứu ứng dụng (Đề tài nhóm mình thuộc loại nào?)",
            "plain": "**Nghiên cứu cơ bản** đi tìm lý thuyết hoặc quy luật mới tinh cho nhân loại. **Nghiên cứu ứng dụng** lấy lý thuyết và thang đo đã được kiểm chứng để giải quyết bài toán thực tế ngay tại một trường học hoặc doanh nghiệp cụ thể.",
            "paragraphs": [
                "Khi Hội đồng nhìn vào Mục 4 (Loại hình nghiên cứu) của Thuyết minh CS8b, câu hỏi ngầm của Thầy Cô là: 'Nhóm sinh viên này định phát minh ra lý thuyết mới hay đang vận dụng lý thuyết để soi rọi một thực trạng cụ thể?'. Đề tài của chúng ta thuộc nhóm **nghiên cứu ứng dụng**.",
                "Nói rõ hơn, nhóm không tự chế ra định nghĩa 'Thích ứng nghề nghiệp' hay tự nghĩ ra 4 chiều 'Năng lực GenAI'. Những khái niệm đó đã được Savickas (2005, 2013), Lent, Brown & Hackett (1994), Maggiori và cs. (2017) và Gümüş & Kara (2025) xây dựng công phu. Nhiệm vụ của đề tài ứng dụng là thích ứng các công cụ đó về đúng bối cảnh văn hóa – đào tạo của sinh viên Khoa Kinh tế ĐHTN năm 2027, đo xem điều gì đang diễn ra thật, rồi chuyển hóa kết quả thành 02 báo cáo khuyến nghị phục vụ Khoa, Bộ môn QTKD và Phòng CTSV.",
            ],
            "academic": "CS8b §4 & §16–18: Đề tài thuộc loại hình nghiên cứu ứng dụng định lượng cắt ngang, hướng tới chuyển giao sản phẩm thực tiễn cho cơ sở đào tạo và bộ phận hỗ trợ sinh viên.",
            "in_ours": "Kết quả nghiên cứu giúp Khoa Kinh tế biết nên ưu tiên rèn kỹ năng nào trong 4 nhóm (NA, PLS, AL, CT), đồng thời giúp Phòng CTSV xây dựng chương trình tư vấn hướng nghiệp sát với sinh viên K23–K25 trước khi tốt nghiệp.",
            "distinction": {
                "left_title": "Nghiên cứu cơ bản (Basic Research)",
                "left_text": "Xây dựng mô hình lý thuyết tổng quát mới hoặc phát minh công cụ đo lường gốc; ít gắn với quyết định hành động tức thời tại một đơn vị.",
                "right_title": "Nghiên cứu ứng dụng (Applied Research)",
                "right_text": "Vận dụng lý thuyết sẵn có vào bối cảnh ĐHTN năm 2027 để chẩn đoán thực trạng và đề xuất giải pháp quản trị đào tạo.",
            },
            "source_refs": [{"section_id": "sec-1", "label": "Xem CS8b §4 · Loại hình nghiên cứu"}],
        },
        {
            "id": "lesson-methods",
            "title": "3. Định lượng, Định tính và Hỗn hợp — Vì sao có n = 30 mà vẫn là Định lượng?",
            "plain": "**Định tính** hỏi 'như thế nào, vì sao, người học hiểu câu này ra sao' (mẫu nhỏ, kết quả là lời nói/ý nghĩa). **Định lượng** hỏi 'mức độ bao nhiêu, liên hệ mạnh cỡ nào' (phiếu hỏi mẫu lớn, kết quả là con số thống kê).",
            "paragraphs": [
                "Một bẫy rất nhiều bạn trẻ mắc phải trước Hội đồng là nghe thấy đề cương có bước 'phỏng vấn nhận thức 30 sinh viên' liền buột miệng gọi đề tài mình là 'nghiên cứu hỗn hợp (Mixed Methods)'. Cách nói đó dễ bị Thầy Cô phản biện phương pháp bắt lỗi ngay lập tức.",
                "Trong thiết kế hỗn hợp chuẩn mực, pha định tính phải trả lời một câu hỏi nghiên cứu độc lập (ví dụ phỏng vấn sâu giảng viên và nhà tuyển dụng để tìm ra các nhân tố mới). Còn ở đề tài của nhóm mình, **trục chính là định lượng** (dùng 28 mục thang đo có cấu trúc sẵn trên ≥ 160 phiếu hợp lệ để chạy Alpha, EFA và OLS). Bước phỏng vấn nhận thức + khảo sát thử n = 30 trước ngày 01/03/2027 chỉ đóng vai trò **tiền kiểm định công cụ (pre-testing)** theo Beaton và cs. (2000) và Johanson & Brooks (2010): hỏi xem sinh viên ĐHTN có vướng từ nào khó hiểu không rồi sửa lại câu chữ trước khi khóa bảng hỏi chính thức.",
            ],
            "academic": "CS8b §14.1 & §14.2b: Thiết kế khảo sát cắt ngang định lượng chủ đạo; bước phỏng vấn nhận thức trên n = 30 nhằm đánh giá độ rõ nghĩa trước khảo sát chính thức và tách khỏi mẫu phân tích ≥ 160.",
            "in_ours": "Định lượng chịu trách nhiệm kiểm định 4 giả thuyết H1–H4 trên mẫu chính ≥ 160; còn n = 30 chỉ bảo vệ chất lượng câu chữ tiếng Việt của 28 câu hỏi và tuyệt đối không chạy EFA hay gộp vào mẫu chính.",
            "distinction": {
                "left_title": "Khảo sát thử n = 30 (Pre-test)",
                "left_text": "Hoàn tất trước 01/03/2027 để dò lỗi diễn đạt tiếng Việt; KHÔNG chạy EFA, KHÔNG gộp vào 160+ phiếu chính.",
                "right_title": "Mẫu chính thức ≥ 160 phiếu",
                "right_text": "Thu từ 01/03–01/04/2027 qua 9 lớp chính (+ tối đa 7 dự phòng) để chạy Alpha, EFA tách thang và OLS 2 khối.",
            },
            "source_refs": [{"section_id": "sec-8", "label": "Xem CS8b §14.2b · Quy trình pilot n=30"}],
        },
        {
            "id": "lesson-gap",
            "title": "4. Khe hổng nghiên cứu (Research Gap) & Khác biệt với HĐ 2, HĐ 3",
            "plain": "**Khe hổng nghiên cứu** là phần câu hỏi mà các công trình trước chưa trả lời trọn vẹn — chứng minh rằng mình không sao chép lại việc người khác đã làm xong rồi.",
            "paragraphs": [
                "Một đề tài sinh viên không cần phải 'chưa từng có ai trên thế giới nhắc tới' mới có giá trị. Trong thực tế học thuật, khe hổng thường nằm ở ba chỗ: **khoảng trống về công cụ đo** (chưa tách riêng từng thành phần năng lực), **khoảng trống về bối cảnh – đối tượng** (đo ở người đã đi làm nhưng chưa đo ở sinh viên đang học tại vùng Tây Nguyên), và **khoảng trống về hàm ý thực tiễn** tại đơn vị đào tạo.",
                "Song song với khoảng trống từ tài liệu, Hội đồng 1 theo QĐ 2835/QĐ-ĐHTN năm nay còn chấm chung cụm đề tài liên quan đến AI với Hội đồng 2 và Hội đồng 3. Bạn phải nắm chắc ranh giới phân biệt: **HĐ 1 (nhóm mình, STT 9)** đo *năng lực sử dụng GenAI* (4 thành phần đã có) gắn với *khả năng thích ứng nghề nghiệp* ở *08 ngành Khoa Kinh tế*; **HĐ 2** (sv. Nguyễn Yến Nhi — không phải Dương Mai Yến Nhi của nhóm mình) xét việc dùng AI dưới góc độ *pháp luật và quyền tác giả*; còn **HĐ 3** (sv. Nguyễn Ngọc Minh Châu) đo *ý định sử dụng AI* (trước hành vi) chỉ trong *ngành Kế toán*.",
            ],
            "academic": "CS8b §10.1 & Đối chiếu QĐ 2835 (18/12/2026): Đề tài giải quyết 3 khoảng trống về đo lường kết hợp (GenAI-LLs + CAAS-SF), dữ liệu thực chứng tách 4 thành phần tại Khoa Kinh tế ĐHTN, và khuyến nghị đào tạo đặc thù.",
            "in_ours": "Gặp câu hỏi 'Sao lại làm AI nữa khi có tới 3 đề tài AI?', chỉ cần bật ra đúng 3 từ khóa: HĐ 1 = Năng lực GenAI (4 thành phần) · HĐ 2 = Pháp luật bản quyền · HĐ 3 = Ý định dùng AI.",
            "distinction": {
                "left_title": "Tránh nói sai về khoảng trống",
                "left_text": "'Chưa ai trên thế giới nghiên cứu AI và nghề nghiệp cả' → Sai sự thật, dễ bị Hội đồng bác ngay vì đã có Habie, Testa, Huang (2025–2026).",
                "right_title": "Cách nói chuẩn xác theo CS8b §10",
                "right_text": "'Trong phạm vi tìm kiếm, chưa có công trình tách riêng 4 thành phần GenAI-LLs gắn với CAAS-SF trên sinh viên đang học 08 ngành Khoa Kinh tế ĐHTN.'",
            },
            "source_refs": [{"section_id": "sec-4", "label": "Xem CS8b §10 · 3 khoảng trống học thuật"}],
        },
        {
            "id": "lesson-vars",
            "title": "5. Bản đồ biến số (X, Y, Biến kiểm soát) & Vai trò của GPA hệ 4",
            "plain": "• **Biến độc lập (X):** 4 năng lực GenAI (NA, PLS, AL, CT).\n• **Biến phụ thuộc (Y):** Khả năng thích ứng nghề nghiệp (CA).\n• **Biến kiểm soát:** Đặc điểm nền cá nhân đưa vào Khối 1 OLS (Giới tính, Khóa, Ngành, GPA hệ 4) để so sánh công bằng.",
            "paragraphs": [
                "Để không bị rối khi nhìn sơ đồ mô hình ở Bài 3, bạn hãy hình dung nghiên cứu giống như việc xem xét tác động của chế độ tập luyện (X) đến sức bền (Y). Nếu không tách yếu tố tuổi tác hay nền tảng thể lực sẵn có (biến kiểm soát), ta rất dễ nhầm công của thể lực sẵn có thành công của bài tập mới.",
                "Tương tự, trong đề tài của nhóm, một sinh viên có **GPA hệ 4** cao (ví dụ 3,75/4,0) vốn dĩ đã có thói quen tự quản trị học tập và tự tin nghề nghiệp tốt hơn trung bình. Nếu không đưa Giới tính (tham chiếu: Nữ), Khóa học (2 biến giả, tham chiếu: K23), Ngành đào tạo (các biến giả, tham chiếu: Kế toán — ngành có sĩ số lớn nhất 349 SV; ngành có < 10 phiếu đủ dữ liệu sẽ loại khỏi tập OLS chính để không gộp vào nhóm tham chiếu) và **GPA hệ 4** (biến liên tục) vào **Khối 1** trước, ta sẽ không biết 4 kỹ năng GenAI ở **Khối 2** có đóng góp *thêm* phần giải thích (ΔR²) nào thực chất hay không. Lưu ý dứt khoát: mô hình của nhóm chỉ có 1 tầng trực tiếp, **không có biến trung gian hay biến điều tiết**.",
            ],
            "academic": "CS8b §14.2c–d: Mô hình hồi quy tuyến tính bội OLS khám phá 2 khối gồm 4 biến độc lập (NA, PLS, AL, CT), 1 biến phụ thuộc (CA) và 4 nhóm biến kiểm soát ở Khối 1.",
            "in_ours": "Các biến tiềm ẩn (Latent Variables) không đo bằng 1 câu mà đo bằng 28 biến quan sát (Likert 1–5) từ Câu 1–28. Còn Câu 29–34 là 6 câu bổ sung mô tả bối cảnh sử dụng AI, KHÔNG đưa vào hệ phương trình giả thuyết H1–H4.",
            "distinction": {
                "left_title": "28 câu thang đo chính (Câu 1–28)",
                "left_text": "Câu 1–12 đo CA (CAAS-SF) đặt trước; Câu 13–28 đo NA, PLS, AL, CT (GenAI-LLs) đặt sau — dùng để kiểm định Alpha, EFA và OLS.",
                "right_title": "06 câu bổ sung cuối phiếu (Câu 29–34)",
                "right_text": "Hỏi công cụ AI, tần suất 30 ngày qua, mục đích, khó khăn và đề xuất hỗ trợ — dùng mô tả thực trạng & viết hàm ý, không phải biến X/Y.",
            },
            "source_refs": [{"section_id": "sec-8", "label": "Xem CS8b §14.2d · Thiết kế OLS 2 khối"}],
        },
        {
            "id": "lesson-hypo",
            "title": "6. Giả thuyết H1–H4, Vòng đời 7 bước NCKH & Giới hạn kết luận",
            "plain": "**Giả thuyết (H1–H4)** là dự đoán có căn cứ từ lý thuyết, tuyệt đối KHÔNG phải kết luận có sẵn. Trong buổi bảo vệ đề cương tháng 12/2026, nhóm chỉ bảo vệ quy trình đi kiểm định chúng trong năm 2027.",
            "paragraphs": [
                "Một bài nghiên cứu định lượng đầy đủ đi qua **7 bước liên hoàn**: (1) Xác định vấn đề và câu hỏi → (2) Tổng quan tài liệu & tìm khe hổng → (3) Xây dựng khung lý thuyết, mô hình & giả thuyết H1–H4 → (4) Thiết kế thang đo, chọn mẫu & pilot n = 30 → (5) Thu thập dữ liệu chính thức (01/03–01/04/2027) → (6) Làm sạch & phân tích SPSS 26.0 (T6–T8/2027) → (7) Hội thảo (T9), viết báo cáo và nghiệm thu (T11–T12/2027). Khi họp Hội đồng xét duyệt đề cương theo QĐ 2835, chúng ta đang đứng ở cuối Bước (4): mọi mũi tên H1(+) đến H4(+) đều là điều *dự kiến mang đi kiểm tra*.",
                "Quan trọng hơn nữa là **kỷ luật diễn giải kết quả trong CS8b §14.2d**. Vì dữ liệu thu tại một thời điểm (cắt ngang) và rút theo cụm lớp trong từng ngành, khi chạy OLS trên SPSS 26.0, nhóm kiểm tra độ phù hợp qua R², ΔR², hệ số hồi quy, VIF (< 5), biểu đồ phần dư theo giá trị dự báo, phần dư chuẩn hóa và khoảng cách Cook. Nhóm **không dùng kiểm định Durbin–Watson làm kiểm định chính** và khi mẫu cụm lớp chưa đủ căn cứ cho giả định độc lập sai số để suy luận, nhóm **không báo cáo p-value và khoảng tin cậy 95% theo mặc định** hay vội kết luận ý nghĩa thống kê — càng tuyệt đối không khẳng định 'GenAI gây ra tăng thích ứng nghề nghiệp'.",
            ],
            "academic": "CS8b §14.1, §14.2d & §15.2: Mọi giả thuyết H1–H4 kỳ vọng dấu dương (+) dựa trên CCT + SCCT; kết luận cuối cùng phải tuân thủ giới hạn thiết kế cắt ngang và cấu trúc cụm lớp.",
            "in_ours": "Nếu đến cuối năm 2027 một thành phần nào đó (ví dụ AL) không đạt chuẩn đo lường ở bước EFA hoặc không có liên hệ đáng kể, nhóm sẽ dừng diễn giải riêng biến đó hoặc báo cáo trung thực chứ tuyệt đối không sửa số.",
            "distinction": {
                "left_title": "Cách nghĩ sai của người mới",
                "left_text": "'Phải chạy ra cả H1, H2, H3, H4 đều đẹp (p < 0,05) thì đề tài mới đậu nghiệm thu; không thì coi như làm hỏng!'",
                "right_title": "Tư duy khoa học chuẩn Hội đồng",
                "right_text": "Kết quả trung thực chỉ ra kỹ năng nào liên hệ rõ và kỹ năng nào chưa đủ bằng chứng đều có giá trị thực tiễn ngang nhau cho Khoa Kinh tế.",
            },
            "source_refs": [
                {"section_id": "sec-8", "label": "Xem CS8b §14.2d · Kỷ luật phân tích"},
                {"section_id": "sec-9", "label": "Xem CS8b §15.2 · Bảng tiến độ 12 tháng"},
            ],
        },
    ]

    lifecycle_steps = [
        {"step": "1", "name": "Chọn vấn đề", "when": "T12/2026", "detail": "Chốt câu hỏi nghiên cứu & tên đề tài CS8b."},
        {"step": "2", "name": "Tổng quan & Gap", "when": "T12/2026", "detail": "Rà 34 nguồn trong/ngoài nước, khóa 3 khoảng trống."},
        {"step": "3", "name": "Mô hình & H1–H4", "when": "T12/2026", "detail": "Gắn CCT + SCCT, 4 biến X → CA, kiểm soát Khối 1."},
        {"step": "4", "name": "Thang đo & Mẫu", "when": "T1–T2/2027", "detail": "Chuyển ngữ 5 bước, pilot n = 30 xong trước 01/03."},
        {"step": "5", "name": "Thu phiếu chính", "when": "01/03–01/04", "detail": "9 lớp chính (+ tối đa 7 dự phòng), mục tiêu ≥ 160."},
        {"step": "6", "name": "SPSS 26.0 (3 chặng)", "when": "T6–T8/2027", "detail": "Làm sạch Excel → Alpha → EFA tách thang → OLS 2 khối."},
        {"step": "7", "name": "Hội thảo & Nghiệm thu", "when": "T9–T12/2027", "detail": "Hội thảo T9 → 2 báo cáo → Nghiệm thu T11–T12."},
    ]

    speaking_discipline = [
        {
            "id": "sd1",
            "topic": "1. Nhân quả vs. Liên hệ thống kê",
            "say": "Đề tài xem xét mối liên hệ và mức độ giải thích thống kê (R², ΔR²) của 4 thành phần năng lực GenAI đối với khả năng thích ứng nghề nghiệp sau khi kiểm soát đặc điểm nền.",
            "avoid": "Đề tài chứng minh năng lực dùng ChatGPT làm tăng / gây ra khả năng thích ứng nghề nghiệp.",
            "why": "Thiết kế cắt ngang đo X và Y tại cùng 1 thời điểm (01/03–01/04/2027) nên không xác định được trình tự thời gian hay quan hệ nhân quả (CS8b §14.1).",
            "source_ref": {"section_id": "sec-8", "label": "CS8b §14.1"},
        },
        {
            "id": "sd2",
            "topic": "2. Khái niệm kết quả CAAS-SF",
            "say": "Biến phụ thuộc CA đo khả năng thích ứng nghề nghiệp — 4 nguồn lực tâm lý tự điều chỉnh (Quan tâm, Kiểm soát, Tò mò, Tự tin) của sinh viên khi còn đang học.",
            "avoid": "Biến Y đo tỷ lệ sinh viên xin được việc làm hay mức độ sẵn sàng nghề nghiệp.",
            "why": "Tên CS8b đã chỉnh từ 'sẵn sàng nghề nghiệp' sang 'khả năng thích ứng nghề nghiệp' cho đúng bản chất thang CAAS-SF (Savickas & Porfeli, 2012; Maggiori và cs., 2017).",
            "source_ref": {"section_id": "sec-4", "label": "CS8b §10.1.2"},
        },
        {
            "id": "sd3",
            "topic": "3. Con số 1.639 vs. ≥ 160 vs. n = 30",
            "say": "1.639 SV (31 lớp, 08 ngành K23–K25) là khung chọn mẫu trước sàng lọc; nhóm phân bổ Hamilton 160 chỉ tiêu qua phương án rút cụm 9 lớp chính (+ tối đa 7 dự phòng) để hướng tới ≥ 160 phiếu hợp lệ; còn n = 30 phiếu thử tách riêng hoàn toàn.",
            "avoid": "Nhóm em khảo sát 1.639 sinh viên đã dùng AI, hoặc cộng gộp 30 phiếu thử vào cho đủ 190 phiếu.",
            "why": "Nhầm khung chọn mẫu với cỡ mẫu, hoặc gộp phiếu thử nghiệm làm sai lệch hoàn toàn thiết kế mẫu ở Mục 13 và 14.2b.",
            "source_ref": {"section_id": "sec-7", "label": "CS8b §13–14"},
        },
        {
            "id": "sd4",
            "topic": "4. Điều kiện lọc trên bảng hỏi",
            "say": "Bảng hỏi không đặt câu lọc ở đầu phiếu; nhóm thông báo rõ tiêu chí đối tượng qua kênh lớp khi gửi phiếu và đối chiếu Phần I (khóa, ngành) cùng dữ liệu Phần II–III ở bước làm sạch.",
            "avoid": "Câu đầu tiên của bảng hỏi là câu lọc 'Bạn đã từng dùng AI tạo sinh chưa? Nếu chưa thì dừng'.",
            "why": "Bản CS8b chốt ngày 19/12 (§14.2b) không dùng câu lọc đầu phiếu; đồng thời không đồng nhất Câu 30 ('tần suất 30 ngày qua') với tiêu chí 'đã từng dùng trong học tập'.",
            "source_ref": {"section_id": "sec-8", "label": "CS8b §14.2b"},
        },
        {
            "id": "sd5",
            "topic": "5. Kiểm định OLS, DW & p-value",
            "say": "Nhóm dùng IBM SPSS Statistics 26.0, kiểm tra VIF, đồ thị phần dư, phần dư chuẩn hóa và khoảng cách Cook. Do mẫu rút theo cụm lớp, không dùng Durbin–Watson làm kiểm định chính và không báo cáo p-value / KTC 95% mặc định nếu chưa đủ điều kiện suy luận.",
            "avoid": "Cứ đủ 160 phiếu và Durbin–Watson nằm trong khoảng 1,5–2,5 là đương nhiên đọc p-value (Sig. < 0,05) để kết luận.",
            "why": "CS8b §14.2d quy định rõ kỷ luật phân tích dữ liệu cụm lớp cắt ngang để không suy diễn thống kê quá mức cho phép.",
            "source_ref": {"section_id": "sec-8", "label": "CS8b §14.2d"},
        },
    ]

    practice_scenarios = [
        {
            "id": "p1",
            "title": "Tình huống 1 · Chủ tịch Hội đồng hỏi ngay phút đầu: 'Tên trên Thuyết minh sao khác Quyết định 2835?'",
            "seconds": 30,
            "prompt": "Em hãy tự nói thử trong 30 giây giải thích vì sao đổi 3 chỗ so với QĐ 2835 và chốt thủ tục pháp lý thế nào.",
            "hint": "Nhịp 3 bước: Thừa nhận 3 điểm chỉnh (quan hệ / biến Y thích ứng / phạm vi Khoa KT) → Nêu hồ sơ Khoa đã dùng tên mới → Xin ghi nhận Biên bản CS10.",
            "model_answer": "Dạ thưa Thầy Chủ tịch và Quý Thầy Cô, theo hướng dẫn chuyên môn của Giảng viên hướng dẫn, nhóm em chỉnh 3 điểm cho chuẩn thang đo và khả thi trong 12 tháng: đổi chữ 'và' thành 'Ảnh hưởng… đến', chuẩn hóa biến kết quả thành 'khả năng thích ứng nghề nghiệp' cho đúng thang CAAS-SF, và thu hẹp phạm vi về sinh viên Khoa Kinh tế ĐHTN. Hồ sơ minh chứng nộp Khoa đã dùng tên mới; kính xin Hội đồng cho phép em trình bày theo tên CS8b và ghi nhận điều chỉnh vào Biên bản họp CS10 ạ.",
            "source_ref": {"section_id": "sec-1", "label": "CS8b §1 · QĐ 2835"},
        },
        {
            "id": "p2",
            "title": "Tình huống 2 · Thành viên Hội đồng hỏi: 'Sao thu được 30 phiếu thử rồi không cộng thẳng vào 160 phiếu cho nhàn?'",
            "seconds": 25,
            "prompt": "Thử trả lời nhanh vì sao 30 phiếu thử trước 01/03/2027 phải tách 100% khỏi mẫu chính ≥ 160.",
            "hint": "Trả lời thẳng: Không gộp → Căn cứ: mục đích n=30 là phỏng vấn nhận thức sửa chữ nên phiếu thử có thể dùng bản câu chữ chưa khóa → Giới hạn: gộp vào sẽ làm bẩn mẫu chính thức.",
            "model_answer": "Dạ tuyệt đối không gộp ạ. Theo Mục 14.2b, 30 phiếu khảo sát thử trước 01/03/2027 chỉ phục vụ phỏng vấn nhận thức để chỉnh lại từ ngữ gây hiểu nhầm trước khi khóa bảng hỏi. Vì phiếu thử và phiếu chính có thể khác nhau ở câu chữ hiệu chỉnh và không nằm trong lượt rút cụm lớp chính thức, nhóm tách riêng 100% và không dùng n = 30 để chạy EFA ạ.",
            "source_ref": {"section_id": "sec-8", "label": "CS8b §14.2b"},
        },
        {
            "id": "p3",
            "title": "Tình huống 3 · Người rà phiếu hỏi: 'Thấy Câu 30 ghi không dùng AI trong 30 ngày qua — vậy có loại phiếu đó không?'",
            "seconds": 25,
            "prompt": "Bạn sẽ phân biệt thế nào giữa tiêu chí đủ điều kiện ở Mục 13 và Câu 30 ở cuối phiếu?",
            "hint": "Điều kiện Mục 13 là 'đã từng dùng GenAI trong học tập'; Câu 30 chỉ đo tần suất trong 30 ngày gần nhất.",
            "model_answer": "Dạ không tự động loại vì Câu 30 ạ. Điều kiện ở Mục 13 là sinh viên đã từng sử dụng AI tạo sinh trong học tập (được thông báo rõ qua kênh lớp và đối chiếu Phần I–III khi làm sạch). Còn Câu 30 chỉ ghi nhận tần suất sử dụng trong 30 ngày gần nhất để mô tả thêm bối cảnh; một bạn từng dùng AI ở học kỳ trước nhưng tháng gần đây ít dùng vẫn có thể thuộc đối tượng đủ điều kiện nếu phần trả lời hợp lệ ạ.",
            "source_ref": {"section_id": "sec-7", "label": "CS8b §13 & §14.2b"},
        },
        {
            "id": "p4",
            "title": "Tình huống 4 · Người đọc SPSS hỏi: 'Phần mềm xuất sẵn cột Sig. (p-value) và Durbin–Watson, sao đề cương lại bảo không báo mặc định?'",
            "seconds": 35,
            "prompt": "Tự diễn đạt lại kỷ luật thống kê ở CS8b §14.2d bằng ngôn ngữ dễ hiểu mà vẫn chặt chẽ.",
            "hint": "Trả lời thẳng: Phần mềm luôn in sẵn mọi số, nhưng mẫu rút theo cụm lớp cắt ngang không thỏa giả định độc lập sai số của DW hay suy luận p-value mặc định.",
            "model_answer": "Dạ thưa Thầy/Cô, SPSS luôn tự xuất cột Sig. và có tùy chọn Durbin–Watson, nhưng về mặt thống kê, dữ liệu cắt ngang rút theo cụm lớp học không có thứ tự thời gian (nên không dùng DW làm kiểm định chính) và sai số trong cùng lớp học có thể không độc lập hoàn toàn. Theo CS8b §14.2d, khi chưa đủ căn cứ cho giả định độc lập để suy luận, nhóm ưu tiên báo cáo R², ΔR², hệ số hồi quy, VIF, phần dư chuẩn hóa và khoảng cách Cook ở mức khám phá chứ không mặc định báo p-value hay kết luận ý nghĩa thống kê ạ.",
            "source_ref": {"section_id": "sec-8", "label": "CS8b §14.2d"},
        },
    ]

    return {
        "schema_version": 2,
        "intro": intro,
        "chapter_toc": chapter_toc,
        "context_essay": context_essay,
        "case_analysis": case_analysis,
        "three_questions": three_questions,
        "title_anatomy": title_anatomy,
        "literature_overview": literature_overview,
        "scope_and_objectives": scope_and_objectives,
        "onion_layers": onion_layers,
        "core_lessons": core_lessons,
        "lifecycle_steps": lifecycle_steps,
        "speaking_discipline": speaking_discipline,
        "practice_scenarios": practice_scenarios,
    }


def build_ch1_visual_core() -> dict:
    """Return compact visual-first payload for Chapter 1 Tab 1 (Học tinh gọn · Trực quan)."""
    return {
        "schema_version": 1,
        "review_minutes": 11,
        "kpis": [
            {
                "id": "frame",
                "icon": "assets/icons/ico_kpi_frame.png",
                "label": "Khung chọn mẫu",
                "value": "1.639 SV · 31 lớp · 8 ngành",
                "qualifier": "K23–K25 Khoa Kinh tế ĐHTN (lập trước sàng lọc)",
                "deep": {
                    "title": "Khung chọn mẫu 1.639 SV · 31 lớp · 8 ngành (CS8b §13)",
                    "bullets": [
                        "**3 khái niệm tách bạch:** Đối tượng NC là mối liên hệ GenAI → CA · Đối tượng khảo sát là SV chính quy K23–K25 thuộc 8 ngành đã từng dùng GenAI · Đơn vị phân tích là từng cá nhân SV (lớp học chỉ là cụm rút mẫu).",
                        "**Vì sao chọn K23–K25 mà không lấy K26?** K23–K25 đã có thời gian học chuyên ngành nên có trải nghiệm để đánh giá thích ứng nghề nghiệp — đây là lựa chọn phạm vi có chủ đích, KHÔNG phải nhận định K26 chưa biết dùng AI.",
                        "**Giới hạn không gian:** Toàn bộ 08 ngành thuộc Khoa Kinh tế, Trường ĐHTN; không suy rộng kết quả ra toàn Trường.",
                    ],
                    "show_sampling_table": True,
                    "trap": "Không nói 'khảo sát 1.639 SV đã dùng AI' — 1.639 là khung chọn mẫu lập trước sàng lọc.",
                    "book_sec": "sec-scope",
                    "source_refs": [{"section_id": "sec-7", "label": "CS8b §13 · Đối tượng & Phạm vi"}],
                },
            },
            {
                "id": "sample",
                "icon": "assets/icons/ico_kpi_sample.png",
                "label": "Cỡ mẫu mục tiêu",
                "value": "≥ 160 phiếu hợp lệ",
                "qualifier": "Tách riêng n = 30 pilot trước 01/03 (không gộp)",
                "deep": {
                    "title": "Cỡ mẫu mục tiêu ≥ 160 & Pilot n = 30 tách riêng (CS8b §14.2b)",
                    "bullets": [
                        "**Phân tầng cụm Hamilton n = 160:** Chia chỉ tiêu theo tỷ trọng sĩ số 8 ngành, rút cụm **9 lớp chính + tối đa 7 lớp dự phòng** (thu chính thức 01/03–01/04/2027).",
                        "**Tỷ lệ biến quan sát đạt chuẩn EFA:** 16 mục GenAI-LLs → **10:1**, 12 mục CAAS-SF → **13,3:1** ở mức n = 160.",
                        "**Pilot n = 30 tách riêng:** Hoàn tất trước 01/03/2027 để phỏng vấn nhận thức rà chữ; tách 100% khỏi mẫu chính và **KHÔNG chạy EFA**.",
                        "**Không câu lọc đầu phiếu:** Thông báo tiêu chí qua kênh lớp, đối chiếu Phần I–III khi làm sạch; Câu 30 (tần suất 30 ngày) không thay tiêu chí đã từng dùng.",
                    ],
                    "trap": "Tuyệt đối không cộng gộp 30 phiếu thử vào 160 phiếu chính thành 190.",
                    "book_sec": "sec-scope",
                    "source_refs": [{"section_id": "sec-8", "label": "CS8b §14.2b · Chọn mẫu & Làm sạch"}],
                },
            },
            {
                "id": "scale",
                "icon": "assets/icons/ico_kpi_scale.png",
                "label": "Bộ công cụ đo",
                "value": "28 mục + 6 câu bổ sung",
                "qualifier": "12 CAAS-SF + 16 GenAI-LLs; Câu 29–34 mô tả",
                "deep": {
                    "title": "Cấu trúc bảng hỏi: 28 mục thang đo + 6 câu bổ sung (CS8b §14.2a)",
                    "bullets": [
                        "**28 mục chính (Likert 5 mức):** Câu 1–12 đo **CA (CAAS-SF, 4 chữ C)** đặt trước; Câu 13–28 đo 4 thành phần **GenAI-LLs (NA, PLS, AL, CT — mỗi chiều 4 mục)** chọn lọc từ 29 mục gốc đặt sau.",
                        "**06 câu bổ sung (Câu 29–34):** Hỏi công cụ AI, tần suất 30 ngày qua, mục đích, khó khăn và đề xuất hỗ trợ để mô tả bối cảnh — **KHÔNG đưa vào phương trình H1–H4**.",
                        "**Chuyển ngữ xuyên văn hóa 5 bước:** Dịch xuôi → dịch ngược (Brislin, 1970) → CVI (Polit & Beck, 2006) → phỏng vấn nhận thức & pilot n = 30.",
                    ],
                    "trap": "Không nhầm 6 câu bổ sung cuối phiếu thành biến độc lập hay biến trung gian.",
                    "book_sec": "sec-concepts",
                    "source_refs": [{"section_id": "sec-14", "label": "Phụ lục · Bảng câu hỏi (tr. 21–26)"}],
                },
            },
            {
                "id": "budget",
                "icon": "assets/icons/ico_kpi_budget.png",
                "label": "Quy mô & Sản phẩm",
                "value": "12 tháng · 15 triệu · 2 báo cáo",
                "qualifier": "T01–T12/2027 · 100% nguồn Trường (Mẫu 3b)",
                "deep": {
                    "title": "Tiến độ 12 tháng · Dự toán 15 triệu · 02 báo cáo (CS8b §15–19)",
                    "bullets": [
                        "**Tiến độ 12 tháng (T01–T12/2027):** T1–T2 chuẩn hóa & pilot n = 30 · 01/03–01/04 thu phiếu · T6–T8 SPSS 26.0 · T9 hội thảo · T11–T12 nghiệm thu.",
                        "**Kinh phí khóa cứng 15.000.000 đ:** 100% nguồn ngân sách Trường ĐHTN, điều chỉnh theo chuẩn **Mẫu 3b / CS10** (VPP ≤ 2%, QLC ≤ 5%).",
                        "**02 báo cáo tách đúng đầu mối:** **01 Báo cáo tổng kết + hồ sơ lưu trữ** nộp Nhà trường (không bàn giao định danh) · **01 Báo cáo khuyến nghị** bàn giao Khoa Kinh tế, gửi Phòng CTSV & Nhà trường tham khảo (Bộ môn QTKD tham khảo kết quả tổng hợp trong giảng dạy).",
                    ],
                    "trap": "Không nói cả hai báo cáo đều giao cho cả 3 đơn vị, và không bàn giao thông tin định danh người trả lời.",
                    "book_sec": "sec-literature",
                    "source_refs": [
                        {"section_id": "sec-10", "label": "CS8b §16 · Sản phẩm"},
                        {"section_id": "sec-11", "label": "CS8b §17 · Chuyển giao"},
                        {"section_id": "sec-13", "label": "CS8b §19 · Dự toán 15 triệu"},
                    ],
                },
            },
        ],
        "story": {
            "image": "assets/img/s01_hero_editorial.png",
            "alt": "Minh họa hai sinh viên QTKD sử dụng GenAI khác nhau mỗi ngày",
            "setup": "Cùng mở ChatGPT mỗi ngày, khác biệt nằm ở 4 năng lực hành vi (NA, PLS, AL, CT) chứ không phải số phút bấm máy:",
            "examples": [
                {
                    "id": "NA",
                    "name": "Phân tích nhu cầu",
                    "icon": "assets/icons/ico_na.png",
                    "items": "4 mục GenAI-LLs",
                    "sv1": "Dán thẳng đề bài vào khung chat, không phân biệt phần nào cần tự đọc số liệu gốc.",
                    "sv2": "Xác định rõ phần nào cần AI gợi ý cấu trúc và phần nào phải tự kiểm chứng số liệu gốc.",
                },
                {
                    "id": "PLS",
                    "name": "Câu lệnh & Ngôn ngữ",
                    "icon": "assets/icons/ico_pls.png",
                    "items": "4 mục GenAI-LLs",
                    "sv1": "Gõ một câu cụt lủn ('viết cho tôi báo cáo') rồi dừng ngay ở kết quả đầu tiên.",
                    "sv2": "Nêu rõ bối cảnh, tiêu chí, định dạng đầu ra và tinh chỉnh câu lệnh qua nhiều lượt.",
                },
                {
                    "id": "AL",
                    "name": "Tự chủ học tập",
                    "icon": "assets/icons/ico_al.png",
                    "items": "4 mục GenAI-LLs",
                    "sv1": "Chép nguyên văn bài máy trả lời để nộp cho xong, không rút ra kiến thức mới.",
                    "sv2": "Nhờ AI phản hồi bản nháp tự viết để tự nhận ra lỗ hổng và điều chỉnh kế hoạch ôn tập.",
                },
                {
                    "id": "CT",
                    "name": "Tư duy phản biện",
                    "icon": "assets/icons/ico_ct.png",
                    "items": "4 mục GenAI-LLs",
                    "sv1": "Tin tuyệt đối mọi trích dẫn và con số do AI sinh ra mà không kiểm tra lại.",
                    "sv2": "Đặt nghi vấn, kiểm tra chéo nguồn gốc và phát hiện thiên lệch trước khi sử dụng.",
                },
            ],
            "ca_guardrail": "CA (Khả năng thích ứng nghề nghiệp — 4 chữ C) là biến cần đo bằng 12 mục CAAS-SF, KHÔNG phải kết quả đã chứng minh sẵn từ câu chuyện.",
            "source_refs": [{"section_id": "sec-5", "label": "CS8b §11 · Tính cấp thiết"}],
        },
        "title_check": {
            "official_cs8b": "Ảnh hưởng của năng lực sử dụng trí tuệ nhân tạo tạo sinh đến khả năng thích ứng nghề nghiệp của sinh viên Khoa Kinh tế, Trường Đại học Tây Nguyên",
            "old_qd": "Năng lực sử dụng trí tuệ nhân tạo tạo sinh và mức độ sẵn sàng nghề nghiệp của sinh viên Trường Đại học Tây Nguyên",
            "segments": [
                {
                    "id": "rel",
                    "label": "1. Quan hệ",
                    "changed": True,
                    "qd2835": "… và … (mơ hồ chiều tác động)",
                    "cs8b": "Ảnh hưởng của … đến …",
                    "why": "Khóa chiều kiểm định X → Y trong OLS khám phá; vì thu cắt ngang nên chỉ kết luận liên hệ thống kê, không nhân quả.",
                },
                {
                    "id": "x",
                    "label": "2. Biến X",
                    "changed": False,
                    "qd2835": "năng lực sử dụng trí tuệ nhân tạo tạo sinh",
                    "cs8b": "năng lực sử dụng trí tuệ nhân tạo tạo sinh (Giữ nguyên)",
                    "why": "Đo 4 năng lực hành vi (NA, PLS, AL, CT · 16 mục), tách hẳn pháp luật bản quyền (HĐ 2) và ý định dùng (HĐ 3).",
                },
                {
                    "id": "y",
                    "label": "3. Biến Y",
                    "changed": True,
                    "qd2835": "mức độ sẵn sàng nghề nghiệp",
                    "cs8b": "khả năng thích ứng nghề nghiệp",
                    "why": "Khớp chuẩn khái niệm Career Adaptability (4 chữ C) của thang đo quốc tế CAAS-SF (12 mục).",
                },
                {
                    "id": "scope",
                    "label": "4. Phạm vi",
                    "changed": True,
                    "qd2835": "sinh viên Trường ĐHTN",
                    "cs8b": "sinh viên Khoa Kinh tế, Trường ĐHTN",
                    "why": "Thu hẹp về 08 ngành Khoa Kinh tế (1.639 SV K23–K25) để mẫu phân tầng khả thi trong 12 tháng & 15 triệu.",
                },
            ],
            "cs10": "Tại họp xét duyệt, Chủ nhiệm chủ động xin phép Hội đồng trình bày theo tên mới CS8b và kính đề nghị Thư ký ghi nhận vào Biên bản họp CS10 (không nói tên mới đã được duyệt).",
            "councils": [
                {
                    "id": "h1",
                    "label": "HĐ 1 (Nhóm mình)",
                    "focus": "Đo năng lực GenAI (4 thành phần) → CA ở 08 ngành Khoa KT.",
                },
                {
                    "id": "h2",
                    "label": "HĐ 2 (Nguyễn Yến Nhi*)",
                    "focus": "Pháp luật & quyền tác giả (*không phải Dương Mai Yến Nhi).",
                },
                {
                    "id": "h3",
                    "label": "HĐ 3 (Nguyễn Ngọc Minh Châu)",
                    "focus": "Ý định sử dụng AI (trước hành vi), chỉ trong ngành Kế toán.",
                },
            ],
            "source_refs": [
                {"section_id": "sec-1", "label": "CS8b §1 · Tên đề tài"},
                {"section_id": "sec-7", "label": "CS8b §13 · Phạm vi"},
            ],
        },
        "gaps": [
            {
                "id": "g1",
                "label": "1. Công cụ đo lường",
                "gap": "Chưa có nghiên cứu trong nước ghép đủ 4 thành phần GenAI-LLs + CAAS-SF ở Tây Nguyên.",
                "response": "Chuyển ngữ 5 bước (dịch xuôi/ngược, CVI, phỏng vấn nhận thức n = 30) 16 mục GenAI-LLs + 12 mục CAAS-SF.",
                "source_refs": [{"section_id": "sec-4", "label": "CS8b §10 · Tổng quan"}],
            },
            {
                "id": "g2",
                "label": "2. Dữ liệu thực chứng",
                "gap": "Bài trước thường gộp AI làm 1 biến hoặc khảo sát ngành kỹ thuật / cựu sinh viên.",
                "response": "OLS 2 khối tách đóng góp riêng của NA, PLS, AL, CT sau khi kiểm soát GPA hệ 4, Giới, Khóa, Ngành.",
                "source_refs": [{"section_id": "sec-8", "label": "CS8b §14.2d · OLS 2 khối"}],
            },
            {
                "id": "g3",
                "label": "3. Giải pháp đào tạo",
                "gap": "Khoa chưa có số liệu đo ngay khi SV K23–K25 đang học để thiết kế tập huấn sát nhu cầu.",
                "response": "Hoàn thành 02 báo cáo thực chứng; trong đó báo cáo khuyến nghị bàn giao Khoa Kinh tế, gửi Phòng CTSV tham khảo.",
                "source_refs": [
                    {"section_id": "sec-10", "label": "CS8b §16 · Sản phẩm"},
                    {"section_id": "sec-11", "label": "CS8b §17 · Chuyển giao"},
                ],
            },
        ],
        "reports": {
            "image": "assets/img/s13_two_reports_editorial.png",
            "alt": "Hai báo cáo sản phẩm của đề tài NCKH 2027",
            "outputs": [
                {
                    "id": "r1",
                    "label": "01 Báo cáo tổng kết đề tài & hồ sơ lưu trữ",
                    "recipient_note": "Nộp Nhà trường khi nghiệm thu (kết quả 4 nội dung & giới hạn; không bàn giao định danh người trả lời).",
                },
                {
                    "id": "r2",
                    "label": "01 Báo cáo khuyến nghị bồi dưỡng GenAI & CA",
                    "recipient_note": "Bàn giao Khoa Kinh tế, gửi Phòng CTSV & Nhà trường tham khảo; Bộ môn QTKD tham khảo kết quả tổng hợp trong giảng dạy.",
                },
            ],
        },
        "model": {
            "x": [
                {"id": "NA", "label": "Phân tích nhu cầu", "icon": "assets/icons/ico_na.png"},
                {"id": "PLS", "label": "Câu lệnh & Ngôn ngữ", "icon": "assets/icons/ico_pls.png"},
                {"id": "AL", "label": "Tự chủ học tập", "icon": "assets/icons/ico_al.png"},
                {"id": "CT", "label": "Tư duy phản biện", "icon": "assets/icons/ico_ct.png"},
            ],
            "y": {
                "id": "CA",
                "label": "Khả năng thích ứng nghề nghiệp",
                "items": "12 mục CAAS-SF",
                "icon": "assets/icons/ico_ca.png",
                "four_c": [
                    {"en": "Concern", "vi": "Quan tâm"},
                    {"en": "Control", "vi": "Kiểm soát"},
                    {"en": "Curiosity", "vi": "Tò mò"},
                    {"en": "Confidence", "vi": "Tự tin"},
                ],
            },
            "controls": [
                {"id": "gender", "label": "Giới tính (Nữ = 0)"},
                {"id": "cohort", "label": "Khóa (K23 = 0)"},
                {"id": "major", "label": "Ngành (Kế toán = 0*)"},
                {"id": "gpa", "label": "GPA hệ 4 (liên tục)"},
            ],
            "control_note": "*Ngành < 10 phiếu đủ dữ liệu loại khỏi OLS chính, không gộp vào nhóm tham chiếu. Câu 29–34 chỉ mô tả bối cảnh.",
            "guardrail": "Mô hình 1 tầng trực tiếp — KHÔNG biến trung gian, KHÔNG biến điều tiết. Mũi tên biểu thị liên hệ thống kê, không khẳng định nhân quả.",
            "source_refs": [{"section_id": "sec-8", "label": "CS8b §14.2c–d · Thiết kế phân tích"}],
        },
        "timeline": [
            {
                "id": "t1",
                "when": "Trước 01/03/2027",
                "label": "Pilot & Khóa phiếu",
                "detail": "Phỏng vấn nhận thức & thử n = 30 SV rà câu chữ; tách 100% khỏi mẫu chính ≥ 160 và không chạy EFA.",
                "deep": {
                    "title": "Mốc 1 · Chuẩn hóa thang đo & Pilot n = 30 (T1–T2/2027)",
                    "bullets": [
                        "Dịch xuôi – dịch ngược (Brislin, 1970) và đánh giá chuyên gia CVI (Polit & Beck, 2006) trên 28 mục gốc.",
                        "Phỏng vấn nhận thức & khảo sát thử n = 30 SV xong trước 01/03/2027 để sửa câu khó hiểu trước khi khóa biểu mẫu.",
                        "Tách riêng 100% khỏi mẫu chính ≥ 160: không chạy EFA và không gộp chung.",
                    ],
                    "say_tip": "“30 phiếu thử chỉ để rà câu chữ tiếng Việt trước ngày 01/03, không gộp vào 160 phiếu chính và không dùng chạy EFA ạ.”",
                    "source_refs": [{"section_id": "sec-8", "label": "CS8b §14.2b · Quy trình pilot"}],
                },
            },
            {
                "id": "t2",
                "when": "01/03 – 01/04/2027",
                "label": "Thu mẫu 8 ngành",
                "detail": "Rút cụm phân tầng Hamilton: 9 lớp chính + tối đa 7 dự phòng; KHÔNG câu lọc đầu phiếu (đối chiếu Phần I–III; Câu 30 không thay tiêu chí đã từng dùng).",
                "deep": {
                    "title": "Mốc 2 · Thu thập số liệu chính thức (01/03 – 01/04/2027)",
                    "bullets": [
                        "Rút cụm lớp phân tầng 08 ngành từ khung 1.639 SV / 31 lớp: **9 lớp chính** (+ tối đa **7 lớp dự phòng** nếu thiếu chỉ tiêu).",
                        "KHÔNG đặt câu lọc ở đầu phiếu; thông báo rõ tiêu chí qua kênh lớp và đối chiếu Phần I–III ở bước làm sạch.",
                        "Không đồng nhất Câu 30 ('tần suất 30 ngày qua') với tiêu chí 'đã từng sử dụng GenAI trong học tập'.",
                    ],
                    "say_tip": "“Nhóm phát phiếu theo 9 lớp chính cộng tối đa 7 dự phòng để phủ đủ 8 ngành, mục tiêu ≥ 160 phiếu hợp lệ ạ.”",
                    "source_refs": [{"section_id": "sec-8", "label": "CS8b §14.2b · Thu mẫu 8 ngành"}],
                },
            },
            {
                "id": "t3",
                "when": "T6 – T12/2027",
                "label": "SPSS 26.0 & Nghiệm thu",
                "detail": "Alpha → EFA tách thang → OLS 2 khối (VIF, phần dư, Cook; bỏ DW chính & không báo p-value/KTC 95% mặc định khi chưa đủ căn cứ suy luận).",
                "deep": {
                    "title": "Mốc 3 · Phân tích SPSS 26.0, Hội thảo & Nghiệm thu (T6–T12/2027)",
                    "bullets": [
                        "T6–T8/2027: Làm sạch Excel → chạy IBM SPSS Statistics 26.0 qua 3 chặng (Alpha → EFA tách thang → OLS 2 khối khám phá).",
                        "T9/2027: Tổ chức hội thảo khoa học góp ý để hoàn thiện báo cáo khuyến nghị.",
                        "T11–T12/2027: Hoàn thiện 02 báo cáo sản phẩm và nộp hồ sơ nghiệm thu cấp cơ sở.",
                    ],
                    "say_tip": "“Từ tháng 6–8 chạy SPSS 26.0 theo 3 chặng, tháng 9 hội thảo lấy góp ý và tháng 11–12 hoàn tất 2 báo cáo nghiệm thu ạ.”",
                    "source_refs": [{"section_id": "sec-9", "label": "CS8b §15.2 · Tiến độ 12 tháng"}],
                },
            },
        ],
        "spss_steps": [
            {
                "id": "s1",
                "icon": "assets/icons/ico_spss_clean.png",
                "label": "Làm sạch & Alpha",
                "rule": "α ≥ 0,70 · CITC ≥ 0,30",
                "deep": {
                    "title": "Chặng 1 · Làm sạch Excel & Cronbach's Alpha",
                    "meaning": "Kiểm tra xem các câu hỏi trong cùng một nhóm năng lực (ví dụ 4 câu NA) có đang đo cùng một ý ổn định hay không.",
                    "thresholds": "Mốc tham khảo: Cronbach's Alpha **α ≥ 0,70** và hệ số tương quan biến – tổng hiệu chỉnh **CITC ≥ 0,30**.",
                    "stop_rule": "Nếu thang đo α < 0,70 hoặc loại mục vẫn không đạt → dừng diễn giải riêng biến đó và báo cáo trung thực thay vì ép chạy.",
                    "source_refs": [{"section_id": "sec-8", "label": "CS8b §14.2d · Chặng 1 Alpha"}],
                },
            },
            {
                "id": "s2",
                "icon": "assets/icons/ico_spss_efa.png",
                "label": "EFA tách riêng",
                "rule": "PAF + Promax · Horn 1965",
                "deep": {
                    "title": "Chặng 2 · Nhân tố khám phá EFA (tách riêng từng thang)",
                    "meaning": "Chạy EFA riêng cho GenAI-LLs (16 mục) và riêng cho CAAS-SF (12 mục) để không trộn lẫn biến X với biến Y.",
                    "thresholds": "Phép trích **PAF**, xoay **Promax**, kiểm tra KMO, Bartlett và đối chiếu số nhân tố bằng phân tích song song **Horn (1965)**.",
                    "stop_rule": "Nếu cấu trúc nhân tố không tách bạch hoặc mục bị loại hết → dừng diễn giải riêng thành phần đó và nêu rõ giới hạn.",
                    "source_refs": [{"section_id": "sec-8", "label": "CS8b §14.2d · Chặng 2 EFA"}],
                },
            },
            {
                "id": "s3",
                "icon": "assets/icons/ico_spss_ols.png",
                "label": "OLS 2 khối",
                "rule": "VIF < 5 · Cook · ΔR²",
                "deep": {
                    "title": "Chặng 3 · Hồi quy tuyến tính OLS 2 khối khám phá",
                    "meaning": "Đưa 4 biến kiểm soát (Giới, Khóa, Ngành, GPA hệ 4) vào Khối 1 trước, rồi mới thêm 4 năng lực GenAI ở Khối 2 để đo phần giải thích tăng thêm (**ΔR²**).",
                    "thresholds": "Báo cáo **R², ΔR², hệ số hồi quy, VIF (< 5), biểu đồ phần dư, phần dư chuẩn hóa và khoảng cách Cook**.",
                    "stop_rule": "Do mẫu rút theo cụm lớp cắt ngang: **bỏ Durbin–Watson làm kiểm định chính** và **không báo p-value / KTC 95% mặc định** khi chưa đủ căn cứ suy luận.",
                    "source_refs": [{"section_id": "sec-8", "label": "CS8b §14.2d · Chặng 3 OLS"}],
                },
            },
        ],
        "onion": [
            {
                "layer_id": "philosophy",
                "choice": "Thực chứng (Positivism): đo bằng thang Likert & thống kê.",
                "caveat": "Tự báo cáo vẫn chịu sai lệch chủ quan và thiên lệch phương pháp chung (CMB).",
            },
            {
                "layer_id": "approach",
                "choice": "Diễn dịch: đi từ CCT + SCCT → đặt H1–H4 → thu số liệu kiểm định.",
                "caveat": "Dùng SCCT lý giải kỳ vọng dương, không đo trực tiếp biến trung gian của SCCT.",
            },
            {
                "layer_id": "choice",
                "choice": "Định lượng chủ đạo (≥ 160 phiếu) + pilot nhận thức n = 30.",
                "caveat": "Pilot n = 30 chỉ để rà câu chữ trước 01/03; KHÔNG phải Mixed Methods, KHÔNG gộp mẫu.",
            },
            {
                "layer_id": "strategy",
                "choice": "Khảo sát cụm lớp phân tầng 08 ngành (9 chính + tối đa 7 dự phòng).",
                "caveat": "Không suy rộng kết quả ra toàn Trường ĐHTN ngoài 08 ngành Khoa Kinh tế.",
            },
            {
                "layer_id": "time",
                "choice": "Cắt ngang (01/03–01/04/2027): đo X và Y cùng một đợt.",
                "caveat": "Thiết kế cắt ngang KHÔNG cho phép kết luận quan hệ nhân quả tuyệt đối.",
            },
            {
                "layer_id": "technique",
                "choice": "IBM SPSS 26.0: Alpha → EFA tách thang → OLS 2 khối khám phá.",
                "caveat": "Dữ liệu cụm lớp: bỏ DW làm kiểm định chính; không báo p-value/KTC 95% mặc định khi chưa đủ căn cứ suy luận.",
            },
        ],
        "speaking": [
            {
                "id": "sd1",
                "topic": "1. Liên hệ ≠ Nhân quả",
                "say": "Xem xét mối liên hệ và mức giải thích thống kê (R², ΔR²) của 4 năng lực GenAI lên CA sau khi kiểm soát biến nền.",
                "avoid": "Nhóm chứng minh dùng ChatGPT làm tăng / gây ra khả năng thích ứng nghề nghiệp.",
                "why": "Thiết kế cắt ngang đo X và Y cùng thời điểm (CS8b §14.1).",
                "source_ref": {"section_id": "sec-8", "label": "CS8b §14.1"},
            },
            {
                "id": "sd2",
                "topic": "2. CA ≠ Sẵn sàng / Có việc",
                "say": "CA đo 4 nguồn lực tâm lý tự điều chỉnh (Quan tâm, Kiểm soát, Tò mò, Tự tin) của SV khi đang học qua 12 mục CAAS-SF.",
                "avoid": "Biến Y đo tỷ lệ sinh viên có việc làm hay mức độ sẵn sàng nghề nghiệp.",
                "why": "Tên CS8b đã đổi sang 'khả năng thích ứng nghề nghiệp' cho khớp CAAS-SF.",
                "source_ref": {"section_id": "sec-4", "label": "CS8b §10.1.2"},
            },
            {
                "id": "sd3",
                "topic": "3. 1.639 ≠ ≥ 160 ≠ n = 30",
                "say": "1.639 SV (31 lớp, 8 ngành) là khung chọn mẫu; rút cụm 9 chính (+ tối đa 7 DP) hướng tới ≥ 160 phiếu; pilot n = 30 tách riêng.",
                "avoid": "Nhóm khảo sát 1.639 SV, hoặc cộng gộp 30 phiếu thử vào cho đủ 190 phiếu.",
                "why": "Nhầm khung chọn mẫu với cỡ mẫu hoặc gộp phiếu thử sẽ làm sai thiết kế mẫu.",
                "source_ref": {"section_id": "sec-7", "label": "CS8b §13–14"},
            },
            {
                "id": "sd4",
                "topic": "4. Không câu lọc đầu phiếu",
                "say": "Không đặt câu lọc đầu phiếu; thông báo tiêu chí qua kênh lớp và đối chiếu Phần I–III khi làm sạch (Câu 30 không thay tiêu chí).",
                "avoid": "Câu đầu phiếu là câu lọc 'Bạn đã từng dùng GenAI chưa? Nếu chưa thì dừng'.",
                "why": "CS8b 19/12 (§14.2b) bỏ câu lọc đầu phiếu và tách bạch Câu 30 (tần suất 30 ngày).",
                "source_ref": {"section_id": "sec-8", "label": "CS8b §14.2b"},
            },
            {
                "id": "sd5",
                "topic": "5. SPSS: bỏ DW chính & p-value",
                "say": "Dùng SPSS 26.0 kiểm VIF, phần dư, Cook; bỏ DW làm kiểm định chính và không báo p-value/KTC 95% mặc định khi chưa đủ căn cứ suy luận.",
                "avoid": "Cứ đủ 160 phiếu và DW trong 1,5–2,5 là đương nhiên đọc Sig. < 0,05 để kết luận.",
                "why": "Dữ liệu cụm lớp cắt ngang phải giữ kỷ luật suy luận ở CS8b §14.2d.",
                "source_ref": {"section_id": "sec-8", "label": "CS8b §14.2d"},
            },
        ],
        "retell": {"seconds": 45},
    }
