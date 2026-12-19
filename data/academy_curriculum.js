window.NCKH_CURRICULUM = {
  "version": "4.0.0",
  "ch01_fundamentals": {
    "intro": "Học phần này dạy từ con số 0 tuyệt đối: một người chưa từng nghe hai chữ NCKH bao giờ đọc xong vẫn hiểu trọn bản chất khoa học, vì sao phải làm đúng quy trình và mọi thuật ngữ Hội đồng sẽ dùng.",
    "onion_layers": [
      {
        "id": "philosophy",
        "ring": 1,
        "name": "Triết lý nghiên cứu",
        "options": "Thực chứng (Positivism) · Diễn giải · Thực dụng",
        "ours": "Thực chứng (Positivism): đo lường các biến bằng con số khách quan qua bảng hỏi chuẩn hóa và kiểm định giả thuyết thống kê.",
        "plain": "Tin rằng câu trả lời nên dựa vào dữ liệu đo được thay vì chỉ cảm nhận cá nhân."
      },
      {
        "id": "approach",
        "ring": 2,
        "name": "Cách tiếp cận lý thuyết",
        "options": "Diễn dịch (Deductive) · Quy nạp (Inductive)",
        "ours": "Diễn dịch (Deductive): đi từ lý thuyết sẵn có (CCT, SCCT) → đặt giả thuyết H1–H4 → thu số liệu để kiểm định.",
        "plain": "Giống như có sẵn giả thuyết trước rồi mới đi tìm bằng chứng kiểm tra xem đúng hay sai."
      },
      {
        "id": "choice",
        "ring": 3,
        "name": "Lựa chọn phương pháp",
        "options": "Định lượng · Định tính · Hỗn hợp",
        "ours": "Định lượng là chủ đạo (khảo sát Likert ≥ 160 phiếu), có rà định tính nhận thức ở bước thử n = 30 để chỉnh câu chữ dễ hiểu.",
        "plain": "Dùng con số để kiểm định lớn, nhưng vẫn hỏi trực tiếp 30 bạn trước để chắc chắn không ai hiểu sai đề."
      },
      {
        "id": "strategy",
        "ring": 4,
        "name": "Chiến lược nghiên cứu",
        "options": "Khảo sát · Thực nghiệm · Tình huống · Lưu trữ",
        "ours": "Khảo sát bằng bảng hỏi (Survey) trên 08 ngành Khoa Kinh tế.",
        "plain": "Phát phiếu hỏi đồng loạt nhiều sinh viên thay vì chỉ phỏng vấn 1–2 người."
      },
      {
        "id": "time",
        "ring": 5,
        "name": "Khung thời gian",
        "options": "Cắt ngang (Cross-sectional) · Dọc (Longitudinal)",
        "ours": "Cắt ngang (Cross-sectional): thu dữ liệu tại 1 đợt (T3–T4/2027). Vì vậy không suy diễn nhân quả tuyệt đối.",
        "plain": "Chụp 1 bức ảnh tại 1 thời điểm — thấy 2 thứ đi cùng nhau chứ chưa quay phim dài năm để biết cái nào sinh ra cái nào."
      },
      {
        "id": "technique",
        "ring": 6,
        "name": "Kỹ thuật & Phân tích",
        "options": "SPSS · R · SmartPLS · Stata · NVivo",
        "ours": "Phân tích trên SPSS: Cronbach's Alpha → EFA (PAF + Promax) tách riêng từng thang → Hồi quy OLS 2 khối.",
        "plain": "Hộp công cụ thống kê tiêu chuẩn của đề tài kinh tế sinh viên."
      }
    ],
    "core_lessons": [
      {
        "title": "1. Nghiên cứu khoa học (NCKH) là gì?",
        "plain": "NCKH đơn giản là cách trả lời một câu hỏi có thật bằng **quy trình có thể kiểm tra lại được**, không dựa vào 'nghe nói' hay 'em nghĩ vậy'.",
        "academic": "Theo GS.TS. Nguyễn Đình Thọ, NCKH trong kinh doanh/kinh tế là quá trình thu thập, phân tích và diễn giải thông tin một cách có hệ thống để giải quyết vấn đề quản trị hoặc mở rộng tri thức.",
        "in_ours": "Thay vì đoán 'chắc ai dùng ChatGPT giỏi thì dễ xin việc', nhóm đo lường bài bản 4 năng lực GenAI và khả năng thích ứng nghề nghiệp trên mẫu ≥ 160 sinh viên Khoa Kinh tế."
      },
      {
        "title": "2. Nghiên cứu cơ bản vs. Nghiên cứu ứng dụng",
        "plain": "**Cơ bản** đi tìm quy luật/lý thuyết mới tinh. **Ứng dụng** dùng lý thuyết có sẵn để giải quyết bài toán thực tế ngay tại trường/doanh nghiệp.",
        "academic": "Đề tài NCKH sinh viên ĐHTN thường là nghiên cứu ứng dụng định lượng (applied quantitative research) nhằm đo lường thực trạng và đề xuất hàm ý quản trị.",
        "in_ours": "Bài của nhóm thuộc **nghiên cứu ứng dụng**: dùng 2 lý thuyết đã kiểm chứng (CCT + SCCT) áp dụng vào bối cảnh SV Khoa Kinh tế ĐHTN năm 2027 để đề xuất giải pháp cho Khoa và Phòng CTSV."
      },
      {
        "title": "3. Định tính, Định lượng và Hỗn hợp khác nhau ra sao?",
        "plain": "**Định tính** hỏi 'vì sao, cảm nghĩ thế nào' (phỏng vấn ít người, kết quả là chữ/ý tưởng). **Định lượng** hỏi 'mức độ bao nhiêu, liên hệ mạnh không' (phiếu hỏi nhiều người, kết quả là con số). **Hỗn hợp** kết hợp cả hai.",
        "academic": "Định lượng kiểm định giả thuyết trên mẫu lớn nhằm khái quát hóa; định tính giúp khám phá khái niệm mới hoặc rà soát hiệu chỉnh thang đo trước khảo sát chính thức.",
        "in_ours": "Nhóm dùng **định lượng làm trục chính** (≥ 160 phiếu hợp lệ, chạy SPSS), kèm bước **phỏng vấn nhận thức thử nghiệm (n = 30)** để kiểm tra độ dễ hiểu của từ ngữ tiếng Việt."
      },
      {
        "title": "4. Khe hổng nghiên cứu (Research Gap) — 'Vì sao lại làm bài này?'",
        "plain": "Nếu ai đó đã làm y hệt rồi thì mình không được làm lại. **Khe hổng nghiên cứu** là chỗ mà các bài trước chưa đo tới hoặc bối cảnh chưa có dữ liệu.",
        "academic": "Khe hổng có thể là khoảng trống về bối cảnh (địa bàn/nhóm đối tượng mới), khoảng trống về đo lường (chưa tách thành phần năng lực), hoặc khoảng trống về thời điểm (giai đoạn sau bùng nổ GenAI).",
        "in_ours": "Khảo sát việc làm hiện tại chỉ đo khi sinh viên **đã ra trường**; trong khi đó chưa có dữ liệu thực chứng tại **Khoa Kinh tế ĐHTN** đo 4 thành phần năng lực GenAI gắn với thích ứng nghề nghiệp **ngay khi đang học**."
      },
      {
        "title": "5. Bản đồ các loại biến số (X, Y, Kiểm soát, Trung gian, Điều tiết)",
        "plain": "• **Biến độc lập (X):** thứ mình nghi ngờ có tác động/liên hệ (4 biến NA, PLS, AL, CT).\n• **Biến phụ thuộc (Y):** kết quả mình muốn giải thích (CA — thích ứng nghề nghiệp).\n• **Biến kiểm soát:** đặc điểm nền cần tách ra để so sánh công bằng (khóa/năm, ngành, giới tính, GPA hệ 4).\n• **Biến trung gian:** trạm trung chuyển (X → M → Y).\n• **Biến điều tiết:** cái làm tăng/giảm độ mạnh mối quan hệ.",
        "academic": "Trong mô hình hồi quy tuyến tính bội phân cấp (hierarchical OLS), biến kiểm soát được đưa vào Khối 1 để cô lập phương sai nền; các biến giải thích chính đưa vào Khối 2 để kiểm tra ΔR².",
        "in_ours": "Bài của nhóm **không có biến trung gian hay điều tiết** — chỉ có 4 biến độc lập (NA, PLS, AL, CT), 1 biến phụ thuộc (CA) và nhóm biến kiểm soát (Khối 1 OLS). Nói rõ điều này giúp tránh bị hỏi lan man."
      },
      {
        "title": "6. Giả thuyết nghiên cứu (H1–H4) & Vòng đời 7 bước NCKH",
        "plain": "Giả thuyết là **dự đoán có căn cứ** (chưa phải kết quả). Một bài NCKH chuẩn đi qua 7 bước: (1) Chọn vấn đề → (2) Đọc tổng quan & tìm khe hổng → (3) Xây mô hình & giả thuyết → (4) Thiết kế thang đo & chọn mẫu → (5) Thu thập dữ liệu → (6) Phân tích SPSS → (7) Viết báo cáo & khuyến nghị.",
        "academic": "Mọi giả thuyết H1–H4 đều suy ra từ lý thuyết nền (CCT + SCCT) và bằng chứng trước đó. Ở giai đoạn xét duyệt đề cương, ta chỉ bảo vệ bước (1) đến (4).",
        "in_ours": "Cả 4 giả thuyết H1–H4 đều kỳ vọng dấu dương (+): năng lực GenAI cao hơn liên hệ với khả năng thích ứng nghề nghiệp cao hơn."
      }
    ]
  },
  "ch02_scales_survey": {
    "intro": "Không thể đo 'năng lực AI' bằng thước kẻ hay cân ký. Chương này dạy anh cách biến một khái niệm trừu tượng thành bảng câu hỏi khoa học chuẩn quốc tế.",
    "latent_vs_observed": {
      "plain": "Hãy nghĩ về 'năng lực học tập': em không nhìn thấy trực tiếp trong não, nhưng có thể đo qua điểm số, khả năng tự học, khả năng giải thích lại. Những cái nhìn/hỏi được gọi là **biến quan sát**, còn khái niệm lớn gọi là **biến tiềm ẩn**.",
      "in_ours": "Ví dụ: `NA` (Phân tích nhu cầu) là biến tiềm ẩn. Nhóm đo nó bằng **04 biến quan sát** `NA1, NA2, NA3, NA4` trên thang Likert 5 mức."
    },
    "four_scales": [
      {
        "name": "Danh nghĩa (Nominal)",
        "desc": "Chỉ để phân loại, không có thứ tự lớn nhỏ.",
        "example": "Giới tính (Nam/Nữ), Ngành học (8 ngành Khoa Kinh tế)."
      },
      {
        "name": "Thứ bậc (Ordinal)",
        "desc": "Có thứ tự hơn kém nhưng khoảng cách chưa đều tuyệt đối.",
        "example": "Khóa học K23/K24/K25, Mức độ sử dụng AI."
      },
      {
        "name": "Khoảng (Interval)",
        "desc": "Khoảng cách giữa các mức được xem là đều nhau (phục vụ tính trung bình/OLS).",
        "example": "Thang đo Likert 1–5 (Hoàn toàn không đồng ý → Hoàn toàn đồng ý) cho 28 mục NA/PLS/AL/CT/CA."
      },
      {
        "name": "Tỷ lệ (Ratio)",
        "desc": "Có điểm 0 tuyệt đối, chia tỷ lệ có nghĩa.",
        "example": "Điểm GPA hệ 4, sĩ số lớp, số tiền kinh phí 15.000.000 đ."
      }
    ],
    "five_steps_scale": [
      "Bước 1 — Chọn thang đo gốc uy tín đã công bố (GenAI-LLs & CAAS-SF).",
      "Bước 2 — Dịch xuôi / dịch ngược và điều chỉnh ngữ cảnh sinh viên Việt Nam.",
      "Bước 3 — Nhờ GVHD / chuyên gia góp ý độ rõ nghĩa & giá trị nội dung.",
      "Bước 4 — Khảo sát thử (pilot test) n = 30 sinh viên + phỏng vấn nhận thức (cognitive interview) trước 01/03/2027.",
      "Bước 5 — Chỉnh câu chữ còn gây hiểu nhầm và khóa bảng hỏi chính thức (tách riêng n = 30 khỏi mẫu chính)."
    ],
    "six_survey_traps": [
      {
        "trap": "Câu hỏi kép (Double-barreled)",
        "why": "Gộp 2 ý trong 1 câu khiến người trả lời không biết tích sao.",
        "fix": "Mỗi mục NA/PLS/AL/CT/CA chỉ hỏi 1 hành vi duy nhất."
      },
      {
        "trap": "Câu hỏi dẫn dắt",
        "why": "Ép người trả lời theo ý người nghiên cứu.",
        "fix": "Dùng giọng trung lập Likert 1–5 từ 'Hoàn toàn không đồng ý' đến 'Hoàn toàn đồng ý'."
      },
      {
        "trap": "Không xác định rõ điều kiện đối tượng khi phát phiếu và làm sạch",
        "why": "Người chưa từng dùng AI vẫn đánh bừa vào thang năng lực GenAI.",
        "fix": "Thông báo rõ tiêu chí đối tượng (SV K23–K25 đã từng sử dụng AI tạo sinh trong học tập) khi gửi phiếu qua kênh lớp và đối chiếu Phần I (khóa, ngành) cùng dữ liệu Phần II–III ở bước làm sạch để chỉ đưa phiếu đủ điều kiện Mục 13 vào phân tích (CS8b §14.2b)."
      },
      {
        "trap": "Phiếu quá dài gây mệt",
        "why": "Người trả lời tích bừa toàn số 3 hoặc 5 ở cuối phiếu.",
        "fix": "Gói gọn 28 mục thang đo chính + 6 câu bổ sung."
      },
      {
        "trap": "Không kiểm tra người tích bừa",
        "why": "Dữ liệu rác làm hỏng Alpha và EFA.",
        "fix": "Làm sạch dữ liệu trước SPSS: loại phiếu thiếu, phiếu trả lời 1 mức duy nhất (straight-lining)."
      },
      {
        "trap": "Thu gom phi thực tế",
        "why": "Gửi link online tràn lan chỉ được 1 ngành.",
        "fix": "Phân tầng theo cụm lớp Hamilton đủ 08 ngành (9 lớp chính + 7 dự phòng)."
      }
    ]
  },
  "ch03_sampling_stats": {
    "intro": "Hội đồng cực kỳ thích soi phần chọn mẫu: 'Sao em lại chọn 160 phiếu? Sao lại chia ngành này nhiều ngành kia ít?'. Học xong chương này anh tự tin giải thích trơn tru.",
    "population_vs_sample": [
      {
        "term": "Tổng thể / Khung chọn mẫu",
        "val": "1.639 SV K23–K25 (trước sàng lọc)",
        "desc": "Toàn bộ sinh viên năm 2–4 của 08 ngành Khoa Kinh tế ĐHTN được lập danh sách để rút mẫu."
      },
      {
        "term": "Đối tượng đủ điều kiện",
        "val": "SV đã từng sử dụng GenAI",
        "desc": "Thông báo rõ tiêu chí đối tượng khi phát phiếu qua kênh lớp và đối chiếu thông tin Phần I (khóa, ngành) cùng dữ liệu Phần II–III ở bước làm sạch (CS8b §14.2b)."
      },
      {
        "term": "Chỉ tiêu phân bổ kế hoạch",
        "val": "160 suất (Hamilton)",
        "desc": "Con số phân bổ chính xác theo tỷ trọng sĩ số 08 ngành (9 lớp chính + 7 lớp dự phòng)."
      },
      {
        "term": "Mục tiêu thực tế sau làm sạch",
        "val": "≥ 160 phiếu hợp lệ",
        "desc": "Cần thu dư so với chỉ tiêu để bù hao hụt phiếu lỗi / chưa từng dùng GenAI."
      }
    ],
    "sample_size_rules": [
      {
        "source": "Tabachnick & Fidell (OLS)",
        "formula": "n ≥ 50 + 8 × m",
        "calc": "Với m = 4 biến độc lập chính → 50 + 32 = 82 (nếu thêm 4 biến kiểm soát → 50 + 64 = 114).",
        "note": "Mốc 160 vượt xa ngưỡng tối thiểu cho hồi quy."
      },
      {
        "source": "Hair et al. / Nguyễn Đình Thọ (EFA)",
        "formula": "Tối thiểu 5:1 với mỗi biến quan sát (lý tưởng ≥ 100)",
        "calc": "GenAI-LLs chạy riêng 16 mục → 5 × 16 = 80; CAAS-SF chạy riêng 12 mục → 5 × 12 = 60.",
        "note": "Nhờ EFA tách riêng từng thang, mẫu ≥ 160 đạt tỉ lệ 10:1 cho GenAI-LLs và 13:1 cho CAAS-SF!"
      }
    ]
  },
  "spss_manual": [
    {
      "step": 1,
      "name": "Khai báo biến (Variable View)",
      "menu": "Data Editor → Variable View",
      "action": "Đặt tên biến gọn không dấu (`NA1..NA4`, `PLS1..PLS4`, `AL1..AL4`, `CT1..CT4`, `CA1..CA12`), gán nhãn tiếng Việt ở `Label`, mã hóa `1–5` ở `Values`, chọn `Scale` cho Likert và `Nominal/Ordinal` cho thông tin nền.",
      "check": "Không để biến chữ lẫn vào cột số; ghi rõ quy ước `GPA hệ 4`."
    },
    {
      "step": 2,
      "name": "Làm sạch & Sàng lọc dữ liệu",
      "menu": "Data → Select Cases / Descriptive",
      "action": "Giữ lại phiếu đạt điều kiện lọc 'đã từng sử dụng GenAI'. Loại bỏ phiếu khuyết lớn, phiếu đánh cùng 1 số cho toàn bộ 28 câu (độ lệch chuẩn = 0) và kiểm tra ngoại lai.",
      "check": "Ghi chép lại chính xác số phiếu phát ra → thu về → loại bỏ → hợp lệ (≥ 160)."
    },
    {
      "step": 3,
      "name": "Thống kê mô tả mẫu",
      "menu": "Analyze → Descriptive Statistics → Frequencies / Descriptives",
      "action": "Xuất tần số (%) theo ngành, khóa, giới tính; tính giá trị trung bình (Mean) và độ lệch chuẩn (SD) của GPA hệ 4, NA, PLS, AL, CT, CA.",
      "check": "Kiểm tra tổng % từng bảng đúng 100%, không có giá trị Min/Max vượt ngoài 1–5."
    },
    {
      "step": 4,
      "name": "Độ tin cậy Cronbach's Alpha",
      "menu": "Analyze → Scale → Reliability Analysis",
      "action": "Chạy riêng từng nhóm (`NA`, `PLS`, `AL`, `CT`, `CA`). Bật `Scale if item deleted`. Mốc tham khảo: **Alpha ≥ 0,70** và **tương quan biến–tổng ≥ 0,30**.",
      "check": "Không loại mục máy móc chỉ để tăng Alpha 0,01 — xem xét ý nghĩa nội dung của mục hỏi."
    },
    {
      "step": 5,
      "name": "EFA (PAF + Promax) tách riêng từng thang",
      "menu": "Analyze → Dimension Reduction → Factor",
      "action": "Chạy **riêng** GenAI-LLs (16 mục) và **riêng** CAAS-SF (12 mục). Chọn Extraction: **Principal Axis Factoring (PAF)**; Rotation: **Promax** (xoay xiên vì các thành phần có thể tương quan nhau).",
      "check": "KMO ≥ 0,50 · Bartlett Sig. < 0,05 · Hệ số tải ≥ 0,50 · Nếu biến lỗi không hội tụ → dừng và rà lại."
    },
    {
      "step": 6,
      "name": "Tạo biến đại diện (Compute Variable)",
      "menu": "Transform → Compute Variable",
      "action": "Sau khi khóa cấu trúc EFA đạt chuẩn, tính trung bình đại diện cho từng biến (`MEAN(NA1, NA2, NA3, NA4)` tương tự cho `PLS`, `AL`, `CT`, `CA`).",
      "check": "Chỉ dùng các mục ĐẠT ở bước Alpha & EFA."
    },
    {
      "step": 7,
      "name": "Hồi quy OLS 2 khối & Kiểm tra chẩn đoán",
      "menu": "Analyze → Regression → Linear",
      "action": "Dependent: `CA`. **Block 1 (Enter):** Biến kiểm soát (khóa/năm, ngành giả, giới tính, `GPA hệ 4`). Bấm `Next` → **Block 2 (Enter):** `NA`, `PLS`, `AL`, `CT`. Bật `R squared change`, `Collinearity diagnostics` (VIF), biểu đồ phần dư theo giá trị dự báo (`ZRESID × ZPRED`), lưu phần dư chuẩn hóa và khoảng cách Cook (IBM SPSS Statistics 26.0).",
      "check": "Đọc `R²` và `ΔR²` để xem 4 năng lực GenAI giải thích thêm bao nhiêu; kiểm tra `VIF < 5`, biểu đồ phần dư, phần dư chuẩn hóa và Cook; khi mẫu rút theo cụm lớp chưa đủ điều kiện suy luận thì không báo cáo p-value/KTC 95% mặc định và *không suy diễn nhân quả* (CS8b §14.2d)."
    }
  ],
  "glossary": [
    {
      "term": "Nghiên cứu khoa học",
      "abbr": "NCKH",
      "cat": "Nền tảng NCKH",
      "plain": "Cách trả lời câu hỏi có thật bằng quy trình thu thập và kiểm chứng bằng chứng rõ ràng.",
      "academic": "Quá trình tìm hiểu có hệ thống, có thể lặp lại và kiểm chứng.",
      "ours": "Đề tài SV 2027 cấp cơ sở tại Khoa Kinh tế ĐHTN."
    },
    {
      "term": "Nghiên cứu ứng dụng",
      "abbr": "",
      "cat": "Nền tảng NCKH",
      "plain": "Dùng kiến thức khoa học để giải quyết vấn đề thực tế.",
      "academic": "Applied Research — đối lập với Basic/Pure Research.",
      "ours": "Hỗ trợ Khoa & Phòng CTSV thiết kế đào tạo kỹ năng GenAI."
    },
    {
      "term": "Phương pháp diễn dịch",
      "abbr": "Deductive",
      "cat": "Nền tảng NCKH",
      "plain": "Đi từ lý thuyết sẵn có → lập giả thuyết → đi thu số liệu kiểm tra.",
      "academic": "Theory-testing approach trong nghiên cứu định lượng.",
      "ours": "Từ CCT + SCCT → đặt H1–H4 → khảo sát ≥ 160 SV."
    },
    {
      "term": "Thiết kế cắt ngang",
      "abbr": "Cross-sectional",
      "cat": "Nền tảng NCKH",
      "plain": "Thu dữ liệu tại một thời điểm duy nhất (như chụp 1 bức ảnh).",
      "academic": "Không cho phép kết luận nhân quả thời gian mạnh như thiết kế dọc.",
      "ours": "Thu phiếu 1 đợt T3–T4/2027."
    },
    {
      "term": "Khe hổng nghiên cứu",
      "abbr": "Research Gap",
      "cat": "Nền tảng NCKH",
      "plain": "Chỗ mà các nghiên cứu trước chưa trả lời được hoặc chưa đo tới.",
      "academic": "Cơ sở biện minh cho tính cấp thiết và đóng góp mới.",
      "ours": "Thiếu đo 4 thành phần GenAI gắn với thích ứng nghề nghiệp SV Khoa Kinh tế khi còn đang học."
    },
    {
      "term": "Nghiên cứu định lượng",
      "abbr": "Quantitative",
      "cat": "Nền tảng NCKH",
      "plain": "Đo bằng con số và kiểm định bằng thống kê trên mẫu lớn.",
      "academic": "Dùng công cụ có cấu trúc để kiểm định giả thuyết.",
      "ours": "Phiếu Likert 1–5 ≥ 160 mẫu hợp lệ trên SPSS."
    },
    {
      "term": "Nghiên cứu định tính",
      "abbr": "Qualitative",
      "cat": "Nền tảng NCKH",
      "plain": "Hỏi sâu bằng lời để hiểu lý do, hoàn cảnh và chỉnh từ ngữ.",
      "academic": "Phỏng vấn sâu, thảo luận nhóm, phỏng vấn nhận thức.",
      "ours": "Bước phỏng vấn nhận thức trong khảo sát thử n = 30."
    },
    {
      "term": "Lý thuyết Kiến tạo nghề nghiệp",
      "abbr": "CCT",
      "cat": "Lý thuyết & Biến số",
      "plain": "Giải thích cách một người chuẩn bị tâm thế tự xoay xở khi nghề nghiệp đổi thay.",
      "academic": "Career Construction Theory (Savickas, 2005, 2013).",
      "ours": "Cơ sở gốc của biến kết quả CA (thang CAAS-SF)."
    },
    {
      "term": "Lý thuyết Nghề nghiệp Nhận thức – Xã hội",
      "abbr": "SCCT",
      "cat": "Lý thuyết & Biến số",
      "plain": "Làm chủ công cụ tốt hơn → tự tin hơn → chủ động lập kế hoạch nghề nghiệp hơn.",
      "academic": "Social Cognitive Career Theory (Lent, Brown & Hackett, 1994).",
      "ours": "Cầu nối giải thích vì sao năng lực GenAI được kỳ vọng liên hệ dương với CA."
    },
    {
      "term": "Phân tích nhu cầu",
      "abbr": "NA",
      "cat": "Lý thuyết & Biến số",
      "plain": "Biết mình cần gì và chọn đúng công cụ AI cho từng bước giải quyết vấn đề.",
      "academic": "Needs Analysis trong thang GenAI-LLs (NA1–NA4).",
      "ours": "Biến độc lập H1 (+)."
    },
    {
      "term": "Kỹ năng câu lệnh và ngôn ngữ",
      "abbr": "PLS",
      "cat": "Lý thuyết & Biến số",
      "plain": "Biết viết prompt chi tiết, rõ nghĩa để khai thác đúng kết quả từ AI.",
      "academic": "Prompting and Language Skills (PLS1–PLS4).",
      "ours": "Biến độc lập H2 (+)."
    },
    {
      "term": "Tự chủ học tập với GenAI",
      "abbr": "AL",
      "cat": "Lý thuyết & Biến số",
      "plain": "Biết dùng AI để tự học, nhận phản hồi và theo dõi tiến độ của bản thân.",
      "academic": "Autonomous Learning with GenAI (AL1–AL4).",
      "ours": "Biến độc lập H3 (+)."
    },
    {
      "term": "Tư duy phản biện với GenAI",
      "abbr": "CT",
      "cat": "Lý thuyết & Biến số",
      "plain": "Biết nghi ngờ, kiểm tra chéo và đánh giá đầu ra AI trước khi tin dùng.",
      "academic": "Critical Thinking with GenAI (CT1–CT4).",
      "ours": "Biến độc lập H4 (+)."
    },
    {
      "term": "Khả năng thích ứng nghề nghiệp",
      "abbr": "CA",
      "cat": "Lý thuyết & Biến số",
      "plain": "Mức sẵn sàng xoay xở nghề nghiệp qua 4 chữ C: Quan tâm, Kiểm soát, Tò mò, Tự tin.",
      "academic": "Career Adaptability — đo bằng CAAS-SF (12 mục).",
      "ours": "Biến phụ thuộc duy nhất (Y) của đề tài."
    },
    {
      "term": "Biến kiểm soát",
      "abbr": "Control Var",
      "cat": "Lý thuyết & Biến số",
      "plain": "Những yếu tố nền được đưa vào trước để so sánh cho công bằng.",
      "academic": "Biến đưa vào Khối 1 trong hồi quy phân cấp OLS.",
      "ours": "Khóa/năm học, ngành học, giới tính và GPA hệ 4."
    },
    {
      "term": "Giả thuyết nghiên cứu",
      "abbr": "H1–H4",
      "cat": "Lý thuyết & Biến số",
      "plain": "Dự đoán có cơ sở lý thuyết để mang đi kiểm định bằng dữ liệu thật.",
      "academic": "Chưa phải kết luận; có thể được ủng hộ hoặc bác bỏ sau khi phân tích.",
      "ours": "4 giả thuyết dương (+) từ NA, PLS, AL, CT đến CA."
    },
    {
      "term": "Biến tiềm ẩn",
      "abbr": "Latent Var",
      "cat": "Thang đo & Khảo sát",
      "plain": "Khái niệm trừu tượng không đo trực tiếp bằng 1 câu hỏi.",
      "academic": "Construct đo gián tiếp qua nhiều biến quan sát.",
      "ours": "NA, PLS, AL, CT, CA đều là biến tiềm ẩn."
    },
    {
      "term": "Biến quan sát",
      "abbr": "Item",
      "cat": "Thang đo & Khảo sát",
      "plain": "Từng câu hỏi cụ thể người khảo sát tích chọn.",
      "academic": "Observed indicator.",
      "ours": "Tổng 28 mục thang đo chính trong phụ lục tr. 21–25."
    },
    {
      "term": "Thang đo Likert",
      "abbr": "Likert 1–5",
      "cat": "Thang đo & Khảo sát",
      "plain": "Thang chọn mức độ đồng ý từ 1 (Hoàn toàn không đồng ý) đến 5 (Hoàn toàn đồng ý).",
      "academic": "Thang khoảng thông dụng trong khảo sát hành vi.",
      "ours": "Dùng cho cả CAAS-SF (12 mục) và GenAI-LLs (16 mục)."
    },
    {
      "term": "Thang CAAS-SF",
      "abbr": "CAAS-SF",
      "cat": "Thang đo & Khảo sát",
      "plain": "Bản rút gọn 12 câu đo khả năng thích ứng nghề nghiệp.",
      "academic": "Career Adapt-Abilities Scale – Short Form (Maggiori, Rossier & Savickas, 2017).",
      "ours": "Câu 1–12 ở Phụ lục tr. 21–22."
    },
    {
      "term": "Thang GenAI-LLs",
      "abbr": "GenAI-LLs",
      "cat": "Thang đo & Khảo sát",
      "plain": "Thang đo năng lực học tập & sử dụng AI tạo sinh.",
      "academic": "Bộ 16 mục chọn lọc theo 4 thành phần NA, PLS, AL, CT (4 mục/nhóm).",
      "ours": "Câu 13–28 ở Phụ lục tr. 22–25."
    },
    {
      "term": "Phỏng vấn nhận thức",
      "abbr": "Cognitive Int.",
      "cat": "Thang đo & Khảo sát",
      "plain": "Hỏi thử vài sinh viên xem họ có hiểu đúng ý câu hỏi như mình muốn không.",
      "academic": "Pre-testing / Pilot test kiểm tra độ rõ nghĩa.",
      "ours": "Thực hiện trên mẫu thử n = 30 trước 01/03/2027."
    },
    {
      "term": "Tích bừa 1 đường",
      "abbr": "Straight-lining",
      "cat": "Thang đo & Khảo sát",
      "plain": "Người trả lời lười đọc, tích toàn số 3 hoặc toàn số 5 từ đầu đến cuối.",
      "academic": "Careless responding làm méo độ tin cậy.",
      "ours": "Bị loại ở bước làm sạch dữ liệu."
    },
    {
      "term": "Tổng thể / Khung chọn mẫu",
      "abbr": "N",
      "cat": "Chọn mẫu",
      "plain": "Toàn bộ danh sách người có thể được rút vào khảo sát.",
      "academic": "Sampling frame trước sàng lọc.",
      "ours": "1.639 SV K23–K25 thuộc 08 ngành Khoa Kinh tế."
    },
    {
      "term": "Phân tầng theo cụm lớp",
      "abbr": "Stratified Cluster",
      "cat": "Chọn mẫu",
      "plain": "Chia theo từng ngành (tầng) rồi bốc nguyên lớp học (cụm) để đi phát phiếu.",
      "academic": "Tăng tính đại diện của đủ 08 ngành và khả thi khi phát phiếu.",
      "ours": "9 lớp chính + 7 lớp dự phòng."
    },
    {
      "term": "Phân bổ Hamilton",
      "abbr": "Hamilton",
      "cat": "Chọn mẫu",
      "plain": "Chia tỷ lệ theo sĩ số, lấy phần nguyên trước, còn dư suất thì ưu tiên ngành có số lẻ lớn nhất.",
      "academic": "Largest Remainder Method đảm bảo tổng đúng tròn 160.",
      "ours": "Bảng 1, CS8b §14."
    },
    {
      "term": "Phiếu hợp lệ",
      "abbr": "Valid n",
      "cat": "Chọn mẫu",
      "plain": "Phiếu trả lời đủ điều kiện lọc và vượt qua bước làm sạch dữ liệu rác.",
      "academic": "Khác với số phiếu phát ra hoặc chỉ tiêu phân bổ kế hoạch.",
      "ours": "Mục tiêu ≥ 160 phiếu hợp lệ."
    },
    {
      "term": "Hệ số Cronbach's Alpha",
      "abbr": "α",
      "cat": "Thống kê & SPSS",
      "plain": "Chỉ số đo xem các câu trong cùng 1 nhóm có hỏi nhất quán với nhau không.",
      "academic": "Internal consistency reliability; mốc tham khảo α ≥ 0,70.",
      "ours": "Chặng 1 quy trình SPSS."
    },
    {
      "term": "Tương quan biến–tổng",
      "abbr": "CITC",
      "cat": "Thống kê & SPSS",
      "plain": "Đo xem 1 câu hỏi có đi cùng nhịp với tổng điểm nhóm của nó không.",
      "academic": "Corrected Item-Total Correlation; ngưỡng tham khảo ≥ 0,30.",
      "ours": "Loại câu lệch nhịp < 0,30 sau khi xét nghĩa."
    },
    {
      "term": "Phân tích nhân tố khám phá",
      "abbr": "EFA",
      "cat": "Thống kê & SPSS",
      "plain": "Kiểm tra xem các câu hỏi có thực sự gom đúng về đúng nhóm biến như lý thuyết không.",
      "academic": "Exploratory Factor Analysis.",
      "ours": "Chạy tách riêng GenAI-LLs và CAAS-SF."
    },
    {
      "term": "Principal Axis Factoring",
      "abbr": "PAF",
      "cat": "Thống kê & SPSS",
      "plain": "Phương pháp trích nhân tố phù hợp cho biến tiềm ẩn tâm lý (chỉ xét phần chung).",
      "academic": "Ưu tiên cho thang đo tâm lý/hành vi hơn PCA.",
      "ours": "Phương pháp trích chính thức trong đề cương."
    },
    {
      "term": "Phép xoay xiên Promax",
      "abbr": "Promax",
      "cat": "Thống kê & SPSS",
      "plain": "Xoay trục cho phép các yếu tố được tương quan nhẹ với nhau (đúng thực tế đời sống).",
      "academic": "Oblique rotation, đối lập xoay vuông góc Varimax.",
      "ours": "Dùng kèm PAF ở Chặng 2 EFA."
    },
    {
      "term": "Chỉ số KMO",
      "abbr": "KMO",
      "cat": "Thống kê & SPSS",
      "plain": "Đo xem dữ liệu có đủ 'ăn khớp' để chạy EFA không.",
      "academic": "Kaiser-Meyer-Olkin; yêu cầu ≥ 0,50 (tốt ≥ 0,70).",
      "ours": "Điều kiện bắt buộc ở Chặng 2."
    },
    {
      "term": "Kiểm định Bartlett",
      "abbr": "Bartlett",
      "cat": "Thống kê & SPSS",
      "plain": "Kiểm tra xem các câu hỏi có tương quan thật với nhau hay ngẫu nhiên rời rạc.",
      "academic": "Yêu cầu Sig. < 0,05 để dữ liệu phù hợp chạy EFA.",
      "ours": "Điều kiện bắt buộc đi kèm KMO."
    },
    {
      "term": "Hệ số tải nhân tố",
      "abbr": "Factor Loading",
      "cat": "Thống kê & SPSS",
      "plain": "Độ bám của 1 câu hỏi vào nhân tố của nó (càng gần 1 càng bám chặt).",
      "academic": "Ngưỡng tham khảo thường ≥ 0,50.",
      "ours": "Kiểm tra hội tụ và phân biệt."
    },
    {
      "term": "Hồi quy tuyến tính bội",
      "abbr": "OLS",
      "cat": "Thống kê & SPSS",
      "plain": "Công cụ xem khi các biến X đổi thì biến Y đổi theo ra sao, xét đồng thời nhiều X.",
      "academic": "Ordinary Least Squares — đề tài chạy 2 khối (kiểm soát + H1–H4).",
      "ours": "Chặng 3 quy trình SPSS."
    },
    {
      "term": "Hệ số xác định",
      "abbr": "R² / ΔR²",
      "cat": "Thống kê & SPSS",
      "plain": "Phần trăm biến động của biến Y được mô hình giải thích.",
      "academic": "ΔR² (R² change) đo mức đóng góp thêm của Khối 2 (GenAI) sau khi đã có Khối 1 (nền).",
      "ours": "Chỉ số cốt lõi để đánh giá H1–H4."
    },
    {
      "term": "Hệ số Beta chuẩn hóa",
      "abbr": "β",
      "cat": "Thống kê & SPSS",
      "plain": "Cho biết trong 4 kỹ năng GenAI, kỹ năng nào gắn mạnh nhất với CA (cùng thang so sánh).",
      "academic": "Standardized coefficient giúp so sánh độ mạnh tương đối giữa NA, PLS, AL, CT.",
      "ours": "Dùng xếp hạng ưu tiên khuyến nghị."
    },
    {
      "term": "Giá trị p / Sig.",
      "abbr": "p-value",
      "cat": "Thống kê & SPSS",
      "plain": "Nếu Sig. < 0,05 thì mối liên hệ có ý nghĩa thống kê (ít khả năng chỉ do ngẫu nhiên).",
      "academic": "Không đồng nghĩa với độ lớn tác động hay nhân quả.",
      "ours": "Mốc chuẩn α = 5% (0,05)."
    },
    {
      "term": "Đa cộng tuyến",
      "abbr": "VIF",
      "cat": "Thống kê & SPSS",
      "plain": "Lỗi khi 2 biến X quá giống nhau khiến máy không tách được vai trò riêng của từng biến.",
      "academic": "Variance Inflation Factor; an toàn cao khi VIF < 2–3 (cảnh báo khi ≥ 5–10).",
      "ours": "Kiểm tra ở Khối 2 OLS (đặc biệt giữa NA, PLS, AL, CT)."
    },
    {
      "term": "Kiểm định Durbin-Watson",
      "abbr": "DW",
      "cat": "Thống kê & SPSS",
      "plain": "Kiểm tra xem sai số giữa các phiếu có bị dính/tự tương quan nhau không.",
      "academic": "Thường dùng cho dữ liệu chuỗi thời gian; mốc tham khảo quanh 1,5 – 2,5.",
      "ours": "Mẫu cắt ngang rút theo cụm lớp nên CS8b §14.2d không dùng Durbin-Watson làm kiểm định chính; thay vào đó kiểm tra đồ thị phần dư, VIF < 5, phần dư chuẩn hóa và khoảng cách Cook."
    },
    {
      "term": "Nhân quả vs. Tương quan",
      "abbr": "Causality",
      "cat": "Thống kê & SPSS",
      "plain": "Hai thứ hay đi cùng nhau không tự động có nghĩa cái này gây ra cái kia.",
      "academic": "Thiết kế cắt ngang chỉ khẳng định mối liên hệ / giải thích thống kê.",
      "ours": "Kỷ luật phát ngôn số 1 khi ra Hội đồng."
    },
    {
      "term": "Thiên lệch phương pháp chung",
      "abbr": "CMB",
      "cat": "Thống kê & SPSS",
      "plain": "Rủi ro khi cùng 1 người tự đánh giá cả X lẫn Y trên cùng 1 phiếu nên dễ bị đồng điệu ảo.",
      "academic": "Common Method Bias (Podsakoff et al.).",
      "ours": "Nêu trung thực là giới hạn của dữ liệu tự báo cáo."
    },
    {
      "term": "Quyết định 2835/QĐ-ĐHTN",
      "abbr": "QĐ 2835",
      "cat": "Hồ sơ & Quy chế ĐHTN",
      "plain": "Văn bản thành lập Hội đồng xét duyệt thuyết minh NCKH 2027 (ngày 18/12/2026).",
      "academic": "Quy định Hội đồng 1 gồm 7 Thầy Cô; hoàn thành xét duyệt trước 28/12/2026.",
      "ours": "Cơ sở pháp lý cho buổi họp sắp tới."
    },
    {
      "term": "Mẫu CS8b",
      "abbr": "CS8b",
      "cat": "Hồ sơ & Quy chế ĐHTN",
      "plain": "Biểu mẫu thuyết minh đề tài NCKH cấp cơ sở 19 mục của ĐHTN.",
      "academic": "Theo bộ biểu mẫu QĐ 2085/QĐ-ĐHTN.",
      "ours": "Bản chốt 26 trang gửi Hội đồng."
    },
    {
      "term": "Biên bản họp xét duyệt",
      "abbr": "CS10",
      "cat": "Hồ sơ & Quy chế ĐHTN",
      "plain": "Biên bản ghi lại mọi điều chỉnh được Hội đồng đồng ý trong buổi họp.",
      "academic": "Căn cứ để chỉnh tên đề tài lệch QĐ 2835 & Khoản 09 (725k → 750k).",
      "ours": "Đích pháp lý phải xin ghi nhận ngay ngày họp."
    },
    {
      "term": "Hợp đồng thực hiện đề tài",
      "abbr": "CS12",
      "cat": "Hồ sơ & Quy chế ĐHTN",
      "plain": "Hợp đồng ký sau khi Hội đồng thông qua để chính thức bắt đầu và giải ngân.",
      "academic": "Mốc mở khóa sử dụng Hồ sơ thanh toán File 4.",
      "ours": "Đầu năm 2027."
    },
    {
      "term": "Dự toán Mẫu 3b",
      "abbr": "3b",
      "cat": "Hồ sơ & Quy chế ĐHTN",
      "plain": "Bảng Excel dự toán chuẩn của Phòng KHTC ĐHTN.",
      "academic": "Cố định Khoản 09 = 5% (750k), VPP ≤ 2% (225k), tổng 15.000.000 đ.",
      "ours": "Đã chuẩn hóa & khớp 100% Slide 12."
    },
    {
      "term": "Hồ sơ thanh toán File 4",
      "abbr": "File 4",
      "cat": "Hồ sơ & Quy chế ĐHTN",
      "plain": "Bộ bảng kê chứng từ tách riêng để quyết toán tiền sau này.",
      "academic": "Không ghép vào Thuyết minh 26 trang.",
      "ours": "Gồm 6 sheet theo dõi thực chi."
    }
  ],
  "qa_extra": [
    {
      "id": 21,
      "level": "Cơ bản",
      "topic": "Nền tảng NCKH",
      "q": "Nghiên cứu của em thuộc loại hình gì và dùng cách tiếp cận nào?",
      "direct": "Nghiên cứu ứng dụng, tiếp cận diễn dịch (từ lý thuyết CCT + SCCT đặt giả thuyết H1–H4) và phương pháp định lượng chủ đạo.",
      "evidence": "CS8b §4 & §14; đi kèm phỏng vấn nhận thức thử n = 30.",
      "limit": "Chưa phải nghiên cứu thực nghiệm hay theo dõi dài hạn."
    },
    {
      "id": 22,
      "level": "Chuyên sâu",
      "topic": "Lý thuyết & Thang đo",
      "q": "Vì sao chọn EFA theo PAF + Promax mà không dùng PCA + Varimax mặc định trong SPSS?",
      "direct": "Vì các biến NA, PLS, AL, CT và CA là biến tiềm ẩn tâm lý–hành vi có khả năng tương quan với nhau; PAF chỉ trích phần phương sai chung, còn Promax cho phép nhân tố tương quan tự nhiên.",
      "evidence": "CS8b §14 · Hair et al. & khuyến nghị phân tích nhân tố thang đo tâm lý.",
      "limit": "Vẫn kiểm tra chéo ma trận mẫu (Pattern Matrix) và độ phân biệt sau khi thu mẫu."
    },
    {
      "id": 23,
      "level": "Chuyên sâu",
      "topic": "Lý thuyết & Thang đo",
      "q": "Dữ liệu tự báo cáo cả X và Y trên cùng một phiếu có rủi ro gì?",
      "direct": "Có rủi ro thiên lệch phương pháp chung (CMB) và thiên lệch mong đợi xã hội (SV tự chấm mình dùng AI giỏi hơn thực tế).",
      "evidence": "CS8b §14 · Thiết kế phiếu ẩn danh, tách bố cục câu hỏi rõ ràng.",
      "limit": "Nhóm nêu thẳng đây là hạn chế phương pháp trong báo cáo tổng kết."
    },
    {
      "id": 24,
      "level": "Bẫy chết người",
      "topic": "SPSS, OLS & Nhân quả",
      "q": "Nếu kết quả hồi quy cho thấy một giả thuyết (ví dụ H3) không có ý nghĩa thống kê (Sig. > 0,05) thì bài có bị coi là hỏng không?",
      "direct": "Không. Kết quả không ủng hộ giả thuyết vẫn là bằng chứng khoa học trung thực và có giá trị (ví dụ: tự chủ học tập chưa đủ nếu thiếu kỹ năng phản biện). Điều cấm kỵ duy nhất là sửa số cho đẹp.",
      "evidence": "Nguyên tắc liêm chính học thuật & kỷ luật diễn giải trong CS8b §14.",
      "limit": "Sẽ bàn luận nguyên nhân bối cảnh ĐHTN và cỡ mẫu nếu trường hợp đó xảy ra."
    },
    {
      "id": 25,
      "level": "Bẫy chết người",
      "topic": "Chọn mẫu Hamilton",
      "q": "Nếu 1 ngành có 2 lớp chính nhưng khi đi phát chỉ thu được 1 lớp vì lớp kia thi giữa kỳ, em có gộp bù bằng lớp của ngành khác cho đủ 160 không?",
      "direct": "Không. Gộp khác ngành sẽ phá vỡ tỷ trọng phân tầng Hamilton. Nhóm sẽ rút đúng lớp dự phòng cùng ngành trong danh sách 07 lớp dự phòng.",
      "evidence": "Bảng 1 chọn mẫu CS8b §14 (9 chính + 7 dự phòng theo từng ngành).",
      "limit": "Nếu bất khả kháng thiếu nhẹ vẫn báo cáo tỷ lệ đáp ứng thực tế từng ngành."
    },
    {
      "id": 26,
      "level": "Cơ bản",
      "topic": "Lý thuyết & Thang đo",
      "q": "Nêu tên 4 chữ C của biến phụ thuộc CA (CAAS-SF)?",
      "direct": "Quan tâm (Concern), Kiểm soát (Control), Tò mò (Curiosity) và Tự tin (Confidence) — mỗi khía cạnh gồm 3 mục, tổng cộng 12 mục.",
      "evidence": "Phụ lục tr. 21–22 (CA1–CA12).",
      "limit": "Cấu trúc 4 khía cạnh sẽ được kiểm chứng lại trên mẫu Khoa Kinh tế."
    },
    {
      "id": 27,
      "level": "Chuyên sâu",
      "topic": "SPSS, OLS & Nhân quả",
      "q": "Trong OLS 2 khối, vì sao phải đưa GPA hệ 4 vào Khối 1 trước?",
      "direct": "Sinh viên học lực cao (GPA tốt) vốn có xu hướng thích ứng nghề nghiệp tốt hơn. Đưa GPA hệ 4 cùng khóa, ngành, giới tính vào Khối 1 giúp tách rõ xem 4 năng lực GenAI có giải thích *thêm* (ΔR²) ngoài học lực hay không.",
      "evidence": "CS8b §14 · Hồi quy tuyến tính bội phân cấp 2 khối.",
      "limit": "Chỉ dùng biến kiểm soát có sẵn độ tin cậy tốt."
    },
    {
      "id": 28,
      "level": "Bẫy chết người",
      "topic": "SPSS, OLS & Nhân quả",
      "q": "Hội đồng hỏi: 'Em chắc chắn sau đề tài này sẽ chứng minh được dùng AI giỏi làm tăng khả năng thích ứng nghề nghiệp đúng không?'",
      "direct": "Không dám khẳng định nhân quả 'làm tăng'. Thiết kế cắt ngang 1 thời điểm chỉ cho phép kết luận mối liên hệ/giải thích thống kê sau khi kiểm soát các biến nền.",
      "evidence": "Kỷ luật diễn giải trong CS8b §14 và Slide 09.",
      "limit": "Kiểm định nhân quả cần thiết kế theo dõi dọc hoặc thực nghiệm ở nghiên cứu sau."
    },
    {
      "id": 29,
      "level": "Chuyên sâu",
      "topic": "Tên đề tài & Phạm vi",
      "q": "Tại sao không làm trên toàn Trường ĐHTN mà chỉ thu hẹp Khoa Kinh tế?",
      "direct": "Toàn Trường có quy mô rất lớn và đặc thù ngành khác xa nhau (Y, Sư phạm, Nông lâm…). Với 12 tháng, 15 triệu đồng và 4 sinh viên, tập trung 08 ngành Khoa Kinh tế giúp phân tầng Hamilton chặt chẽ và đề xuất khuyến nghị sát thực hơn.",
      "evidence": "CS8b §13 & đối chiếu QĐ 2835.",
      "limit": "Không ngoại suy kết quả cho sinh viên các khoa khác."
    },
    {
      "id": 30,
      "level": "Cơ bản",
      "topic": "Dự toán 3b & Quy chế",
      "q": "Khoản chi Hội thảo khoa học 985.000 đ (Tháng 9/2027) gồm những ai?",
      "direct": "01 chủ trì (75k) + 01 thư ký (60k) + 01 báo cáo viên (100k) + 15 đại biểu tham dự (50k/người = 750k), tổng đúng 985.000 đ.",
      "evidence": "Mẫu 3b Khoản 04 & Phụ lục K04 File 4.",
      "limit": "Không đếm trùng 1 người vào 2 vai trò trong cùng buổi hội thảo."
    },
    {
      "id": 31,
      "level": "Chuyên sâu",
      "topic": "Lý thuyết & Thang đo",
      "q": "Câu 29–34 ở cuối phiếu dùng để làm gì nếu không phải biến trong mô hình H1–H4?",
      "direct": "Dùng để mô tả sâu hơn bối cảnh sử dụng (công cụ AI nào, tần suất 30 ngày, mục đích dùng, khó khăn gặp phải và đề xuất hoạt động hỗ trợ từ Khoa) giúp viết phần hàm ý quản trị thực tế hơn.",
      "evidence": "Phụ lục tr. 25–26.",
      "limit": "Tách rõ khỏi 28 mục thang đo kiểm định Alpha/EFA/OLS."
    },
    {
      "id": 32,
      "level": "Bẫy chết người",
      "topic": "Dự toán 3b & Quy chế",
      "q": "Nếu sau họp Hội đồng duyệt dự toán nhưng giữa chừng giá in ấn tăng vượt 300.000 đ thì sao?",
      "direct": "Không được tự ý vượt trần VPP 2% (300.000 đ) khi quyết toán. Nhóm sẽ tối ưu khảo sát online/song song, in đúng phần thiết yếu và bám sát định mức K07 = 225.000 đ.",
      "evidence": "Quy chế Chi tiêu nội bộ ĐHTN & Mẫu 3b.",
      "limit": "Chỉ thanh toán hóa đơn hợp lệ phát sinh trong năm 2027."
    },
    {
      "id": 33,
      "level": "Chuyên sâu",
      "topic": "Chọn mẫu Hamilton",
      "q": "Tại sao gọi 1.639 SV là 'khung chọn mẫu trước sàng lọc' chứ không phải 'mẫu nghiên cứu'?",
      "direct": "Vì 1.639 là tổng sĩ số danh sách K23–K25 của 08 ngành khi chưa biết ai đã từng dùng GenAI; còn mẫu nghiên cứu thực tế là tập phiếu thu được sau khi lọc đủ điều kiện và làm sạch (mục tiêu ≥ 160).",
      "evidence": "CS8b §13–14, Bảng 1.",
      "limit": "Sẽ ghi nhận rõ tỷ lệ sinh viên chưa từng dùng GenAI khi khảo sát."
    },
    {
      "id": 34,
      "level": "Cơ bản",
      "topic": "Tiến độ & Nhóm thực hiện",
      "q": "Khi nào tổ chức nghiệm thu cơ sở và nộp lưu trữ?",
      "direct": "Hội thảo chuyên gia T9/2027 → Viết báo cáo tổng kết T9–T10/2027 → Nghiệm thu cấp cơ sở T11–T12/2027 → Hoàn thiện & nộp lưu trữ T12/2027.",
      "evidence": "CS8b §15.2 (Bảng 2).",
      "limit": "Bám sát mốc thời gian ký trong Hợp đồng CS12."
    },
    {
      "id": 35,
      "level": "Chuyên sâu",
      "topic": "Nền tảng NCKH",
      "q": "Em đánh giá độ tin cậy (Reliability) và độ giá trị (Validity) khác nhau thế nào?",
      "direct": "Độ tin cậy (Alpha) là 'đo nhiều lần có ra giống nhau không' (nhất quán). Độ giá trị (EFA) là 'có đo đúng thứ mình định đo không'. Một cái cân luôn sai +2kg thì rất tin cậy nhưng không giá trị.",
      "evidence": "Quy trình 2 bước Alpha → EFA trong CS8b §14.",
      "limit": "Cần đạt cả hai trước khi đưa biến vào OLS."
    }
  ],
  "recall_extra": [
    {
      "id": "R21",
      "tag": "Nền tảng",
      "prompt": "Kể 6 lớp của 'Củ hành nghiên cứu' (Saunders) và lựa chọn của bài mình?",
      "hint": "Triết lý · Tiếp cận · Phương pháp · Chiến lược · Thời gian · Kỹ thuật.",
      "answer": "Thực chứng · Diễn dịch · Định lượng (kèm thử định tính n=30) · Khảo sát · Cắt ngang · SPSS (Alpha → EFA PAF+Promax → OLS 2 khối).",
      "anchor": "Chương 01"
    },
    {
      "id": "R22",
      "tag": "Thống kê",
      "prompt": "Phân biệt Độ tin cậy (Alpha) và Độ giá trị (EFA) bằng ví dụ đời thường?",
      "hint": "Cái cân lệch 2kg.",
      "answer": "Độ tin cậy = nhất quán (cùng 1 người đo lại ra giống nhau). Độ giá trị = đo đúng thứ cần đo (cân lệch +2kg ổn định thì tin cậy nhưng không giá trị).",
      "anchor": "Chương 02 & 06"
    },
    {
      "id": "R23",
      "tag": "SPSS",
      "prompt": "Phương pháp trích và phép xoay EFA trong đề cương là gì? Vì sao?",
      "hint": "PAF + Promax.",
      "answer": "Principal Axis Factoring (PAF) + xoay xiên Promax. Hợp cho biến tiềm ẩn tâm lý có khả năng tương quan với nhau.",
      "anchor": "CS8b §14"
    },
    {
      "id": "R24",
      "tag": "OLS",
      "prompt": "Khối 1 OLS gồm những biến kiểm soát nào?",
      "hint": "4 đặc điểm nền (có GPA).",
      "answer": "Khóa/năm học, ngành học, giới tính và GPA hệ 4.",
      "anchor": "CS8b §14"
    },
    {
      "id": "R25",
      "tag": "Phụ lục",
      "prompt": "Câu 29–34 cuối phiếu dùng làm gì?",
      "hint": "Không nằm trong H1–H4.",
      "answer": "06 câu bổ sung mô tả công cụ AI, tần suất 30 ngày, mục đích, khó khăn và đề xuất hỗ trợ — phục vụ viết hàm ý thực tiễn.",
      "anchor": "Tr. 25–26"
    },
    {
      "id": "R26",
      "tag": "Chọn mẫu",
      "prompt": "1.639 SV là số gì? Cần nói chính xác thế nào trước Hội đồng?",
      "hint": "Trước sàng lọc.",
      "answer": "Là khung chọn mẫu K23–K25 của 08 ngành trước sàng lọc (chưa lọc điều kiện đã dùng GenAI).",
      "anchor": "CS8b §13"
    },
    {
      "id": "R27",
      "tag": "Tiến độ",
      "prompt": "Nghiệm thu cấp cơ sở diễn ra vào tháng mấy năm 2027?",
      "hint": "T11–T12.",
      "answer": "Tháng 11–12/2027 (sau Hội thảo T9 và viết báo cáo T9–T10).",
      "anchor": "CS8b §15.2"
    },
    {
      "id": "R28",
      "tag": "Kỹ thuật",
      "prompt": "Vì sao phải lo đa cộng tuyến (VIF) khi chạy hồi quy OLS?",
      "hint": "2 biến X quá giống nhau.",
      "answer": "Vì nếu các biến NA, PLS, AL, CT tương quan quá cao, hệ số Beta sẽ không ổn định, khó biết biến nào thực sự đóng góp.",
      "anchor": "Chương 06"
    },
    {
      "id": "R29",
      "tag": "Bẫy",
      "prompt": "Nếu H3 có Sig. > 0,05 thì phải làm gì?",
      "hint": "Liêm chính học thuật.",
      "answer": "Báo cáo trung thực là dữ liệu chưa đủ bằng chứng ủng hộ H3 và thảo luận lý do bối cảnh; tuyệt đối không chỉnh số.",
      "anchor": "Chương 09"
    },
    {
      "id": "R30",
      "tag": "Quy chế",
      "prompt": "Khoản 04 Hội thảo khoa học (985.000 đ) gồm những suất nào?",
      "hint": "1 + 1 + 1 + 15.",
      "answer": "1 chủ trì (75k) + 1 thư ký (60k) + 1 báo cáo viên (100k) + 15 đại biểu tham dự (50k).",
      "anchor": "Mẫu 3b"
    }
  ],
  "exam_15": [
    {
      "id": "E01",
      "q": "Trong thang đo GenAI-LLs của đề tài, chữ viết tắt 'AL' có nghĩa là gì?",
      "opts": [
        "Đạo đức & trách nhiệm AI",
        "Tự chủ học tập với GenAI",
        "Thuật toán học máy",
        "Phân tích nhu cầu AI"
      ],
      "ans": 1,
      "explain": "AL = Autonomous Learning with GenAI (Tự chủ học tập với GenAI, AL1–AL4). NA mới là Phân tích nhu cầu.",
      "remedy": "ch4"
    },
    {
      "id": "E02",
      "q": "Con số 1.639 sinh viên K23–K25 ở 08 ngành Khoa Kinh tế được gọi chính xác là gì?",
      "opts": [
        "Số phiếu đã thu về",
        "Khung chọn mẫu trước sàng lọc",
        "Số sinh viên chắc chắn dùng AI",
        "Cỡ mẫu tối thiểu cho EFA"
      ],
      "ans": 1,
      "explain": "1.639 là khung chọn mẫu K23–K25 trước sàng lọc; điều kiện hợp lệ là đã từng dùng GenAI.",
      "remedy": "ch3"
    },
    {
      "id": "E03",
      "q": "Tên đề tài trên QĐ 2835 khác Thuyết minh CS8b ở điểm nào sau đây?",
      "opts": [
        "Dùng 'và / sẵn sàng / toàn Trường' thay vì 'Ảnh hưởng / thích ứng / Khoa Kinh tế'",
        "Khác tên giảng viên hướng dẫn",
        "Khác tổng kinh phí 15 triệu",
        "Khác năm thực hiện"
      ],
      "ans": 0,
      "explain": "Đúng 3 điểm: quan hệ ('và' → 'Ảnh hưởng…đến'), biến Y ('sẵn sàng' → 'thích ứng'), phạm vi ('ĐHTN' → 'Khoa Kinh tế, ĐHTN').",
      "remedy": "ch12"
    },
    {
      "id": "E04",
      "q": "Mục đích của bước khảo sát thử n = 30 SV trước 01/03/2027 là gì?",
      "opts": [
        "Gộp vào mẫu chính cho đủ 190 phiếu",
        "Chạy EFA khẳng định mô hình",
        "Kiểm tra độ dễ hiểu và rà sơ bộ độ tin cậy, sau đó tách khỏi mẫu chính",
        "Tính toán hồi quy OLS"
      ],
      "ans": 2,
      "explain": "Mẫu thử n = 30 tuyệt đối KHÔNG chạy EFA và KHÔNG gộp vào mẫu chính.",
      "remedy": "ch2"
    },
    {
      "id": "E05",
      "q": "Phương pháp trích và phép xoay nhân tố EFA được ghi trong đề cương là gì?",
      "opts": [
        "PCA + Varimax",
        "PAF + Promax",
        "CFA + AMOS",
        "PLS-SEM"
      ],
      "ans": 1,
      "explain": "Đề cương dùng PAF (Principal Axis Factoring) + xoay xiên Promax, chạy tách riêng GenAI-LLs và CAAS-SF.",
      "remedy": "ch6"
    },
    {
      "id": "E06",
      "q": "Khối 1 của hồi quy OLS 2 khối đưa biến nào vào để kiểm soát nền?",
      "opts": [
        "NA, PLS, AL, CT",
        "Câu 29–34",
        "Khóa/năm học, ngành học, giới tính, GPA hệ 4",
        "Điểm CAAS-SF"
      ],
      "ans": 2,
      "explain": "Khối 1 kiểm soát đặc điểm nền gồm khóa/năm, ngành, giới tính và GPA hệ 4; Khối 2 mới thêm H1–H4.",
      "remedy": "ch6"
    },
    {
      "id": "E07",
      "q": "Nếu một thang đo có Cronbach's Alpha < 0,70 và loại mục vẫn không đạt, hướng xử lý đúng là?",
      "opts": [
        "Tự chỉnh số liệu cho lên 0,75",
        "Vẫn ép đưa vào hồi quy OLS",
        "Dừng đưa biến lỗi vào OLS, rà mục hỏi và báo cáo trung thực hạn chế",
        "Bỏ qua bước Alpha"
      ],
      "ans": 2,
      "explain": "Mốc tham khảo Alpha ≥ 0,70; nếu không đạt thì dừng và báo cáo trung thực, tuyệt đối không sửa số.",
      "remedy": "ch6"
    },
    {
      "id": "E08",
      "q": "Thiết kế thu phiếu 1 đợt (cắt ngang) cho phép kết luận gì?",
      "opts": [
        "Dùng AI giỏi chắc chắn gây ra thích ứng nghề nghiệp cao",
        "Mối liên hệ / mức độ giải thích thống kê (không khẳng định nhân quả)",
        "Chứng minh hiệu quả sau 5 năm đi làm",
        "Áp dụng cho mọi sinh viên Việt Nam"
      ],
      "ans": 1,
      "explain": "Nghiên cứu cắt ngang tự báo cáo không cho phép kết luận nhân quả tuyệt đối.",
      "remedy": "ch4"
    },
    {
      "id": "E09",
      "q": "Theo Mẫu 3b P.KHTC, chênh lệch 25.000 đ ở Khoản 09 (Quản lý chung) được xử lý ra sao?",
      "opts": [
        "Tăng tổng kinh phí lên 15.025.000 đ",
        "Trừ 25.000 đ vào thù lao sinh viên",
        "Ghi nhận Biên bản CS10: K09 từ 725k → 750k (5%), K07 từ 250k → 225k (1,5%)",
        "Giữ nguyên 725k bất kể Mẫu 3b"
      ],
      "ans": 2,
      "explain": "Giữ nguyên tổng 15.000.000 đ; K07 vẫn ≤ trần 2% (300.000 đ).",
      "remedy": "ch12"
    },
    {
      "id": "E10",
      "q": "Điểm khác biệt cốt lõi giữa đề tài của nhóm mình (HĐ 1) và HĐ 2, HĐ 3?",
      "opts": [
        "HĐ 1 đo pháp luật, HĐ 2 đo ý định, HĐ 3 đo năng lực",
        "HĐ 1 đo năng lực GenAI (4 thành phần), HĐ 2 pháp luật/bản quyền, HĐ 3 ý định dùng AI",
        "Cả 3 đề tài giống hệt nhau",
        "Chỉ khác địa bàn khảo sát"
      ],
      "ans": 1,
      "explain": "Năng lực (HĐ 1) ≠ Pháp luật (HĐ 2) ≠ Ý định (HĐ 3).",
      "remedy": "ch9"
    },
    {
      "id": "E11",
      "q": "Phân bổ Hamilton làm gì với các suất còn dư sau khi đã lấy phần nguyên?",
      "opts": [
        "Cấp tất cả cho ngành đông nhất",
        "Cấp ngẫu nhiên",
        "Cấp lần lượt cho các ngành có phần thập phân lớn nhất",
        "Bỏ luôn suất dư"
      ],
      "ans": 2,
      "explain": "Largest Remainder Method — cộng thêm 1 suất cho các ngành có phần dư lớn nhất cho đủ tròn 160.",
      "remedy": "ch3"
    },
    {
      "id": "E12",
      "q": "Nghĩa vụ gửi hồ sơ của Chủ nhiệm theo Điều 2 QĐ 2835 là gì?",
      "opts": [
        "Gửi cho 01 Thầy Chủ tịch trước ngày họp 1 tiếng",
        "Chuyển Thuyết minh đến đủ 07 thành viên Hội đồng trước ngày họp ít nhất 03 ngày",
        "Nhắn hỏi ngày giờ họp hằng ngày trên Zalo",
        "Gửi kèm cả Hồ sơ thanh toán File 4"
      ],
      "ans": 1,
      "explain": "Phải gửi đủ 07 thành viên trước ≥ 03 ngày, KHÔNG hỏi ngày giờ họp trên Zalo.",
      "remedy": "ch12"
    },
    {
      "id": "E13",
      "q": "Chỉ số ΔR² (R² change) trong OLS 2 khối cho chúng ta biết điều gì?",
      "opts": [
        "Độ tin cậy của bảng hỏi",
        "Tỷ lệ biến động của CA được 4 năng lực GenAI giải thích THÊM ngoài các biến kiểm soát Khối 1",
        "Hiện tượng đa cộng tuyến",
        "Điểm trung bình của mẫu"
      ],
      "ans": 1,
      "explain": "ΔR² là bằng chứng trực tiếp cho giá trị gia tăng của Khối 2 (H1–H4).",
      "remedy": "ch6"
    },
    {
      "id": "E14",
      "q": "Trong bộ lộ trình Mục 15.2, mốc Hội thảo khoa học và Nghiệm thu cơ sở rơi vào tháng nào?",
      "opts": [
        "Hội thảo T6 · Nghiệm thu T10",
        "Hội thảo T9 · Nghiệm thu T11–T12",
        "Hội thảo T3 · Nghiệm thu T12",
        "Không có hội thảo"
      ],
      "ans": 1,
      "explain": "Hội thảo T9/2027 → Viết báo cáo T9–T10 → Nghiệm thu cơ sở T11–T12 → Nộp lưu trữ T12.",
      "remedy": "ch11"
    },
    {
      "id": "E15",
      "q": "Đề tài cam kết chuyển giao 02 báo cáo thực chứng cho những đơn vị nào?",
      "opts": [
        "Sở Tài chính & Doanh nghiệp ngoài tỉnh",
        "Khoa Kinh tế, các Bộ môn và Phòng Công tác sinh viên",
        "Chỉ gửi GVHD",
        "Bộ Giáo dục & Đào tạo"
      ],
      "ans": 1,
      "explain": "Đúng Mục 16–17 CS8b và Slide 13.",
      "remedy": "ch5"
    }
  ],
  "micro_checks": {
    "ch1": {
      "q": "Vì sao đề tài của nhóm KHÔNG được gọi là 'nghiên cứu thực nghiệm'?",
      "opts": [
        "Vì dùng phần mềm SPSS",
        "Vì nhóm chỉ thu phiếu khảo sát tự nhiên, không chia nhóm đối chứng/tác động nhân tạo",
        "Vì cỡ mẫu ≥ 160"
      ],
      "ans": 1,
      "explain": "Chuẩn! Nghiên cứu thực nghiệm phải can thiệp/chia nhóm đối chứng; còn bài của nhóm là khảo sát cắt ngang (survey)."
    },
    "ch2": {
      "q": "Khi rà soát dữ liệu sau thu phiếu, nếu 1 bạn tích toàn bộ 28 câu đều là số '4' thì xử lý sao?",
      "opts": [
        "Giữ lại cho đủ 160 phiếu",
        "Đánh dấu là lỗi tích bừa 1 đường (straight-lining) và loại ở bước làm sạch",
        "Tự đổi vài câu sang số 3 và 5"
      ],
      "ans": 1,
      "explain": "Chính xác! Dữ liệu straight-lining làm méo độ tin cậy Alpha và EFA nên phải loại minh bạch ở bước làm sạch."
    },
    "ch3": {
      "q": "Nếu một ngành có số lẻ 18,62 suất trong phân bổ Hamilton thì phần nguyên và phần dư là bao nhiêu?",
      "opts": [
        "Phần nguyên 19, dư -0,38",
        "Phần nguyên 18, dư 0,62",
        "Làm tròn ngay lên 19 không cần xét ngành khác"
      ],
      "ans": 1,
      "explain": "Đúng! Hamilton luôn lấy phần nguyên (18) trước, rồi so sánh phần dư (0,62) giữa cả 8 ngành để cấp suất còn thiếu."
    },
    "ch4": {
      "q": "Trong bài NCKH 2027, 'AL' (Tự chủ học tập với GenAI) và 'CA' (Khả năng thích ứng nghề nghiệp) có vai trò gì?",
      "opts": [
        "AL là biến phụ thuộc, CA là biến kiểm soát",
        "AL là biến độc lập (H3), CA là biến phụ thuộc (Y)",
        "Cả hai đều là biến kiểm soát"
      ],
      "ans": 1,
      "explain": "Chính xác! 4 biến độc lập NA, PLS, AL, CT → biến phụ thuộc duy nhất CA."
    },
    "ch5": {
      "q": "Trong bộ hồ sơ gửi Hội đồng 18/12, vì sao phần Câu 1–12 (CAAS-SF) được đặt trước Câu 13–28 (GenAI-LLs)?",
      "opts": [
        "Để tách tâm lý hai khối thang đo và giảm phần nào thiên lệch trả lời theo quán tính (dù vẫn ghi nhận giới hạn CMB)",
        "Vì CAAS-SF là biến độc lập",
        "Vì SPSS yêu cầu biến phụ thuộc phải nhập ở cột đầu tiên"
      ],
      "ans": 0,
      "explain": "Đúng! Bảng hỏi đặt biến kết quả CAAS-SF (Câu 1–12) trước GenAI-LLs (Câu 13–28) kèm hướng dẫn riêng để giảm quán tính trả lời, đồng thời vẫn nêu trung thực giới hạn CMB (Podsakoff và cs., 2003)."
    },
    "ch6": {
      "q": "Tại sao kết quả Cronbach's Alpha tốt (0,85) vẫn chưa đủ để chạy thẳng hồi quy OLS?",
      "opts": [
        "Vì vẫn phải chạy EFA kiểm tra giá trị hội tụ/phân biệt (đo đúng thứ cần đo)",
        "Vì Alpha chỉ dùng cho nghiên cứu định tính",
        "Vì SPSS bắt buộc chạy ANOVA trước"
      ],
      "ans": 0,
      "explain": "Quá chuẩn! Alpha đo độ tin cậy (nhất quán), còn EFA đo độ giá trị (có gom đúng nhóm biến hay không)."
    },
    "ch7": {
      "q": "Ba tác giả trụ cột bắt buộc nhớ khi Hội đồng hỏi về nguồn gốc thang đo và lý thuyết nền?",
      "opts": [
        "Savickas & Porfeli (CCT/CAAS-SF), Lent–Brown–Hackett (SCCT), Gümüş & Kara (GenAI-LLs)",
        "Chỉ cần nhớ NQ 57 và NQ 71",
        "Chỉ cần nhớ Podsakoff và Horn"
      ],
      "ans": 0,
      "explain": "Chuẩn xác! CCT (Savickas) sinh ra CAAS-SF, SCCT (Lent và cs.) giải thích cầu nối tự tin công nghệ, còn Gümüş & Kara (2025) là thang gốc GenAI-LLs."
    },
    "ch8": {
      "q": "Trong 8 phút thuyết trình (14 slide), mốc thời gian chuẩn để nói và phần đệm an toàn là bao nhiêu?",
      "opts": [
        "Nói trọn 7:40 và giữ 0:20 đệm (= 8:00), nếu bị cắt xuống 5 phút thì đi thẳng S01 → S06 → S08 → S12",
        "Nói hết 8:00 kín đặc không chừa đệm",
        "Bỏ qua Slide 12 dự toán để nói kỹ phần Tổng quan"
      ],
      "ans": 0,
      "explain": "Đúng! Giữ nhịp 7:40 nói + 0:20 đệm giúp không bị Thầy Chủ tịch ngắt lời giữa Slide 12–13 quan trọng."
    },
    "ch9": {
      "q": "Nếu bị Hội đồng hỏi 'HĐ 1 khác gì HĐ 2 và HĐ 3 trong QĐ 2835?', 3 từ khóa cần bật ra ngay là gì?",
      "opts": [
        "HĐ 1: Năng lực GenAI (4 thành phần) · HĐ 2: Pháp luật / quyền tác giả · HĐ 3: Ý định dùng AI",
        "HĐ 1: Ý định · HĐ 2: Năng lực · HĐ 3: Pháp luật",
        "Cả 3 giống nhau chỉ khác lớp khảo sát"
      ],
      "ans": 0,
      "explain": "Chuẩn 100%! Năng lực (HĐ 1) ≠ Pháp luật (HĐ 2) ≠ Ý định (HĐ 3)."
    },
    "ch11": {
      "q": "Khi nào nhóm mới được phép dùng Hồ sơ thanh toán File 4 để theo dõi chi thực tế?",
      "opts": [
        "Ngay lúc gửi Thuyết minh lên Zalo Hội đồng",
        "Sau khi Hội đồng thông qua và ký Hợp đồng thực hiện đề tài CS12",
        "Trước khi có QĐ 2835"
      ],
      "ans": 1,
      "explain": "Chuẩn! File 4 tách riêng hoàn toàn khỏi Thuyết minh 26 trang, chỉ mở khóa theo dõi chứng từ sau khi ký Hợp đồng CS12."
    },
    "ch12": {
      "q": "Theo Mẫu 3b P.KHTC, xử lý thế nào với khoản 725.000 đ (Khoản 09) trong bản nộp ban đầu?",
      "opts": [
        "Tăng tổng dự toán lên 15.025.000 đ",
        "Xin ghi nhận vào Biên bản họp CS10: tăng K09 lên 750.000 đ (=5%) và giảm tương ứng K07 VPP từ 250.000 đ xuống 225.000 đ (1,5% ≤ 2%)",
        "Trừ 25.000 đ vào thù lao của nhóm"
      ],
      "ans": 1,
      "explain": "Chính xác tuyệt đối! Tổng kinh phí giữ nguyên 15.000.000 đ và mọi định mức trần đều tuân thủ."
    }
  },
  "emergency_playbooks": [
    {
      "id": "em1",
      "title": "1. Bị cắt giờ nói đột ngột (từ 8 phút xuống còn 5 phút)",
      "tag": "Áp lực thời gian",
      "script": "Cắt gọn phần bối cảnh chung (S03) và lộ trình chi tiết (S10), chỉ đi thẳng 4 slide xương sống: S01 (Mở bài + xin ghi nhận tên mới CS10) → S06 (Mô hình H1–H4) → S08 (Hamilton 8 ngành, ≥160 phiếu) → S12 (Dự toán 15 triệu Mẫu 3b: K09=750k, K07=225k). Kết bài mời Hội đồng góp ý."
    },
    {
      "id": "em2",
      "title": "2. Máy chiếu lỗi phông hoặc mất Slide PowerPoint",
      "tag": "Sự cố kỹ thuật",
      "script": "Luôn thủ sẵn 3 bản trong USB: `.pptx`, `.ppsx` và `.pdf` (PDF không bao giờ lệch phông). Nếu máy phòng họp hỏng hẳn, mở bản PDF/Thuyết minh in sẵn trên tay và nói tự tin theo 3 câu hỏi gốc ở Chương 01."
    },
    {
      "id": "em3",
      "title": "3. Bị hỏi gắt khoản chi lệch 725k → 750k",
      "tag": "Phản biện P.KHTC",
      "script": "Trả lời thẳng: 'Dạ em xin ghi nhận theo đúng Mẫu 3b của Phòng KHTC: Khoản 09 cố định 5% = 750.000 đ, và điều chỉnh giảm tương ứng Khoản 07 (VPP) từ 250.000 đ xuống 225.000 đ (1,50% ≤ trần 2%). Tổng kinh phí giữ nguyên 15.000.000 đ và em xin phép ghi nhận vào Biên bản họp CS10 ạ.'"
    },
    {
      "id": "em4",
      "title": "4. Bị hỏi 'Có trùng với 2 đề tài AI ở HĐ 2 và HĐ 3 không?'",
      "tag": "Rủi ro trùng đề tài",
      "script": "Nêu đúng 3 từ khóa phân biệt: 'HĐ 2 đi sâu khía cạnh PHÁP LUẬT / quyền tác giả; HĐ 3 đo Ý ĐỊNH dùng AI; còn đề tài nhóm em đo NĂNG LỰC sử dụng GenAI (NA, PLS, AL, CT) gắn với khả năng thích ứng nghề nghiệp CAAS-SF của sinh viên Khoa Kinh tế ạ.'"
    },
    {
      "id": "em5",
      "title": "5. Bị hỏi một câu quá sâu ngoài tầm chuẩn bị hiện tại",
      "tag": "Bản lĩnh học thuật",
      "script": "Tuyệt đối KHÔNG bịa số hay cãi cố! Nói bình tĩnh: 'Dạ em cảm ơn Thầy/Cô đã chỉ ra điểm rất hay này. Trong phạm vi đề cương hiện tại nhóm em chưa kiểm định sâu khía cạnh đó; em xin phép ghi chép đầy đủ vào Biên bản để trao đổi cùng Cô hướng dẫn và bổ sung vào bản hoàn thiện sau họp ạ.'"
    }
  ],
  "efa_scenarios": [
    {
      "id": "good",
      "title": "Kịch bản A · Hội tụ đẹp (ĐẠT)",
      "kmo": "0,842",
      "bartlett": "0,000",
      "tve": "64,2%",
      "status": "ok",
      "verdict": "ĐI TIẾP → Compute biến đại diện & chạy OLS 2 khối.",
      "note": "Mọi mục đều tải ≥ 0,50 vào đúng nhân tố lý thuyết của nó, không có tải chéo đáng ngại.",
      "rows": [
        {
          "item": "NA1",
          "f1": 0.78,
          "f2": 0.09
        },
        {
          "item": "NA2",
          "f1": 0.81,
          "f2": 0.04
        },
        {
          "item": "NA3",
          "f1": 0.75,
          "f2": 0.12
        },
        {
          "item": "CT1",
          "f1": 0.08,
          "f2": 0.83
        },
        {
          "item": "CT2",
          "f1": 0.05,
          "f2": 0.79
        },
        {
          "item": "CT3",
          "f1": 0.14,
          "f2": 0.72
        }
      ]
    },
    {
      "id": "cross",
      "title": "Kịch bản B · Tải chéo (Cross-loading)",
      "kmo": "0,765",
      "bartlett": "0,000",
      "tve": "56,8%",
      "status": "warn",
      "verdict": "XEM XÉT LOẠI MỤC → Loại NA3 (tải chéo ở cả F1 & F2) rồi chạy lại EFA.",
      "note": "Mục NA3 bám đồng thời F1 (0,52) và F2 (0,48) — chênh lệch quá nhỏ nên làm mờ ranh giới giữa NA và CT.",
      "rows": [
        {
          "item": "NA1",
          "f1": 0.79,
          "f2": 0.07
        },
        {
          "item": "NA2",
          "f1": 0.76,
          "f2": 0.11
        },
        {
          "item": "NA3",
          "f1": 0.52,
          "f2": 0.48
        },
        {
          "item": "CT1",
          "f1": 0.09,
          "f2": 0.82
        },
        {
          "item": "CT2",
          "f1": 0.06,
          "f2": 0.77
        },
        {
          "item": "CT3",
          "f1": 0.13,
          "f2": 0.74
        }
      ]
    },
    {
      "id": "stop",
      "title": "Kịch bản C · KMO thấp & Tải yếu (NHÁNH DỪNG)",
      "kmo": "0,441",
      "bartlett": "0,184",
      "tve": "37,5%",
      "status": "stop",
      "verdict": "DỪNG NGAY → Không đủ điều kiện chạy EFA/OLS. Rà lại lỗi nhập liệu hoặc cỡ mẫu.",
      "note": "KMO < 0,50 và Bartlett Sig. > 0,05 chứng tỏ các câu hỏi rời rạc, không phù hợp trích nhân tố.",
      "rows": [
        {
          "item": "NA1",
          "f1": 0.41,
          "f2": 0.22
        },
        {
          "item": "NA2",
          "f1": 0.36,
          "f2": 0.19
        },
        {
          "item": "NA3",
          "f1": 0.28,
          "f2": 0.31
        },
        {
          "item": "CT1",
          "f1": 0.17,
          "f2": 0.44
        },
        {
          "item": "CT2",
          "f1": 0.24,
          "f2": 0.38
        },
        {
          "item": "CT3",
          "f1": 0.11,
          "f2": 0.29
        }
      ]
    }
  ],
  "worked_cases": [
    {
      "id": "wc1",
      "chapter": "ch3",
      "title": "Ca thực chiến 01 · Từ khung 1.639 SV → Hamilton 160 → Rút lớp dự phòng & tách mẫu thử n = 30",
      "anchor": "CS8b §§13–14 · Bảng 1 · Không phải kết quả thu thật",
      "prompt": "Giả sử đến ngày 18/03/2027 (giữa đợt khảo sát), ngành Kinh tế mới thu được 22/32 phiếu hợp lệ vì lớp chính hôm đó nhiều bạn vắng học hoặc chưa từng dùng GenAI. Trong khi đó ngành Kế toán đã dư 41/34 phiếu. Nhóm có được lấy 7 phiếu dư của Kế toán bù cho ngành Kinh tế để tròn 160 không?",
      "worked_answer": "1) Tuyệt đối KHÔNG lấy phiếu dư của Kế toán bù sang chỉ tiêu của ngành Kinh tế (làm vậy sẽ méo cơ cấu phân tầng Hamilton).\n2) Quy trình đúng: giữ nguyên toàn bộ phiếu hợp lệ của Kế toán (không loại phiếu hợp lệ vượt chỉ tiêu), đồng thời kích hoạt mở lớp dự phòng của ngành Kinh tế theo đúng thứ tự đã khóa trong danh sách 07 lớp dự phòng.\n3) Tách riêng 30 phiếu khảo sát thử trước 01/03/2027 (chỉ dùng phỏng vấn nhận thức + rà chữ) — tuyệt đối không nhập vào tập ≥ 160 phiếu chính thức.\n4) Khi báo cáo (theo CS8b §14.2b), tách rõ 5 tầng số liệu: Khung 1.639 SV (K23–K25) → Số được mời tại 9 lớp chính (315–519 SV) → Số phản hồi → Số đủ điều kiện đã từng dùng GenAI → Số phiếu hợp lệ sau làm sạch (≥ 160).",
      "likely_mistake": "Nhầm 1.639 là 'số người đã dùng AI', hoặc lấy phiếu dư ngành lớn đắp sang ngành thiếu, hoặc gộp n = 30 phiếu thử vào mẫu chính cho đẹp số 190.",
      "defense_30s": "Dạ thưa Thầy/Cô, 1.639 SV là khung chọn mẫu K23–K25 của 08 ngành trước sàng lọc. Nếu ngành nào thiếu chỉ tiêu 160 sau mốc rà soát, nhóm mở lớp dự phòng cùng ngành trong 07 lớp đã khóa sẵn, không lấy ngành khác bù chéo và tuyệt đối không gộp 30 phiếu thử nghiệm vào mẫu chính ạ."
    },
    {
      "id": "wc2",
      "chapter": "ch6",
      "title": "Ca thực chiến 02 · Xử lý khi Cronbach's Alpha < 0,70 & đọc bảng Item-Total Statistics",
      "anchor": "CS8b §14.2d · Mô phỏng học tập",
      "prompt": "Trong SPSS (Mô phỏng học tập), thang NA gồm NA1–NA4 ra Cronbach's Alpha = 0,642 (< 0,70), trong đó mục NA3 có Corrected Item-Total Correlation (CITC) = 0,214 và Cronbach's Alpha if Item Deleted = 0,741. Nhóm bấm xóa thẳng NA3 ngay lập tức hay phải kiểm tra gì trước?",
      "worked_answer": "1) KHÔNG xóa máy móc chỉ nhìn con số! Kiểm tra 3 bước tuần tự:\n   • Bước A (Dữ liệu & mã hóa): Xem lại file Excel gốc xem NA3 có bị lệch cột khi nhập, mã hóa ngược nhầm (dù thang gốc không đảo chiều), hay sót phiếu tích bừa 1 đường (straight-lining) không.\n   • Bước B (Nội dung mục hỏi): Đọc lại câu chữ NA3 ('Ở từng giai đoạn giải quyết một vấn đề, tôi có thể quyết định mình có cần dùng công cụ AI tạo sinh hay không') xem sinh viên có hiểu nhầm sang ý khác không.\n   • Bước C (Quyết định): Chỉ khi đã loại trừ lỗi nhập liệu và xác nhận về mặt nội dung (3 mục còn lại NA1, NA2, NA4 vẫn đại diện đủ khái niệm Phân tích nhu cầu và đủ ≥ 3 mục cho EFA), mới loại NA3 và ghi rõ lý do trong báo cáo. Nếu loại xong Alpha vẫn < 0,70 thì DỪNG, không ép đưa NA vào OLS.",
      "likely_mistake": "Xóa hàng loạt 2–3 mục để cố kéo Alpha lên ≥ 0,70 khiến thang đo chỉ còn 1–2 mục mất tính đại diện khái niệm, hoặc vẫn ép chạy OLS khi Alpha hỏng.",
      "defense_30s": "Dạ theo đúng CS8b §14.2d, mốc 0,70 và CITC 0,30 là ngưỡng tham khảo chứ không phải lệnh xóa máy móc. Khi gặp mục có CITC < 0,30, nhóm rà lỗi nhập liệu và nội dung câu chữ trước; chỉ loại nếu hợp lý về lý thuyết và vẫn còn ≥ 3 mục, còn nếu thang vẫn không đạt chuẩn thì dừng đưa vào OLS và báo cáo trung thực hạn chế ạ."
    },
    {
      "id": "wc3",
      "chapter": "ch6",
      "title": "Ca thực chiến 03 · Đọc Pattern Matrix vs. Structure Matrix khi EFA (PAF + Promax) tải chéo",
      "anchor": "CS8b §14.2d · Horn (1965) · Mô phỏng học tập",
      "prompt": "Chạy EFA (PAF + Promax) riêng cho 16 mục GenAI-LLs thu được KMO = 0,765, Bartlett Sig. = 0,000. Trong Pattern Matrix, mục NA3 tải đồng thời Nhân tố 1 (0,52) và Nhân tố 2 (0,48). Vì sao phải nhìn Pattern Matrix trước Structure Matrix và xử lý tiếp thế nào?",
      "worked_answer": "1) Với phép xoay xiên Promax (các nhân tố được phép tương quan nhau), **Pattern Matrix** cho biết hệ số tải thuần (đóng góp riêng của từng nhân tố lên biến quan sát sau khi kiểm soát nhân tố khác), còn **Structure Matrix** bị pha trộn thêm tương quan giữa các nhân tố. Do đó đánh giá hội tụ/phân biệt phải đọc **Pattern Matrix** trước.\n2) Mục NA3 tải 0,52 ở F1 và 0,48 ở F2 (chênh lệch |0,52 − 0,48| = 0,04 < 0,20) → vi phạm độ phân biệt (cross-loading).\n3) Cách xử lý: kiểm tra đối chiếu số nhân tố qua Parallel Analysis (Horn, 1965) và scree plot; rà nội dung NA3 (xem có bị hiểu lẫn sang Tư duy phản biện không); loại 1 mục tải chéo nặng nhất rồi chạy lại toàn bộ EFA và kiểm tra lại Alpha cho nhóm biến sau khi loại.\n4) Nếu một thành phần không tách được cấu trúc ổn định → không tính điểm riêng hay kết luận giả thuyết tương ứng bị bác bỏ.",
      "likely_mistake": "Chạy chung 28 mục GenAI-LLs + CAAS-SF vào 1 lần EFA (sai thiết kế tách thang), hoặc dùng mặc định PCA + Varimax của SPSS, hoặc đọc nhầm Structure Matrix.",
      "defense_30s": "Dạ nhóm tách riêng EFA cho GenAI-LLs và CAAS-SF, dùng PAF + Promax kết hợp đối chiếu phân tích song song Horn (1965). Khi đọc bảng xoay xiên, nhóm đọc Pattern Matrix để tách tải thuần; nếu có mục tải chéo chênh < 0,20 thì rà nội dung, loại từng mục một và chạy lại từ đầu; nếu nhân tố không tách được thì dừng diễn giải riêng nhân tố đó ạ."
    },
    {
      "id": "wc4",
      "chapter": "ch6",
      "title": "Ca thực chiến 04 · Đọc Hồi quy OLS 2 khối (GPA hệ 4 → +4 biến GenAI) & kỷ luật không suy nhân quả",
      "anchor": "CS8b §14.2d · Mô phỏng học tập",
      "prompt": "Trong bảng Model Summary (Mô phỏng học tập), Khối 1 (Giới tính, Khóa, Ngành giả, GPA hệ 4) giải thích R² = 12,5%. Khối 2 thêm NA, PLS, AL, CT nâng R² = 30,9% (ΔR² = +18,4%), nhưng trong bảng Coefficients thấy AL có Sig. = 0,218 và tất cả VIF đều từ 1,45 đến 2,38. Đọc kết quả này thế nào cho chuẩn Hội đồng?",
      "worked_answer": "1) **Model Summary:** Khối 2 đóng góp thêm ΔR² = 18,4% phương sai của CA sau khi đã kiểm soát 4 biến nền (trong đó có GPA hệ 4). Tuy nhiên phải lưu ý nhóm có thiết kế cụm lớp nên khi chưa đủ điều kiện độc lập sai số chuẩn cụm thì tập trung báo cáo R², ΔR² và độ lớn hệ số B/β một cách thận trọng.\n2) **Coefficients & VIF:** Mọi VIF < 5 (1,45–2,38) → không có dấu hiệu đa cộng tuyến nghiêm trọng. Các biến có hệ số dương hỗ trợ xu hướng cùng chiều; riêng AL có Sig. = 0,218 (> 0,05) → chưa đủ bằng chứng ủng hộ H3 trong mẫu mô phỏng này (không được phép tự sửa số!).\n3) **Kiểm tra chéo giả định:** Rà biểu đồ phần dư chuẩn hóa và khoảng cách Cook để phát hiện quan sát ảnh hưởng bất thường.\n4) **Kỷ luật phát ngôn:** Nói 'liên hệ cùng chiều / giải thích thống kê thêm 18,4% biến thiên điểm CA' — TUYỆT ĐỐI không nói 'dùng GenAI làm tăng CA'.",
      "likely_mistake": "Quên đưa GPA hệ 4 vào Khối 1, nhầm R² với ΔR², khẳng định 'GenAI gây ra tăng thích ứng nghề nghiệp', hoặc báo cáo p-value / khoảng tin cậy 95% theo mặc định và kết luận ý nghĩa thống kê khi mẫu rút theo cụm lớp chưa đủ điều kiện suy luận (CS8b §14.2d).",
      "defense_30s": "Dạ nhóm đưa giới tính, khóa, ngành (nhóm tham chiếu Kế toán) và GPA hệ 4 vào Khối 1 trước để cô lập học lực nền, sau đó mới đưa NA, PLS, AL, CT vào Khối 2 để đọc phần đóng góp thêm ΔR² và kiểm tra VIF < 5, Cook. Vì thu phiếu cắt ngang theo cụm lớp, nhóm luôn báo cáo thận trọng và không suy diễn nhân quả ạ."
    },
    {
      "id": "wc5",
      "chapter": "ch12",
      "title": "Ca thực chiến 05 · Đối chiếu tên QĐ 2835 ↔ CS8b & xử lý chênh 25.000 đ Mẫu 3b vào Biên bản CS10",
      "anchor": "QĐ 2835 · CS8b §1, §19 · Mẫu 3b",
      "prompt": "Ngay phần đầu và cuối buổi họp xét duyệt đề cương theo QĐ 2835, Chủ tịch hỏi tên đề tài khác Quyết định, còn Thầy Nguyễn Anh Tuấn (P.KHTC) hỏi vì sao Khoản 09 trong Thuyết minh ghi 725.000 đ mà Mẫu 3b là 750.000 đ. Xử lý cả hai điểm trên chỉ trong 45 giây thế nào?",
      "worked_answer": "1) **Về tên đề tài lệch QĐ 2835:** Thừa nhận thẳng 3 điểm chỉnh theo hướng dẫn của GVHD (đổi 'và' → 'Ảnh hưởng…đến'; 'sẵn sàng' → 'thích ứng' theo thang CAAS-SF; thu hẹp 'toàn Trường' → 'Khoa Kinh tế' cho khả thi 12 tháng/15 triệu) và báo cáo hồ sơ Khoa đã nộp tên mới — kính xin Hội đồng ghi nhận tên CS8b vào Biên bản họp CS10.\n2) **Về dự toán Mẫu 3b:** Giữ nguyên tổng 15.000.000 đ (100% nguồn Trường). Ghi nhận vào CS10 việc tăng K09 (Quản lý chung) đúng định mức cố định 5% = 750.000 đ (+25.000 đ), đồng thời giảm bù K07 (VPP, in ấn) từ 250.000 đ xuống 225.000 đ (1,50% ≤ trần 2% = 300.000 đ).\n3) **Về File 4:** Nhấn mạnh Hồ sơ thanh toán File 4 tách riêng khỏi Thuyết minh 26 trang và chỉ mở dùng sau khi ký Hợp đồng CS12.",
      "likely_mistake": "Cộng thêm 25k thành 15.025.000 đ (sai trần kinh phí), trừ vào thù lao K01, hoặc quên xin ghi nhận vào Biên bản CS10 khiến sau này vướng thủ tục ký CS12.",
      "defense_30s": "Dạ em xin phép trình bày theo tên mới phạm vi Khoa Kinh tế để phù hợp thang đo CAAS-SF và nguồn lực 15 triệu; về dự toán theo Mẫu 3b P.KHTC, em xin ghi nhận vào Biên bản CS10 mức K09 cố định 5% = 750.000 đ và điều chỉnh giảm tương ứng K07 VPP còn 225.000 đ (1,5% ≤ trần 2%), tổng vẫn giữ nguyên 15.000.000 đ ạ."
    },
    {
      "id": "wc6",
      "chapter": "ch9",
      "title": "Ca thực chiến 06 · Phân biệt Họp Đề cương (QĐ 2835) vs. Nghiệm thu T11–T12/2027 & bẫy giả thuyết không đạt",
      "anchor": "QĐ 2835 · CS8b §15.2 · Bảng 2",
      "prompt": "Phân biệt rõ vai trò của buổi họp xét duyệt đề cương tháng 12/2026 (QĐ 2835) với buổi nghiệm thu cấp cơ sở T11–T12/2027. Nếu đến tháng 11/2027 nghiệm thu mà dữ liệu thật cho thấy H3 không có ý nghĩa thống kê thì bài có bị rớt không?",
      "worked_answer": "1) **Hai mốc hoàn toàn khác nhau:**\n   • **Tháng 12/2026 (QĐ 2835, hạn trước 28/12):** Bảo vệ *đề cương* (câu hỏi nghiên cứu, khoảng trống, 28 mục thang đo, phân bổ Hamilton, dự toán 15 triệu) → đích là được thông qua để ký Hợp đồng CS12.\n   • **Tháng 11–12/2027 (Mục 15.2 Bảng 2):** Bảo vệ *kết quả thật* sau khảo sát T3–T4, SPSS T6–T8, Hội thảo T9 và báo cáo T9–T10 → đích là giao đủ 01 Báo cáo tổng kết + 01 Báo cáo khuyến nghị + dữ liệu sạch.\n2) **Nếu H3 không đạt ý nghĩa thống kê ở T11–T12/2027:** Bài KHÔNG hỏng. Nhóm báo cáo trung thực H3 chưa được dữ liệu ủng hộ, phân tích lý do thực tiễn (vd: tự học với AI ở SV mới dừng ở mức hỏi bài thụ động nếu thiếu tư duy phản biện CT), giữ nguyên các khuyến nghị dựa trên phần dữ liệu hợp lệ và nêu hạn chế cỡ mẫu/thiết kế cắt ngang.",
      "likely_mistake": "Nói như đã có kết quả ngay tại buổi duyệt đề cương tháng 12/2026, hoặc nghĩ rằng một giả thuyết không có ý nghĩa thống kê là đề tài thất bại.",
      "defense_30s": "Dạ ở giai đoạn xét duyệt đề cương, H1–H4 là giả thuyết kiểm định chứ chưa phải kết quả. Khi nghiệm thu cuối năm 2027 (T11–T12), nếu dữ liệu thực tế cho thấy một thành phần chưa có liên hệ đáng kể, nhóm sẽ báo cáo trung thực và lý giải bối cảnh thực tiễn chứ tuyệt đối không sửa số liệu ạ."
    }
  ],
  "spss_decoders": [
    {
      "id": "dec_alpha",
      "title": "Bộ giải mã SPSS 1 · Reliability & Item-Total Statistics (Mô phỏng NA)",
      "prompt": "Bấm vào từng con số tô sáng trong bảng SPSS mô phỏng để xem cách đọc và quyết định chuẩn Hội đồng.",
      "headers": [
        "Biến",
        "Scale Mean if Deleted",
        "CITC (Corrected Item-Total)",
        "Alpha if Item Deleted",
        "Nhận định"
      ],
      "rows": [
        [
          "NA1",
          "11,42",
          {
            "id": "a_c1",
            "text": "0,612"
          },
          {
            "id": "a_d1",
            "text": "0,540"
          },
          "Giữ"
        ],
        [
          "NA2",
          "11,58",
          {
            "id": "a_c2",
            "text": "0,584"
          },
          {
            "id": "a_d2",
            "text": "0,558"
          },
          "Giữ"
        ],
        [
          "NA3",
          "11,05",
          {
            "id": "a_c3",
            "text": "0,214"
          },
          {
            "id": "a_d3",
            "text": "0,741"
          },
          "Cảnh báo!"
        ],
        [
          "NA4",
          "11,49",
          {
            "id": "a_c4",
            "text": "0,551"
          },
          {
            "id": "a_d4",
            "text": "0,572"
          },
          "Giữ"
        ],
        [
          "Tổng thang NA (4 mục)",
          "—",
          "Alpha chung =",
          {
            "id": "a_tot",
            "text": "0,642"
          },
          "Chưa đạt ≥ 0,70"
        ]
      ],
      "cells": [
        {
          "id": "a_tot",
          "label": "Cronbach's Alpha tổng = 0,642 (< 0,70)",
          "ok": false,
          "explain": "Mốc tham khảo trong CS8b §14.2d là α ≥ 0,70. Với 0,642, thang NA chưa đủ độ nhất quán nội tại để tạo biến tổng đưa thẳng vào OLS.",
          "defense": "Dạ thấy α = 0,642 dưới mốc 0,70 nên nhóm không chạy tiếp mù quáng mà soi bảng Item-Total để tìm nguyên nhân."
        },
        {
          "id": "a_c3",
          "label": "NA3 có CITC = 0,214 (< 0,30)",
          "ok": false,
          "explain": "Corrected Item-Total Correlation đo tương quan của NA3 với tổng 3 mục còn lại. Dưới 0,30 chứng tỏ NA3 đang 'lạc nhịp' so với NA1, NA2, NA4.",
          "defense": "Dạ nhóm kiểm tra lại dữ liệu nhập và câu chữ NA3 trước khi quyết định loại."
        },
        {
          "id": "a_d3",
          "label": "Alpha if Item Deleted = 0,741",
          "ok": true,
          "explain": "Nếu loại NA3 (sau khi đã rà lỗi nhập liệu và xét nội dung hợp lý), Alpha của 3 mục còn lại tăng từ 0,642 lên 0,741 (đạt ≥ 0,70) và vẫn giữ đủ ≥ 3 mục cho EFA.",
          "defense": "Dạ chỉ loại NA3 nếu kiểm tra thấy câu chữ gây hiểu lệch và còn đủ 3 mục đại diện cho Phân tích nhu cầu."
        },
        {
          "id": "a_c1",
          "label": "NA1 có CITC = 0,612 (≥ 0,30)",
          "ok": true,
          "explain": "Tương quan biến–tổng đạt rất tốt, nếu bỏ NA1 thì Alpha tụt xuống 0,540 → tuyệt đối giữ lại.",
          "defense": "Dạ NA1 đóng góp tích cực vào độ nhất quán của thang Phân tích nhu cầu."
        },
        {
          "id": "a_c2",
          "label": "NA2 có CITC = 0,584 (≥ 0,30)",
          "ok": true,
          "explain": "Đạt chuẩn tốt; bỏ NA2 khiến Alpha giảm còn 0,558.",
          "defense": "Dạ NA2 bám sát biến tiềm ẩn NA."
        },
        {
          "id": "a_c4",
          "label": "NA4 có CITC = 0,551 (≥ 0,30)",
          "ok": true,
          "explain": "Đạt chuẩn tốt; bỏ NA4 khiến Alpha giảm còn 0,572.",
          "defense": "Dạ giữ nguyên NA4 trong thang đo."
        },
        {
          "id": "a_d1",
          "label": "Alpha nếu xóa NA1 = 0,540",
          "ok": true,
          "explain": "Thấp hơn Alpha hiện tại (0,642) nên không bao giờ xóa NA1.",
          "defense": "Giữ NA1."
        },
        {
          "id": "a_d2",
          "label": "Alpha nếu xóa NA2 = 0,558",
          "ok": true,
          "explain": "Thấp hơn Alpha hiện tại (0,642) nên giữ NA2.",
          "defense": "Giữ NA2."
        },
        {
          "id": "a_d4",
          "label": "Alpha nếu xóa NA4 = 0,572",
          "ok": true,
          "explain": "Thấp hơn Alpha hiện tại (0,642) nên giữ NA4.",
          "defense": "Giữ NA4."
        }
      ]
    },
    {
      "id": "dec_efa",
      "title": "Bộ giải mã SPSS 2 · KMO, Bartlett & Pattern Matrix (PAF + Promax · Mô phỏng)",
      "prompt": "Bấm từng chỉ số EFA bên dưới để biết điều kiện dừng hay đi tiếp theo CS8b §14.2d.",
      "headers": [
        "Chỉ số / Biến",
        "Nhân tố 1 (NA)",
        "Nhân tố 2 (CT)",
        "Giải thích"
      ],
      "rows": [
        [
          "KMO & Bartlett",
          {
            "id": "e_kmo",
            "text": "KMO = 0,765"
          },
          {
            "id": "e_bart",
            "text": "Sig. = 0,000"
          },
          "Đạt điều kiện chạy EFA"
        ],
        [
          "NA1",
          {
            "id": "e_na1",
            "text": "0,79"
          },
          "0,07",
          "Hội tụ tốt vào F1"
        ],
        [
          "NA3",
          {
            "id": "e_na3_1",
            "text": "0,52"
          },
          {
            "id": "e_na3_2",
            "text": "0,48"
          },
          "Tải chéo (chênh 0,04 < 0,20)"
        ],
        [
          "CT1",
          "0,09",
          {
            "id": "e_ct1",
            "text": "0,82"
          },
          "Hội tụ tốt vào F2"
        ]
      ],
      "cells": [
        {
          "id": "e_kmo",
          "label": "KMO = 0,765 (ngưỡng ≥ 0,50)",
          "ok": true,
          "explain": "KMO ≥ 0,50 (và ≥ 0,70 là mức khá tốt) cho thấy tương quan riêng phần đủ lớn để dữ liệu thích hợp trích nhân tố.",
          "defense": "Dạ KMO = 0,765 cho phép nhóm tiếp tục đọc cấu trúc nhân tố trên Pattern Matrix."
        },
        {
          "id": "e_bart",
          "label": "Bartlett's Test Sig. = 0,000 (< 0,05)",
          "ok": true,
          "explain": "Bác bỏ giả thuyết ma trận tương quan là ma trận đơn vị — các biến quan sát có tương quan tổng thể đủ để chạy EFA.",
          "defense": "Dạ Bartlett đạt Sig. < 0,05 chứng tỏ dữ liệu không rời rạc ngẫu nhiên."
        },
        {
          "id": "e_na3_1",
          "label": "NA3 tải 0,52 ở F1 và 0,48 ở F2 (Pattern Matrix)",
          "ok": false,
          "explain": "Đây là lỗi tải chéo (cross-loading) vì cả hai tải đều cao và chênh lệch chỉ 0,04 (< 0,20). Không biết NA3 thuộc về NA hay CT.",
          "defense": "Dạ nhóm không giữ nguyên NA3 mà rà câu chữ, loại NA3 và chạy lại EFA từ đầu để kiểm chứng lại."
        },
        {
          "id": "e_na3_2",
          "label": "Tải chéo sang F2 = 0,48",
          "ok": false,
          "explain": "Vì dùng xoay xiên Promax, đọc Pattern Matrix giúp phát hiện ngay tải chéo ẩn. Loại NA3 từng bước một chứ không xóa hàng loạt.",
          "defense": "Dạ nếu sau khi loại vẫn không tách được nhân tố, nhóm dừng lập điểm riêng theo CS8b §14.2d."
        },
        {
          "id": "e_na1",
          "label": "NA1 tải 0,79 vào F1 (≥ 0,50)",
          "ok": true,
          "explain": "Hệ số tải thuần 0,79 rất cao và tải bên F2 chỉ 0,07 → giá trị hội tụ và phân biệt đạt chuẩn.",
          "defense": "NA1 đại diện sạch cho nhân tố NA."
        },
        {
          "id": "e_ct1",
          "label": "CT1 tải 0,82 vào F2 (≥ 0,50)",
          "ok": true,
          "explain": "Hệ số tải 0,82 bám chặt nhân tố Tư duy phản biện.",
          "defense": "CT1 đại diện sạch cho nhân tố CT."
        }
      ]
    },
    {
      "id": "dec_ols",
      "title": "Bộ giải mã SPSS 3 · Model Summary & Coefficients OLS 2 Khối (Mô phỏng)",
      "prompt": "Bấm vào ΔR², hệ số B/Beta, Sig. của H3 (AL) và VIF để học cách trả lời chuẩn xác không vướng bẫy nhân quả.",
      "headers": [
        "Thành phần",
        "Giá trị mô phỏng",
        "Chỉ số phụ",
        "Kết luận"
      ],
      "rows": [
        [
          "Khối 1 (GPA hệ 4, Khóa, Ngành, Giới tính)",
          {
            "id": "o_r2_1",
            "text": "R² = 0,125"
          },
          "Adj. R² = 0,091",
          "Kiểm soát nền"
        ],
        [
          "Khối 2 (+ NA, PLS, AL, CT)",
          {
            "id": "o_dr2",
            "text": "ΔR² = +0,184"
          },
          "Tổng R² = 0,309",
          "GenAI giải thích thêm"
        ],
        [
          "Biến CT (H4)",
          {
            "id": "o_ct",
            "text": "B = +0,29 (β = 0,31)"
          },
          "VIF = 1,68",
          "Liên hệ dương rõ"
        ],
        [
          "Biến AL (H3)",
          {
            "id": "o_al",
            "text": "B = +0,09 · Sig. = 0,218"
          },
          {
            "id": "o_vif",
            "text": "VIF = 2,14 (< 5)"
          },
          "Chưa đủ bằng chứng H3"
        ]
      ],
      "cells": [
        {
          "id": "o_dr2",
          "label": "ΔR² = +0,184 (18,4% đóng góp thêm)",
          "ok": true,
          "explain": "Sau khi đã giữ cố định các biến kiểm soát Khối 1 (trong đó có GPA hệ 4), 4 năng lực GenAI giải thích thêm 18,4% biến thiên của điểm thích ứng nghề nghiệp CA.",
          "defense": "Dạ ΔR² = 18,4% cho thấy nhóm năng lực GenAI có liên hệ bổ sung với CA ngoài học lực GPA, nhưng vì cắt ngang nên không suy diễn nhân quả ạ."
        },
        {
          "id": "o_r2_1",
          "label": "Khối 1 R² = 0,125 (12,5%)",
          "ok": true,
          "explain": "Các biến nền (GPA hệ 4, khóa, ngành giả, giới tính) tự giải thích 12,5% biến thiên CA. Đây là lý do phải tách Khối 1 trước.",
          "defense": "Dạ đưa Khối 1 trước giúp so sánh công bằng các bạn có học lực GPA khác nhau."
        },
        {
          "id": "o_ct",
          "label": "CT: B = +0,29 (chưa chuẩn hóa), β = 0,31 (chuẩn hóa)",
          "ok": true,
          "explain": "Dùng β chuẩn hóa để so sánh biến nào trong 4 biến (NA, PLS, AL, CT) gắn mạnh nhất với CA; dùng B chưa chuẩn hóa khi viết phương trình theo điểm 1–5.",
          "defense": "Dạ trong mô phỏng này CT có hệ số chuẩn hóa β lớn nhất trong 4 thành phần."
        },
        {
          "id": "o_al",
          "label": "AL: Sig. = 0,218 (> 0,05) — không ủng hộ H3",
          "ok": false,
          "explain": "Kết quả không có ý nghĩa thống kê là chuyện bình thường trong NCKH. Nhóm báo cáo trung thực và bàn luận nguyên nhân thực tế, không chỉnh số.",
          "defense": "Dạ nếu H3 không đạt ngưỡng, nhóm giữ nguyên số thật và luận giải có thể tự học với AI chưa gắn với kỹ năng phản biện nên chưa chuyển hóa thành thích ứng nghề nghiệp ạ."
        },
        {
          "id": "o_vif",
          "label": "VIF = 2,14 (mốc tham khảo CS8b < 5)",
          "ok": true,
          "explain": "VIF < 5 cho thấy các biến độc lập không bị đa cộng tuyến nghiêm trọng (không bị chồng lấn làm méo dấu hệ số).",
          "defense": "Dạ mọi hệ số VIF dưới 5 giúp ước lượng các hệ số riêng lẻ ổn định hơn."
        }
      ]
    }
  ],
  "ch02_item_clinic": [
    {
      "bad": "Tôi biết chọn đúng công cụ AI tạo sinh và tôi luôn kiểm chứng thông tin AI đưa ra.",
      "good": "Tách thành 2 mục độc lập: NA1 (chọn công cụ) và CT3 (đối chiếu nguồn kiểm chứng).",
      "rule": "Tránh câu hỏi kép (Double-barreled)"
    },
    {
      "bad": "Bạn có đồng ý rằng dùng ChatGPT hằng ngày giúp bạn giỏi lên rất nhiều không?",
      "good": "Tôi có thể tận dụng công cụ AI tạo sinh để đạt được mục tiêu học tập của mình (Likert 1–5).",
      "rule": "Tránh câu hỏi dẫn dắt (Leading)"
    },
    {
      "bad": "Không hỏi xem sinh viên đã từng dùng AI tạo sinh hay chưa mà phát thẳng 28 câu.",
      "good": "Thông báo rõ tiêu chí 'SV K23–K25 đã từng sử dụng AI tạo sinh trong học tập' khi phát phiếu qua kênh lớp và đối chiếu Phần I–III ở bước làm sạch theo CS8b §13 & §14.2b.",
      "rule": "Bắt buộc kiểm soát điều kiện đối tượng"
    },
    {
      "bad": "Gộp chung hướng dẫn 28 câu liền một khối không tách phần.",
      "good": "Đặt CAAS-SF (Câu 1–12) trước GenAI-LLs (Câu 13–28) với lời dẫn tách biệt để giảm quán tính trả lời (vẫn ghi nhận hạn chế CMB theo Podsakoff và cs., 2003).",
      "rule": "Hạn chế thiên lệch phương pháp chung (CMB)"
    }
  ],
  "ch04_personas": [
    {
      "name": "Sinh viên A · 'Copy–Paste nhanh'",
      "profile": "PLS = 3,2 · NA = 2,5 · AL = 2,0 · CT = 1,5 | GPA 2,8",
      "ca_effect": "Thấp ở Kiểm soát & Tự tin: dễ bị động khi AI trả lời sai số liệu thực tập.",
      "lesson": "Dùng AI nhiều giờ không đồng nghĩa có năng lực GenAI cao — thiếu CT (tư duy phản biện) làm lộ khoảng trống lớn nhất."
    },
    {
      "name": "Sinh viên B · 'Làm chủ có kiểm chứng'",
      "profile": "NA = 4,5 · PLS = 4,3 · AL = 4,2 · CT = 4,5 | GPA 3,2",
      "ca_effect": "Cao đồng đều cả 4 chữ C (Quan tâm, Kiểm soát, Tò mò, Tự tin).",
      "lesson": "Hình mẫu giải thích cơ chế SCCT + CCT: trải nghiệm dùng AI thành công và tự chủ nuôi dưỡng sự tự tin thích ứng nghề nghiệp."
    },
    {
      "name": "Sinh viên C · 'Học giỏi truyền thống'",
      "profile": "GPA = 3,75 · NA = 2,8 · PLS = 2,6 · AL = 3,5 · CT = 4,0",
      "ca_effect": "CA vốn đã khá cao nhờ nền tảng học lực tốt.",
      "lesson": "Chính vì Bạn C có CA cao sẵn do GPA, mô hình OLS BẮT BUỘC phải đưa GPA hệ 4 vào Khối 1 trước để không gán nhầm công của GPA cho AI!"
    },
    {
      "name": "Sinh viên D · 'Mẫu thử n = 30 trước 01/03'",
      "profile": "Đọc câu PLS3 bị vấp cụm từ 'lời nhắc'",
      "ca_effect": "Giúp nhóm chỉnh lại thành 'câu lệnh (prompt)' dễ hiểu hơn.",
      "lesson": "Đây là vai trò cốt lõi của phỏng vấn nhận thức trên n = 30: sửa từ ngữ trước khi khóa phiếu chính thức ≥ 160."
    }
  ],
  "spss_syntax": [
    {
      "title": "1. Tính độ tin cậy Cronbach's Alpha (chạy riêng từng nhóm NA, PLS, AL, CT, CA)",
      "code": "RELIABILITY\n  /VARIABLES=NA1 NA2 NA3 NA4\n  /SCALE('NA - Phan tich nhu cau') ALL\n  /MODEL=ALPHA\n  /STATISTICS=DESCRIPTIVE SCALE\n  /SUMMARY=TOTAL."
    },
    {
      "title": "2. EFA theo PAF + Promax tách riêng GenAI-LLs (16 mục) và CAAS-SF (12 mục)",
      "code": "FACTOR\n  /VARIABLES NA1 NA2 NA3 NA4 PLS1 PLS2 PLS3 PLS4 AL1 AL2 AL3 AL4 CT1 CT2 CT3 CT4\n  /MISSING LISTWISE\n  /ANALYSIS NA1 TO CT4\n  /PRINT INITIAL KMO EXTRACTION ROTATION\n  /FORMAT SORT BLANK(.30)\n  /PLOT EIGEN\n  /CRITERIA MINEIGEN(1) ITERATE(25)\n  /EXTRACTION PAF\n  /CRITERIA ITERATE(25) DELTA(0)\n  /ROTATION PROMAX(4)."
    },
    {
      "title": "3. Tính biến đại diện (chỉ sau khi Alpha & EFA đạt chuẩn)",
      "code": "COMPUTE NA = MEAN(NA1, NA2, NA3, NA4).\nCOMPUTE PLS = MEAN(PLS1, PLS2, PLS3, PLS4).\nCOMPUTE AL = MEAN(AL1, AL2, AL3, AL4).\nCOMPUTE CT = MEAN(CT1, CT2, CT3, CT4).\nCOMPUTE CA = MEAN(CA1 TO CA12).\nEXECUTE."
    },
    {
      "title": "4. Hồi quy OLS 2 khối (Khối 1 kiểm soát gồm GPA hệ 4 → Khối 2 thêm H1–H4)",
      "code": "REGRESSION\n  /STATISTICS COEFF OUTS R ANOVA COLLIN TOL CHANGE\n  /CRITERIA=PIN(.05) POUT(.10)\n  /NOORIGIN\n  /DEPENDENT CA\n  /METHOD=ENTER GioiTinh_Nam Khoa_K24 Khoa_K25 GPA_He4\n  /METHOD=ENTER NA PLS AL CT\n  /RESIDUALS DURBIN HISTOGRAM(ZRESID)\n  /SAVE ZRESID ZPRED COOK."
    }
  ],
  "seat_qa_map": {
    "1": [
      1,
      2,
      21,
      29
    ],
    "2": [
      9,
      10,
      11,
      12,
      25,
      33
    ],
    "3": [
      5,
      6,
      7,
      8,
      22,
      26,
      31
    ],
    "4": [
      13,
      14,
      15,
      16,
      23,
      24,
      27,
      28,
      35
    ],
    "5": [
      3,
      4,
      20,
      34
    ],
    "6": [
      17,
      18,
      19,
      30,
      32
    ],
    "7": [
      1,
      2,
      17,
      20
    ]
  }
};
