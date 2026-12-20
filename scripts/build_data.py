#!/usr/bin/env python3
"""Deterministic data builder for 'Sổ tay Hội đồng · NCKH 2027'.

Reads real source files in /home/minh/Downloads/luna-gui/nckh-v9-lan-3/
without modifying them, and emits:
  - data/nckh_bundle.json
  - data/nckh_bundle.js (window.NCKH_BUNDLE for zero-CORS offline access)
"""
from __future__ import annotations

import json
import re
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

BASE = Path("/home/minh/Downloads/luna-gui/nckh-v9-lan-3")
APP = BASE / "10-so-tay-hoi-dong-nckh-2027"
NS = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}


def para_text(wp) -> str:
    parts: list[str] = []
    for node in wp.iter():
        local = node.tag.split("}")[-1]
        if local == "t" and node.text:
            parts.append(node.text)
        elif local == "br":
            parts.append("\n")
        elif local == "tab":
            parts.append(" ")
    raw = "".join(parts)
    lines = [re.sub(r"[ \t]+", " ", ln).strip() for ln in raw.splitlines()]
    return "\n".join(ln for ln in lines if ln)


def cell_lines(tc) -> list[str]:
    lines: list[str] = []
    for wp in tc.findall("./w:p", NS):
        txt = para_text(wp)
        if txt:
            lines.extend(txt.splitlines())
    return [l for l in lines if l]


def read_docx_paras_and_tables(path: Path) -> tuple[list[str], list[list[list[str]]]]:
    with zipfile.ZipFile(path) as z:
        root = ET.fromstring(z.read("word/document.xml"))
    paras: list[str] = []
    for p in root.findall(".//w:body/w:p", NS):
        txt = para_text(p)
        if txt:
            paras.append(txt.replace("\n", " "))
    tables: list[list[list[str]]] = []
    for tbl in root.findall(".//w:body/w:tbl", NS):
        rows: list[list[str]] = []
        for tr in tbl.findall("./w:tr", NS):
            cells = [
                "\n".join(cell_lines(tc))
                for tc in tr.findall("./w:tc", NS)
            ]
            rows.append(cells)
        tables.append(rows)
    return paras, tables


def extract_14_slides() -> list[dict]:
    deck_spec = json.loads((BASE / "05-slide-bao-ve-2027/deck_spec.json").read_text(encoding="utf-8"))
    _, kb_tables = read_docx_paras_and_tables(
        BASE / "05-slide-bao-ve-2027/KICH_BAN_THUYET_MINH_NCKH_2027_8_PHUT.docx"
    )
    script_rows = kb_tables[1][1:] if len(kb_tables) > 1 else []

    slides: list[dict] = []
    for i, s in enumerate(deck_spec.get("slides", []), 1):
        raw_cue = script_rows[i - 1][1] if i - 1 < len(script_rows) else ""
        raw_script = script_rows[i - 1][2] if i - 1 < len(script_rows) else ""

        # Use canonical time_range from deck_spec.json (avoids glued slide-index digits)
        time_label = s.get("time_range", "").strip()
        m_range = re.search(r"(\d+:\d+)\s*[–-]\s*(\d+:\d+)", time_label)
        start_s = 0
        end_s = 30
        if m_range:
            sm, ss = map(int, m_range.group(1).split(":"))
            em, es = map(int, m_range.group(2).split(":"))
            start_s = sm * 60 + ss
            end_s = em * 60 + es
        dur_s = int(s.get("duration_sec") or max(15, end_s - start_s))

        # Parse concise cue & pace line cleanly without gluing paragraphs
        title = s.get("title") or s.get("heading") or f"Slide {i:02d}"
        cue_lines = [ln.strip() for ln in raw_cue.splitlines() if ln.strip()]
        pace_cue = next((ln for ln in cue_lines if ln.lower().startswith("nhịp")), "")
        keywords: list[str] = []
        for ln in cue_lines:
            if ln.lower().startswith("nhịp"):
                continue
            for part in re.split(r"[;|•·]", ln):
                p = part.strip()
                if p and len(p) <= 110 and p not in keywords:
                    keywords.append(p)
        # Also pull concise talking-point fragments from script bullets when keywords are sparse
        for line in raw_script.splitlines():
            clean_ln = re.sub(r"^[•▶→\-\s]+", "", line).strip()
            if clean_ln.startswith("[CHUYỂN SLIDE") or clean_ln.startswith("[GIỮ SLIDE"):
                continue
            if clean_ln and len(keywords) < 5:
                short = clean_ln.split("→")[0].strip()
                if len(short) > 105:
                    short = short[:102].rstrip() + "…"
                if short and short not in keywords:
                    keywords.append(short)
        if not keywords:
            keywords = [title]

        slides.append({
            "index": i,
            "code": f"S{i:02d}",
            "image": f"assets/slides/slide-{i:02d}.png",
            "kicker": s.get("kicker", f"Slide {i:02d}"),
            "title": title,
            "time_label": time_label or f"{start_s//60}:{start_s%60:02d} – {end_s//60}:{end_s%60:02d}",
            "start_sec": start_s,
            "end_sec": end_s,
            "duration_sec": dur_s,
            "pace_cue": pace_cue,
            "cue": raw_cue,
            "keywords": keywords[:5],
            "script": raw_script,
            "source_anchor": f"Slide {i:02d} · Kịch bản 8 phút",
        })
    return slides


def extract_council_and_qd2835() -> dict:
    _, tables = read_docx_paras_and_tables(
        BASE / "05-slide-bao-ve-2027/TOM_TAT_QD_2835_VA_KE_HOACH_XET_DUYET_NHOM_HOANG_MINH.docx"
    )
    members = []
    if len(tables) >= 5:
        for r in tables[4][1:]:
            if len(r) >= 5:
                members.append({
                    "seat": int(r[0]) if r[0].isdigit() else len(members) + 1,
                    "name": r[1],
                    "unit": r[2],
                    "role": r[3],
                    "focus_topic": r[4],
                })
    compare_councils = []
    if len(tables) >= 6:
        for r in tables[5][1:]:
            if len(r) >= 4:
                c_name = re.sub(r"HĐ\s*(\d+)\s*\(", r"HĐ \1 (", r[0]).strip()
                diff_txt = r[3].strip()
                if c_name.startswith("HĐ 3"):
                    diff_txt = "HĐ 3 nghiên cứu ý định sử dụng AI trong học tập và nghiên cứu khoa học của sinh viên ngành Kế toán; còn nhóm mình nghiên cứu bốn thành phần năng lực sử dụng GenAI theo tự đánh giá và mối liên hệ với khả năng thích ứng nghề nghiệp trên 08 ngành Khoa Kinh tế."
                compare_councils.append({
                    "council": c_name,
                    "lead": r[1].strip(),
                    "topic_qd": r[2].strip(),
                    "difference": diff_txt,
                })
    return {
        "qd_number": "2835/QĐ-ĐHTN",
        "qd_date": "18/12/2026",
        "signer": "PGS.TS. Lê Đức Niêm (KT. Hiệu trưởng – Phó Hiệu trưởng)",
        "deadline_complete": "Trước ngày 28/12/2026",
        "send_rule": "Chuyển bản Thuyết minh chi tiết đến đủ 07 thành viên Hội đồng trước ngày họp ít nhất 03 ngày (Điều 2 QĐ 2835).",
        "total_faculty_topics": "23 đề tài (08 Giảng viên + 15 Sinh viên)",
        "our_position": "Mục II (Đề tài Sinh viên) · Hội đồng 1 · STT 9",
        "name_qd": "Năng lực sử dụng trí tuệ nhân tạo tạo sinh và mức độ sẵn sàng nghề nghiệp của sinh viên Trường Đại học Tây Nguyên",
        "name_cs8b": "Ảnh hưởng của năng lực sử dụng trí tuệ nhân tạo tạo sinh đến khả năng thích ứng nghề nghiệp của sinh viên Khoa Kinh tế, Trường Đại học Tây Nguyên",
        "name_diffs": [
            "Quan hệ: 'và' (đăng ký ban đầu) → 'Ảnh hưởng … đến' (CS8b hiện tại).",
            "Biến kết quả: 'mức độ sẵn sàng nghề nghiệp' → 'khả năng thích ứng nghề nghiệp' (gắn thang CAAS-SF).",
            "Phạm vi: 'sinh viên Trường ĐHTN' → thu hẹp khả thi 'sinh viên Khoa Kinh tế, Trường ĐHTN'."
        ],
        "say_at_meeting": (
            "Dạ thưa Thầy Chủ tịch và Quý Thầy Cô, em và Giảng viên hướng dẫn đã điều chỉnh một chút về phạm vi nghiên cứu "
            "(chỉ tập trung vào sinh viên Khoa Kinh tế) và đã nộp các giấy tờ minh chứng cho Khoa theo tên mới, nhưng Quyết định "
            "vẫn ghi theo tên cũ đăng ký ban đầu nên kính xin Hội đồng cho phép em trình bày theo tên mới và ghi nhận vào Biên bản họp ạ."
        ),
        "zalo_message": (
            "Em chào TS. Nguyễn Văn Hoá – Chủ tịch Hội đồng và Quý Thầy Cô trong Hội đồng ạ. Em là Hồ Sỹ Hoàng Minh, chủ nhiệm "
            "đề tài NCKH sinh viên STT 9 (Khoa Kinh tế). Em xin phép gửi lên nhóm bản Thuyết minh đề tài (gồm file Word và file PDF; "
            "Bảng câu hỏi khảo sát đính kèm ở trang 21–26) để Quý Thầy Cô xem trước ạ. Kính mong Quý Thầy Cô xem qua, góp ý và hướng dẫn "
            "giúp em hoàn thiện bài nghiên cứu tốt hơn ạ. Em xin trân trọng cảm ơn Quý Thầy Cô!"
        ),
        "members": members,
        "compare_councils": compare_councils,
    }


def extract_sampling() -> list[dict]:
    p = BASE / "06-ho-so-gui-hoi-dong-18-12/THUYET-MINH-2027-HO-SY-HOANG-MINH.docx"
    with zipfile.ZipFile(p) as z:
        root = ET.fromstring(z.read("word/document.xml"))
    majors = []
    for tbl in root.findall(".//w:tbl", NS):
        rows = tbl.findall("./w:tr", NS)
        if not rows:
            continue
        hdr = ["".join(t.text or "" for t in tc.findall(".//w:t", NS)).strip() for tc in rows[0].findall("./w:tc", NS)]
        if any("Ngành đào tạo" in h for h in hdr):
            for tr in rows[2:]:
                r = [re.sub(r"\s+", " ", "".join(t.text or "" for t in tc.findall(".//w:t", NS))).strip() for tc in tr.findall("./w:tc", NS)]
                if len(r) >= 8 and r[0].isdigit():
                    majors.append({
                        "stt": int(r[0]),
                        "major": r[1],
                        "code": r[2],
                        "classes_total": int(re.sub(r"\D", "", r[3]) or 0),
                        "population": int(re.sub(r"\D", "", r[4]) or 0),
                        "classes_main": int(re.sub(r"\D", "", r[5]) or 0),
                        "classes_backup": int(re.sub(r"\D", "", r[6]) or 0),
                        "quota": int(re.sub(r"\D", "", r[7]) or 0),
                    })
            break
    return majors


def extract_references() -> list[dict]:
    csl = json.loads((BASE / "08-chuan-hoa-zotero-18-12/NCKH_2027_34_TaiLieuThamKhao.csl.json").read_text(encoding="utf-8"))
    out = []
    for i, item in enumerate(csl, 1):
        authors = []
        for a in item.get("author", []):
            if "literal" in a:
                authors.append(a["literal"])
            else:
                fam = a.get("family", "")
                giv = a.get("given", "")
                authors.append(f"{fam}, {giv}".strip(", "))
        author_str = "; ".join(authors) if authors else item.get("id", "")
        year = ""
        dp = item.get("issued", {}).get("date-parts", [[]])
        if dp and dp[0]:
            year = str(dp[0][0])
        title = item.get("title", "")
        container = item.get("container-title", "") or item.get("publisher", "")
        doi = item.get("DOI", "")

        blob = f"{author_str} {title} {container}".lower()
        if any(k in blob for k in ["nghị quyết", "thông tư", "quyết định", "chính phủ", "bộ giáo dục", "bộ chính trị", "tây nguyên"]):
            tag = "Bối cảnh & Pháp lý"
        elif any(k in blob for k in ["savickas", "porfeli", "career adapt", "caas"]):
            tag = "Lý thuyết CCT & CAAS-SF"
        elif any(k in blob for k in ["lent", "brown", "hackett", "scct", "social cognitive"]):
            tag = "Lý thuyết SCCT"
        elif any(k in blob for k in ["genai", "generative ai", "chatgpt", "ai literacy", "llm", "năng lực sử dụng trí tuệ"]):
            tag = "Năng lực GenAI & Thang đo"
        elif any(k in blob for k in ["hair", "cronbach", "kaiser", "nunnally", "cohen", "kline", "podsakoff", "tabachnick", "field", "hoàng trọng"]):
            tag = "Phương pháp SPSS & Đo lường"
        else:
            tag = "Nghiên cứu thực nghiệm liên quan"

        out.append({
            "index": i,
            "id": item.get("id", f"ref-{i}"),
            "authors": author_str,
            "year": year,
            "title": title,
            "source": container,
            "doi": doi,
            "tag": tag,
        })
    return out


def extract_survey_items() -> dict:
    paras, tables = read_docx_paras_and_tables(
        BASE / "06-ho-so-gui-hoi-dong-18-12/THUYET-MINH-2027-HO-SY-HOANG-MINH.docx"
    )
    items = []
    # Table 8 = CAAS-SF (STT 1..12 -> CA1..CA12)
    # Table 9 = GenAI-LLs (STT 13..28 -> NA1..NA4, PLS1..PLS4, AL1..AL4, CT1..CT4)
    def parse_scale_table(tbl, scale_name, map_fn):
        sub_label = ""
        for r in tbl[2:]:
            if len(r) == 1 and r[0].strip():
                sub_label = r[0].strip()
                continue
            if len(r) >= 2 and r[0].strip().isdigit() and len(r[1].strip()) > 10:
                stt = int(r[0].strip())
                group, code = map_fn(stt)
                items.append({
                    "stt": stt,
                    "code": code,
                    "group": group,
                    "scale": scale_name,
                    "subdimension": sub_label,
                    "text": r[1].strip(),
                    "source_anchor": "Thuyết minh tr. 21–25 · Phụ lục Bảng câu hỏi",
                })

    if len(tables) > 8:
        parse_scale_table(tables[8], "CAAS-SF (12 mục)", lambda n: ("CA", f"CA{n}"))
    if len(tables) > 9:
        def genai_map(n: int) -> tuple[str, str]:
            idx = n - 12  # 1..16
            if 1 <= idx <= 4:
                return ("NA", f"NA{idx}")
            if 5 <= idx <= 8:
                return ("PLS", f"PLS{idx - 4}")
            if 9 <= idx <= 12:
                return ("AL", f"AL{idx - 8}")
            return ("CT", f"CT{idx - 12}")
        parse_scale_table(tables[9], "GenAI-LLs (16 mục)", genai_map)

    extra_questions = []
    q_re = re.compile(r"^Câu\s*(29|30|31|32|33|34)\b[.:]?\s*(.*)", re.IGNORECASE)
    for p in paras:
        m = q_re.match(p)
        if m:
            num = int(m.group(1))
            if not any(q["num"] == num for q in extra_questions):
                extra_questions.append({
                    "num": num,
                    "code": f"Câu {num}",
                    "text": p,
                    "source_anchor": "Thuyết minh tr. 25–26 · Phần thông tin nền & kiểm soát",
                })
    extra_questions.sort(key=lambda x: x["num"])
    return {
        "scale_count": len(items),
        "extra_count": len(extra_questions),
        "scales": items,
        "extra_questions": extra_questions,
    }


def extract_schedule() -> list[dict]:
    p = BASE / "06-ho-so-gui-hoi-dong-18-12/THUYET-MINH-2027-HO-SY-HOANG-MINH.docx"
    with zipfile.ZipFile(p) as z:
        root = ET.fromstring(z.read("word/document.xml"))
    out = []
    for tbl in root.findall(".//w:body/w:tbl", NS):
        rows = tbl.findall("./w:tr", NS)
        if not rows:
            continue
        hdr = ["".join(t.text or "" for t in tc.findall(".//w:t", NS)).strip() for tc in rows[0].findall("./w:tc", NS)]
        if any("Các nội dung, công việc thực hiện" in h for h in hdr):
            for tr in rows[1:]:
                tcs = tr.findall("./w:tc", NS)
                if len(tcs) < 5:
                    continue
                def cell_lines(tc):
                    lines = ["".join(t.text or "" for t in wp.findall(".//w:t", NS)).strip() for wp in tc.findall(".//w:p", NS)]
                    return [l for l in lines if l]
                stt = " ".join(cell_lines(tcs[0]))
                if not stt:
                    continue
                out.append({
                    "stt": stt,
                    "task": " ".join(cell_lines(tcs[1])),
                    "period": " ".join(cell_lines(tcs[2])),
                    "product": " ".join(cell_lines(tcs[3])),
                    "owners": ", ".join(cell_lines(tcs[4])),
                })
            break
    return out


def build_cs8b_19_sections() -> list[dict]:
    return [
        {"num": 1, "title": "Tên đề tài", "plain": "Ảnh hưởng của năng lực dùng AI tạo sinh (ChatGPT, Gemini…) đến khả năng thích ứng nghề nghiệp của sinh viên Khoa Kinh tế, ĐHTN.", "official": "Ảnh hưởng của năng lực sử dụng trí tuệ nhân tạo tạo sinh đến khả năng thích ứng nghề nghiệp của sinh viên Khoa Kinh tế, Trường Đại học Tây Nguyên.", "check": "Tên trên QĐ 2835 khác tên này ở 3 điểm nào?", "anchor": "CS8b §1 · tr. 1"},
        {"num": 2, "title": "Mã số đề tài", "plain": "Trường sẽ cấp mã số chính thức sau khi Hội đồng xét duyệt thông qua và ký Hợp đồng.", "official": "Để trống chờ Phòng KHHT&ĐMST cấp mã số khi phê duyệt.", "check": "Vì sao mục mã số để trống lúc nộp xét duyệt?", "anchor": "CS8b §2 · tr. 1"},
        {"num": 3, "title": "Lĩnh vực nghiên cứu", "plain": "Thuộc nhóm Khoa học Xã hội & Kinh tế (cụ thể là quản trị/nguồn nhân lực sinh viên).", "official": "Khoa học xã hội (Kinh tế & Quản trị kinh doanh).", "check": "Đề tài thuộc nhóm lĩnh vực nào?", "anchor": "CS8b §3 · tr. 1"},
        {"num": 4, "title": "Loại hình nghiên cứu", "plain": "Nghiên cứu ứng dụng: đo thực trạng bằng số liệu thật để đề xuất giải pháp cho Khoa và sinh viên.", "official": "Nghiên cứu ứng dụng (định lượng cắt ngang).", "check": "Khác gì giữa nghiên cứu cơ bản và nghiên cứu ứng dụng?", "anchor": "CS8b §4 · tr. 1"},
        {"num": 5, "title": "Thời gian thực hiện", "plain": "Làm trọn 12 tháng trong năm 2027, từ tháng 01/2027 đến tháng 12/2027.", "official": "12 tháng (từ tháng 01/2027 đến tháng 12/2027).", "check": "Nếu khảo sát trễ sang tháng 5 thì ảnh hưởng khâu nào?", "anchor": "CS8b §5 · tr. 1"},
        {"num": 6, "title": "Cơ quan chủ trì", "plain": "Trường Đại học Tây Nguyên, trực tiếp triển khai tại Khoa Kinh tế.", "official": "Trường Đại học Tây Nguyên (đơn vị quản lý chuyên môn: Khoa Kinh tế).", "check": "Đơn vị chủ trì và đơn vị phối hợp khác nhau thế nào?", "anchor": "CS8b §6 · tr. 1"},
        {"num": 7, "title": "Chủ nhiệm đề tài & GVHD", "plain": "Hồ Sỹ Hoàng Minh làm chủ nhiệm; ThS. Phạm Nghiêm Hồng Ngọc Bích hướng dẫn.", "official": "Chủ nhiệm: Hồ Sỹ Hoàng Minh (24402080, QTKD K24B). GVHD: ThS. Phạm Nghiêm Hồng Ngọc Bích.", "check": "Nghĩa vụ Chủ nhiệm theo Điều 2 QĐ 2835 là gì?", "anchor": "CS8b §7 · tr. 2"},
        {"num": 8, "title": "Thành viên tham gia (04 SV)", "plain": "Nhóm 4 sinh viên chia theo ND1–ND4: Hồ Sỹ Hoàng Minh (chủ nhiệm, ND1/3/4), Nguyễn Thị Thảo Vy (chủ trì ND2), Nguyễn Ngọc Minh Anh (ND2/3/4), Dương Mai Yến Nhi (ND1/2).", "official": "Danh sách 04 sinh viên (01 Chủ nhiệm + 03 Thành viên chính) gắn trực tiếp với từng nội dung nghiên cứu.", "check": "Mỗi thành viên chịu trách nhiệm chính ở nội dung nào?", "anchor": "CS8b §8 · tr. 2"},
        {"num": 9, "title": "Đơn vị phối hợp", "plain": "Khoa Kinh tế, Bộ môn Quản trị Kinh doanh và Phòng Công tác sinh viên phối hợp hỗ trợ thu phiếu và tiếp nhận kết quả.", "official": "03 đầu mối phối hợp trong Trường Đại học Tây Nguyên phục vụ thu thập dữ liệu và tham khảo kết quả.", "check": "Vì sao cần phối hợp Phòng CTSV?", "anchor": "CS8b §9 · tr. 2"},
        {"num": 10, "title": "Tổng quan tình hình nghiên cứu", "plain": "Điểm lại nghiên cứu trong & ngoài nước: đã có nhiều bài về AI nói chung nhưng còn thiếu đo riêng 4 năng lực cá nhân GenAI gắn với thích ứng nghề nghiệp SV Kinh tế.", "official": "Tổng hợp 34 tài liệu tham khảo (khung CCT, SCCT, năng lực GenAI, thực trạng việc làm sau tốt nghiệp).", "check": "Khoảng trống nghiên cứu lớn nhất của đề tài là gì?", "anchor": "CS8b §10 · tr. 3–7"},
        {"num": 11, "title": "Tính cấp thiết", "plain": "Nhà tuyển dụng đang cần người biết dùng AI có tư duy kiểm chứng, còn khảo sát việc làm hiện nay chỉ đo khi đã ra trường.", "official": "Cần đo năng lực sử dụng GenAI và khả năng thích ứng nghề nghiệp ngay khi sinh viên còn đang học để kịp điều chỉnh hỗ trợ.", "check": "Trả lời 1 câu: Vì sao phải làm đề tài này ngay năm 2027?", "anchor": "CS8b §11 · tr. 7–8"},
        {"num": 12, "title": "Mục tiêu nghiên cứu", "plain": "4 mục tiêu nối tiếp nhau: (1) Hệ thống lý thuyết → (2) Đo thực trạng → (3) Kiểm định H1–H4 → (4) Đề xuất giải pháp.", "official": "04 mục tiêu cụ thể tương ứng với 04 nội dung nghiên cứu (ND1–ND4).", "check": "Kể tên 4 mục tiêu theo đúng thứ tự logic.", "anchor": "CS8b §12 · tr. 8"},
        {"num": 13, "title": "Đối tượng & Phạm vi", "plain": "Khung chọn mẫu là 1.639 SV (31 lớp) K23–K25 thuộc 08 ngành Khoa Kinh tế trước sàng lọc; đối tượng đủ điều kiện là sinh viên đã từng dùng AI tạo sinh trong học tập.", "official": "Không gian: Khoa Kinh tế, ĐHTN. Khung chọn mẫu trước sàng lọc: 1.639 SV (31 lớp) K23–K25 ở 08 ngành đào tạo. Điều kiện lọc: đã từng sử dụng GenAI trong học tập. Thời gian số liệu sơ cấp: 2027.", "check": "Vì sao không khảo sát năm nhất K26 và cần nói rõ 1.639 là khung trước sàng lọc?", "anchor": "CS8b §13 · tr. 8–9"},
        {"num": 14, "title": "Phương pháp & Cách tiếp cận", "plain": "Lọc 28 câu hỏi chuẩn (từ thang quốc tế), thử 30 bạn trước, rồi phát phiếu phân tầng Hamilton 8 ngành, sau đó chạy SPSS 3 chặng.", "official": "Kết hợp CCT + SCCT; thang GenAI-LLs (16 mục: NA Phân tích nhu cầu, PLS Kỹ năng câu lệnh & ngôn ngữ, AL Tự chủ học tập, CT Tư duy phản biện) + CAAS-SF (12 mục: CA) + 6 câu bổ sung; chọn mẫu phân tầng theo cụm lớp Hamilton (9 chính + 7 dự phòng, mục tiêu ≥160 phiếu hợp lệ); Alpha (mốc ≥0,70) → EFA tách thang → OLS 2 khối.", "check": "Vì sao chọn OLS 2 khối thay vì SEM/PLS-SEM?", "anchor": "CS8b §14 · tr. 9–15"},
        {"num": 15, "title": "Nội dung & Tiến độ (15.1–15.2)", "plain": "4 chặng rõ ràng: T1–T2 chuẩn bị & thử n=30; T3–T4 thu phiếu chính thức; T6–T8 chạy SPSS; T9 hội thảo; T9–T10 viết báo cáo; T11–T12 nghiệm thu.", "official": "Bảng 2 (15.2) khóa thời gian, sản phẩm và người thực hiện cho ND1–ND4 trong 12 tháng (Hội thảo: T9/2027; Viết báo cáo: T9–T10/2027; Nghiệm thu cơ sở: T11–T12/2027; Nộp lưu trữ: T12/2027).", "check": "Khâu khảo sát chính thức và nghiệm thu diễn ra vào tháng nào?", "anchor": "CS8b §15 · tr. 15–17"},
        {"num": 16, "title": "Sản phẩm giao nộp", "plain": "01 Báo cáo tổng kết nộp Nhà trường, 01 Báo cáo khuyến nghị bàn giao Khoa Kinh tế (gửi Phòng CTSV và Nhà trường tham khảo), bộ dữ liệu sạch và biên bản hội thảo.", "official": "01 Báo cáo tổng kết đề tài & hồ sơ lưu trữ nộp Nhà trường (không bàn giao định danh người trả lời); 01 Báo cáo khuyến nghị bàn giao Khoa Kinh tế, gửi Phòng CTSV & Nhà trường tham khảo.", "check": "Sản phẩm bắt buộc phải nộp khi nghiệm thu gồm những gì?", "anchor": "CS8b §16 · tr. 17–18"},
        {"num": 17, "title": "Khả năng chuyển giao", "plain": "Báo cáo khuyến nghị bàn giao Khoa Kinh tế để xây dựng chuyên đề kỹ năng AI, gửi Phòng CTSV tư vấn nghề nghiệp và Nhà trường tham khảo; Bộ môn QTKD tham khảo kết quả tổng hợp trong giảng dạy.", "official": "Bàn giao báo cáo khuyến nghị cho Khoa Kinh tế, gửi Phòng Công tác sinh viên & Nhà trường tham khảo; Bộ môn QTKD tham khảo kết quả tổng hợp phục vụ giảng dạy.", "check": "Ai là người tiếp nhận trực tiếp hai báo cáo và sử dụng kết quả đề tài?", "anchor": "CS8b §17 · tr. 18"},
        {"num": 18, "title": "Tác động & Hiệu quả", "plain": "Giúp sinh viên hiểu rõ năng lực AI nào thực sự giúp dễ thích ứng nghề nghiệp nhất (không chỉ 'biết bấm ChatGPT').", "official": "Đóng góp học thuật (bộ dữ liệu thực chứng tại ĐHTN) và thực tiễn (định hướng đào tạo kỹ năng GenAI có trách nhiệm).", "check": "Đề tài giúp gì thiết thực cho sinh viên QTKD?", "anchor": "CS8b §18 · tr. 18–19"},
        {"num": 19, "title": "Dự toán kinh phí", "plain": "Tổng 15 triệu hoàn toàn từ Trường; lớn nhất là thù lao nhóm 11,84 triệu. Lưu ý lệch nhỏ 25k ở Khoản 09 so với Mẫu 3b.", "official": "Tổng kinh phí 15.000.000 đồng (100% nguồn Trường). Mẫu 3b chuẩn hóa: K01=11.840k, K04=985k, K07=225k, K08=1.200k, K09=750k (thay vì K07=250k, K09=725k ở bản nộp).", "check": "Khi ThS. Nguyễn Anh Tuấn hỏi về Khoản 09 thì trả lời thế nào?", "anchor": "CS8b §19 · tr. 19–20 · Mẫu 3b"},
    ]


def build_model_data() -> dict:
    return {
        "theories": [
            {
                "code": "CCT",
                "full": "Career Construction Theory (Savickas)",
                "plain": "Lý thuyết Kiến tạo nghề nghiệp: giải thích cách một người chuẩn bị tâm thế để tự xoay xở khi thị trường việc làm đổi thay — gồm 4 chữ C: Quan tâm, Kiểm soát, Tò mò và Tự tin.",
                "role": "Là cơ sở hình thành biến kết quả CA (Khả năng thích ứng nghề nghiệp, đo bằng 12 câu CAAS-SF).",
            },
            {
                "code": "SCCT",
                "full": "Social Cognitive Career Theory (Lent, Brown & Hackett)",
                "plain": "Lý thuyết Nghề nghiệp Nhận thức – Xã hội: khi bạn thấy mình làm tốt một công cụ (AI tạo sinh), bạn tự tin hơn và chủ động lập kế hoạch nghề nghiệp tốt hơn.",
                "role": "Giải thích cầu nối vì sao 4 năng lực GenAI (NA, PLS, AL, CT) được kỳ vọng tác động dương (+) lên CA.",
            },
        ],
        "nodes": [
            {"id": "NA", "label": "NA", "name": "Phân tích nhu cầu", "items": "NA1–NA4 (4 mục)", "plain": "Biết xác định mình đang cần gì và chọn đúng công cụ AI tạo sinh phù hợp để giải quyết từng bước của vấn đề.", "example": "Biết lúc nào cần dùng AI tóm tắt tài liệu, lúc nào tự làm mà không phụ thuộc AI.", "pitfall": "Đừng gọi nhầm NA là 'hiểu biết chung' — đúng theo thang GenAI-LLs là năng lực Phân tích nhu cầu.", "hyp": "H1 (+)"},
            {"id": "PLS", "label": "PLS", "name": "Kỹ năng câu lệnh và ngôn ngữ", "items": "PLS1–PLS4 (4 mục)", "plain": "Biết nhập câu lệnh (prompt) chi tiết, dùng ngôn ngữ rõ ràng để nhận được nội dung phù hợp mục tiêu học tập.", "example": "Biết đặt bối cảnh, tiêu chí và tinh chỉnh câu lệnh qua nhiều lượt để ra đúng kết quả cần.", "pitfall": "PLS không phải 'nhờ AI làm hộ bài thi' mà là kỹ năng câu lệnh và ngôn ngữ có chủ đích.", "hyp": "H2 (+)"},
            {"id": "AL", "label": "AL", "name": "Tự chủ học tập với GenAI", "items": "AL1–AL4 (4 mục)", "plain": "Biết chủ động dùng AI tạo sinh để tự học, nhận phản hồi, lập kế hoạch và theo dõi tiến độ học tập của chính mình.", "example": "Nhờ AI góp ý bài làm nháp hoặc gợi ý câu hỏi ôn tập để tự lấp lỗ hổng kiến thức.", "pitfall": "Đừng gọi nhầm AL là 'đạo đức AI' — trong bài này AL là Tự chủ học tập với GenAI.", "hyp": "H3 (+)"},
            {"id": "CT", "label": "CT", "name": "Tư duy phản biện với GenAI", "items": "CT1–CT4 (4 mục)", "plain": "Biết đặt câu hỏi xem xét lại, kiểm tra chéo nguồn và đánh giá độ chính xác câu trả lời của AI trước khi tin dùng.", "example": "Kiểm lại số liệu thống kê hoặc quy định pháp lý AI đưa ra bằng văn bản chính thức.", "pitfall": "Dễ nhầm CT với NA: NA là 'phân tích nhu cầu trước khi dùng', CT là 'kiểm chứng phản biện đầu ra của AI'.", "hyp": "H4 (+)"},
            {"id": "CA", "label": "CA", "name": "Khả năng thích ứng nghề nghiệp", "items": "CA1–CA12 (12 mục · CAAS-SF)", "plain": "Biến kết quả: mức độ sẵn sàng tâm lý và hành vi để đối phó thay đổi nghề nghiệp (Quan tâm, Kiểm soát, Tò mò, Tự tin).", "example": "Chủ động tìm hiểu ngành nghề mới, tự tin xử lý tình huống phát sinh.", "pitfall": "Không phải 'đã xin được việc' (việc làm hậu tốt nghiệp), mà là năng lực thích ứng ngay khi còn đang học.", "hyp": "Biến phụ thuộc (Y)"},
        ],
        "controls": [
            {"id": "CTRL", "label": "Biến kiểm soát (Khối 1 OLS)", "items": "Thông tin nền phần đầu phiếu", "plain": "Kiểm soát đặc điểm nền gồm khóa/năm học, ngành học, giới tính và GPA hệ 4 — đưa vào Khối 1 trước khi xét H1–H4 ở Khối 2."}
        ],
        "hypotheses": [
            {"id": "H1", "from": "NA", "to": "CA", "sign": "+", "text": "Phân tích nhu cầu (NA) khi sử dụng GenAI có quan hệ cùng chiều (+) với khả năng thích ứng nghề nghiệp."},
            {"id": "H2", "from": "PLS", "to": "CA", "sign": "+", "text": "Kỹ năng câu lệnh và ngôn ngữ (PLS) có quan hệ cùng chiều (+) với khả năng thích ứng nghề nghiệp."},
            {"id": "H3", "from": "AL", "to": "CA", "sign": "+", "text": "Tự chủ học tập với GenAI (AL) có quan hệ cùng chiều (+) với khả năng thích ứng nghề nghiệp."},
            {"id": "H4", "from": "CT", "to": "CA", "sign": "+", "text": "Tư duy phản biện với GenAI (CT) có quan hệ cùng chiều (+) với khả năng thích ứng nghề nghiệp."},
        ],
        "warning": "Mọi mũi tên H1–H4 ở giai đoạn xét duyệt chỉ là GIẢ THUYẾT nghiên cứu — tuyệt đối không nói như kết quả đã chứng minh hay khẳng định quan hệ nhân quả (vì thiết kế cắt ngang 1 thời điểm).",
    }


def build_qa_20() -> list[dict]:
    return [
        {"id": 1, "topic": "Tên đề tài & Phạm vi", "q": "Vì sao tên đề tài trên QĐ 2835 khác tên trong Thuyết minh nhóm gửi?", "direct": "Nhóm và GVHD đã thu hẹp phạm vi về sinh viên Khoa Kinh tế và chuẩn hóa tên biến theo đúng thang đo quốc tế CAAS-SF (khả năng thích ứng nghề nghiệp).", "evidence": "Hồ sơ minh chứng nộp Khoa đã dùng tên mới; đề cương này gắn với CS8b §1, §13.", "limit": "Kính xin Hội đồng cho phép trình bày theo tên mới và ghi nhận điều chỉnh vào Biên bản họp CS10."},
        {"id": 2, "topic": "Tên đề tài & Phạm vi", "q": "Đề tài của em khác gì so với đề tài về AI của HĐ 2 (Nguyễn Yến Nhi) và HĐ 3 (Nguyễn Ngọc Minh Châu)?", "direct": "HĐ 2 tập trung khía cạnh pháp luật/quyền tác giả; HĐ 3 đo 'ý định' sử dụng AI; còn đề tài em đo 'năng lực' sử dụng GenAI (4 thành phần) và gắn với thích ứng nghề nghiệp.", "evidence": "Đối chiếu bảng phân biệt 3 đề tài AI trong QĐ 2835 (18/12/2026).", "limit": "Nhóm không lặp lại nội dung pháp lý chuyên sâu hay mô hình ý định TAM/UTAUT."},
        {"id": 3, "topic": "Tên đề tài & Phạm vi", "q": "Vì sao chỉ khảo sát K23–K25 mà bỏ K26 (năm nhất)?", "direct": "Sinh viên K23–K25 đã có ít nhất 1 năm trải nghiệm học đại học và định hướng nghề nghiệp rõ hơn để trả lời câu hỏi về thích ứng nghề nghiệp.", "evidence": "CS8b §13, tổng thể 1.639 SV ở 08 ngành Khoa Kinh tế.", "limit": "Kết quả chỉ khái quát cho K23–K25 Khoa Kinh tế, không đại diện toàn Trường."},
        {"id": 4, "topic": "Tên đề tài & Phạm vi", "q": "Vì sao yêu cầu điều kiện lọc 'đã từng sử dụng GenAI trong học tập'?", "direct": "Thang GenAI-LLs đo trải nghiệm và năng lực thực tế khi tương tác với AI trong học tập; người chưa từng dùng không thể tự đánh giá các hành vi viết lệnh hay kiểm chứng.", "evidence": "CS8b §13.1b & §14.2b: thông báo rõ tiêu chí đối tượng khi gửi phiếu qua kênh lớp và đối chiếu Phần I (khóa, ngành) cùng dữ liệu Phần II–III ở bước làm sạch.", "limit": "Nhóm có ghi nhận số sinh viên được mời, phản hồi, đủ điều kiện và bị loại theo mã lớp để phản ánh trung thực độ phủ."},
        {"id": 5, "topic": "Lý thuyết & Thang đo", "q": "Vì sao nhóm rút thang GenAI-LLs từ bản gốc xuống 16 mục (4 mục/nhóm)?", "direct": "Ưu tiên giữ các mục phản ánh đúng kỹ năng cá nhân hằng ngày của sinh viên, giúp phiếu gọn 28 mục chính để giảm mệt mỏi và tăng độ trung thực.", "evidence": "CS8b §14 & Phụ lục tr. 21–24; đảm bảo mỗi nhân tố ≥ 3–4 mục để kiểm định Alpha và EFA.", "limit": "Mọi mục đều được rà độ rõ nghĩa qua khảo sát thử n = 30 trước khi chốt."},
        {"id": 6, "topic": "Lý thuyết & Thang đo", "q": "Kết hợp CCT và SCCT có bị chồng lấn không?", "direct": "Không. CCT cung cấp cấu trúc biến kết quả (CAAS-SF: thích ứng nghề nghiệp), còn SCCT giải thích cơ chế kỳ vọng vì sao năng lực công nghệ lại thúc đẩy sự thích ứng.", "evidence": "CS8b §10 & §14; hai lý thuyết bổ trợ vai trò biến kết quả – biến giải thích.", "limit": "Đây là khung khái niệm cho nghiên cứu cắt ngang, chưa kiểm định chuỗi trung gian dài hạn."},
        {"id": 7, "topic": "Lý thuyết & Thang đo", "q": "Thang CAAS-SF (12 mục) gồm 4 khía cạnh nào?", "direct": "Gồm Quan tâm, Kiểm soát, Tò mò và Tự tin — mỗi khía cạnh 3 mục.", "evidence": "Phụ lục Bảng câu hỏi tr. 24–25 (CA1–CA12).", "limit": "Khi chạy EFA sẽ kiểm tra xem dữ liệu Khoa Kinh tế có gom về 1 yếu tố tổng hay tách nhánh."},
        {"id": 8, "topic": "Lý thuyết & Thang đo", "q": "Vì sao biến NA và CT dễ nhầm nhau và nhóm tách thế nào?", "direct": "NA (Phân tích nhu cầu) đo khả năng xác định mục tiêu và chọn đúng công cụ AI tạo sinh; CT (Tư duy phản biện) đo hành vi đặt câu hỏi xem xét và kiểm chứng đầu ra AI trước khi sử dụng.", "evidence": "NA1–NA4 vs CT1–CT4 trong Bảng câu hỏi tr. 21–24.", "limit": "Sẽ kiểm tra giá trị phân biệt và đa cộng tuyến (VIF) khi chạy dữ liệu thật."},
        {"id": 9, "topic": "Chọn mẫu Hamilton", "q": "Phương pháp phần dư lớn nhất Hamilton hoạt động ra sao trên 1.639 SV?", "direct": "Tính chỉ tiêu tỷ lệ theo sĩ số từng ngành → lấy phần nguyên → còn bao nhiêu suất lẻ thì cấp lần lượt cho các ngành có phần thập phân lớn nhất cho đủ tròn 160.", "evidence": "CS8b §14 · Bảng 1 chọn mẫu 08 ngành (9 lớp chính + 7 lớp dự phòng).", "limit": "160 là chỉ tiêu phân bổ kế hoạch; mục tiêu thực tế là thu ≥ 160 phiếu hợp lệ sau làm sạch."},
        {"id": 10, "topic": "Chọn mẫu Hamilton", "q": "Khảo sát thử n = 30 SV có được gộp vào mẫu chính hay dùng để chạy EFA không?", "direct": "Không. Mẫu thử n = 30 chỉ dùng để phỏng vấn nhận thức (kiểm tra xem sinh viên có hiểu đúng câu hỏi trước khi khóa biểu mẫu hay không), sau đó tách riêng 100% khỏi mẫu chính thức.", "evidence": "CS8b §14.2b & lộ trình ND1 trước 01/03/2027.", "limit": "EFA chỉ được chạy trên mẫu chính thức ≥ 160 phiếu hợp lệ."},
        {"id": 11, "topic": "Chọn mẫu Hamilton", "q": "Nếu một lớp chính đi phát phiếu bị vắng nhiều hoặc không đủ phiếu hợp lệ thì xử lý sao?", "direct": "Nhóm đã bố trí sẵn 07 lớp dự phòng cùng ngành để rút thay thế theo đúng cấu trúc phân tầng.", "evidence": "Bảng 1 (9 lớp chính + 7 lớp dự phòng), CS8b §14.", "limit": "Vẫn ghi nhận đầy đủ số phiếu phát ra, thu về và loại bỏ trong báo cáo."},
        {"id": 12, "topic": "Chọn mẫu Hamilton", "q": "Cỡ mẫu ≥ 160 phiếu có đủ cho hồi quy OLS không?", "direct": "Với 4 biến độc lập chính (NA, PLS, AL, CT) và các biến kiểm soát, mốc ≥ 160 phiếu vượt quy tắc kinh nghiệm phổ biến cho hồi quy tuyến tính và đạt chuẩn tối thiểu để thăm dò EFA.", "evidence": "CS8b §14 · tham chiếu Tabachnick & Fidell / Hair và cs.", "limit": "Nhóm ưu tiên vượt mức 160 (dự phòng hao hụt) nếu điều kiện thu phiếu thuận lợi."},
        {"id": 13, "topic": "SPSS, OLS & Nhân quả", "q": "Vì sao chọn hồi quy OLS 2 khối thay vì SEM/PLS-SEM?", "direct": "Với quy mô NCKH SV 12 tháng, 15 triệu đồng và mục tiêu ≥160 phiếu, OLS 2 khối giúp kiểm soát biến nền ở Khối 1 rõ ràng, dễ kiểm tra giả định và phù hợp nguồn lực.", "evidence": "CS8b §14, quy trình SPSS 03 chặng.", "limit": "Khuyến nghị nghiên cứu sau có thể mở rộng cỡ mẫu lớn hơn để chạy SEM/PLS-SEM."},
        {"id": 14, "topic": "SPSS, OLS & Nhân quả", "q": "Vì sao phải chạy EFA tách riêng từng thang (GenAI-LLs riêng, CAAS-SF riêng)?", "direct": "Tránh việc các mục độc lập và phụ thuộc bị trộn chéo không đúng cơ sở lý thuyết; mỗi thang đo được chuẩn hóa theo một khung lý thuyết riêng.", "evidence": "CS8b §14 · Chặng 2 quy trình SPSS.", "limit": "Sau EFA vẫn kiểm tra tương quan chéo và hệ số VIF trong mô hình OLS."},
        {"id": 15, "topic": "SPSS, OLS & Nhân quả", "q": "Có dám khẳng định năng lực AI 'gây ra' khả năng thích ứng nghề nghiệp cao hơn không?", "direct": "Không. Vì thiết kế cắt ngang thu dữ liệu tại 1 thời điểm, đề tài chỉ kiểm định mức độ 'liên hệ/giải thích thống kê' chứ không kết luận nhân quả tuyệt đối.", "evidence": "CS8b §14 · kỷ luật diễn giải kết quả.", "limit": "Ghi rõ hạn chế thiết kế cắt ngang và dữ liệu tự báo cáo trong báo cáo tổng kết."},
        {"id": 16, "topic": "SPSS, OLS & Nhân quả", "q": "Nếu một thang đo có Cronbach's Alpha < 0,70 hoặc biến bị loại hết khi EFA thì sao?", "direct": "Dừng ngay việc đưa biến đó vào OLS; rà lại mục hỏi có hệ số tương quan biến–tổng thấp, kiểm tra lỗi nhập liệu và báo cáo trung thực hạn chế thang đo.", "evidence": "Nguyên tắc kiểm định tuần tự Chặng 1 → 2 → 3 trong CS8b §14 (mốc tham khảo Cronbach's Alpha ≥ 0,70).", "limit": "Tuyệt đối không ép số liệu hay bỏ qua ngưỡng kiểm định."},
        {"id": 17, "topic": "Dự toán 3b & Quy chế", "q": "Khoản 09 (Quản lý chung) trong bản nộp ghi 725.000 đ nhưng Mẫu 3b là 750.000 đ, nhóm xử lý sao?", "direct": "Mẫu 3b cố định 5% × 15.000.000 = 750.000 đ; nhóm xin ghi nhận vào Biên bản họp CS10: tăng Khoản 09 thêm 25.000 đ và giảm tương ứng Khoản 07 (VPP) từ 250.000 đ xuống 225.000 đ.", "evidence": "Đối chiếu Mục 19 vs Mẫu 3b P.KHTC; tổng dự toán giữ nguyên 15.000.000 đ.", "limit": "Khoản 07 mới = 1,50% ≤ trần 2% (300.000 đ)."},
        {"id": 18, "topic": "Dự toán 3b & Quy chế", "q": "Chi phí thù lao Chủ nhiệm và các bạn có vượt định mức của Trường không?", "direct": "Không. Định mức Chủ nhiệm 1.600.000 đ/tháng × 2,4 tháng (20% × 12T) = 3.840.000 đ, thấp hơn trần 35% tổng KP (5.250.000 đ).", "evidence": "Bảng chi tiết Khoản 01 Mẫu 3b (tổng 11.840.000 đ).", "limit": "Hồ sơ thanh toán File 4 tách riêng, chỉ giải ngân khi có chứng từ & nghiệm thu."},
        {"id": 19, "topic": "Dự toán 3b & Quy chế", "q": "Đề tài không có mục 'Điều tra, khảo sát' (Khoản 06) thì tiền đi rải phiếu tính ở đâu?", "direct": "Theo hướng dẫn File 2 của P.KHTC, nhóm không lập công tác phí Khoản 06 mà phân bổ thù lao thực hiện thu thập dữ liệu trực tiếp vào Khoản 01 (ND2).", "evidence": "Bảng đối chiếu Mẫu 3b (Khoản 06 = 0 đ; ND2 = 3.520.000 đ trong Khoản 01).", "limit": "Các khoản không phát sinh (02, 03, 05, 06, 10) đều ghi tường minh là 0 đ."},
        {"id": 20, "topic": "Tiến độ & Nhóm thực hiện", "q": "Liệu 4 sinh viên có làm kịp trong 12 tháng không, và phân công ra sao?", "direct": "Có. Đề tài chia 4 chặng rõ ràng gắn người chủ trì: Hồ Sỹ Hoàng Minh (CN, ND1/3/4), Nguyễn Thị Thảo Vy (chủ trì ND2), Nguyễn Ngọc Minh Anh (ND2/3/4), Dương Mai Yến Nhi (ND1/2). Toàn bộ công cụ khảo sát và SPSS đều sẵn sàng.", "evidence": "CS8b §8 & §15.2 (lộ trình 01/2027 – 12/2027).", "limit": "Khâu dễ trễ nhất là thu phiếu T3 nên nhóm đã dành nguyên 1 tháng và chuẩn bị sẵn 7 lớp dự phòng."},
    ]


def build_recall_20(qa: list[dict]) -> list[dict]:
    cards = [
        {"id": "R01", "tag": "Cốt lõi", "prompt": "Kể tên đề tài hiện tại (CS8b) và nói lại bằng 1 câu đời thường dễ hiểu.", "hint": "Có 2 vế: năng lực GenAI → thích ứng nghề nghiệp + phạm vi Khoa Kinh tế.", "answer": "Ảnh hưởng của năng lực sử dụng trí tuệ nhân tạo tạo sinh đến khả năng thích ứng nghề nghiệp của sinh viên Khoa Kinh tế, ĐHTN. (Hiểu gọn: kỹ năng dùng AI nào giúp SV Kinh tế dễ xoay xở nghề nghiệp nhất?)", "anchor": "CS8b §1"},
        {"id": "R02", "tag": "QĐ 2835", "prompt": "Tên trong QĐ 2835 lệch với Thuyết minh CS8b ở đúng 3 điểm nào?", "hint": "Quan hệ · Tên biến kết quả · Phạm vi.", "answer": "1) 'và' → 'Ảnh hưởng…đến'; 2) 'sẵn sàng nghề nghiệp' → 'thích ứng nghề nghiệp'; 3) 'SV ĐHTN' → 'SV Khoa Kinh tế, ĐHTN'.", "anchor": "QĐ 2835"},
        {"id": "R03", "tag": "QĐ 2835", "prompt": "Hạn chót Hội đồng phải họp xong và nghĩa vụ gửi hồ sơ của Chủ nhiệm?", "hint": "Hai mốc ngày: 28/12 và 03 ngày.", "answer": "Hoàn thành xét duyệt trước 28/12/2026; Chủ nhiệm phải gửi Thuyết minh cho đủ 07 thành viên Hội đồng trước ngày họp ít nhất 03 ngày (Điều 2).", "anchor": "QĐ 2835 Điều 2–3"},
        {"id": "R04", "tag": "Mô hình", "prompt": "Kể tên 4 biến độc lập (H1–H4) và 1 biến phụ thuộc.", "hint": "NA, PLS, AL, CT → CA.", "answer": "NA (Phân tích nhu cầu), PLS (Kỹ năng câu lệnh và ngôn ngữ), AL (Tự chủ học tập với GenAI), CT (Tư duy phản biện với GenAI) → CA (Khả năng thích ứng nghề nghiệp).", "anchor": "CS8b §14"},
        {"id": "R05", "tag": "Lý thuyết", "prompt": "Vai trò khác nhau giữa lý thuyết CCT và SCCT trong bài này?", "hint": "1 lý thuyết sinh biến kết quả, 1 lý thuyết giải thích cầu nối.", "answer": "CCT (Savickas) là nền tảng của biến CA (4 chữ C: Concern, Control, Curiosity, Confidence). SCCT giải thích vì sao năng lực GenAI thúc đẩy thích ứng nghề nghiệp.", "anchor": "CS8b §10"},
        {"id": "R06", "tag": "Thang đo", "prompt": "Tổng cộng bảng câu hỏi có bao nhiêu mục thang đo chính và bao nhiêu câu bổ sung?", "hint": "16 + 12 và 6.", "answer": "28 mục thang đo chính (16 mục GenAI-LLs: NA/PLS/AL/CT mỗi nhóm 4 mục + 12 mục CAAS-SF) và 06 câu bổ sung (Câu 29–34).", "anchor": "Phụ lục tr. 21–26"},
        {"id": "R07", "tag": "Chọn mẫu", "prompt": "Tổng thể nghiên cứu bao nhiêu SV, mấy lớp, mấy ngành, mấy lớp chính và dự phòng?", "hint": "K23–K25 · 1.639 · 31 lớp · 08 ngành.", "answer": "1.639 SV (31 lớp) K23–K25 thuộc 08 ngành Khoa Kinh tế; rút 9 lớp chính + 7 lớp dự phòng; chỉ tiêu phân bổ 160 và mục tiêu ≥ 160 phiếu hợp lệ.", "anchor": "CS8b §14 · Bảng 1"},
        {"id": "R08", "tag": "Chọn mẫu", "prompt": "Phương pháp phân bổ Hamilton hoạt động qua 3 bước nào?", "hint": "Tỷ trọng → Phần nguyên → Phần dư.", "answer": "Bước 1: Tính n_h = 160 × (N_h / 1.639). Bước 2: Lấy phần nguyên của từng ngành. Bước 3: Cấp các suất còn thiếu cho những ngành có phần thập phân lớn nhất.", "anchor": "CS8b §14 · Bảng 1"},
        {"id": "R09", "tag": "Khảo sát thử", "prompt": "Mẫu khảo sát thử n = 30 dùng để làm gì? Có gộp vào mẫu chính không?", "hint": "Chống hiểu sai câu hỏi; không gộp.", "answer": "Dùng phỏng vấn nhận thức để kiểm tra độ rõ nghĩa của câu chữ trước 01/03/2027. KHÔNG chạy EFA và KHÔNG gộp vào mẫu chính.", "anchor": "CS8b §14.2b"},
        {"id": "R10", "tag": "SPSS", "prompt": "Nêu đúng thứ tự 3 chặng phân tích SPSS trong đề tài.", "hint": "Tin cậy → EFA tách → Hồi quy 2 khối.", "answer": "Chặng 1: Cronbach's Alpha. Chặng 2: EFA tách riêng từng thang (GenAI-LLs riêng, CAAS-SF riêng). Chặng 3: Hồi quy OLS 2 khối (Khối 1 biến kiểm soát, Khối 2 H1–H4).", "anchor": "CS8b §14"},
        {"id": "R11", "tag": "Kỷ luật khoa học", "prompt": "Vì sao không được nói 'dùng AI giỏi gây ra thích ứng nghề nghiệp cao'?", "hint": "Thiết kế thu phiếu mấy lần?", "answer": "Vì đây là khảo sát cắt ngang tại 1 thời điểm (và tự báo cáo), nên chỉ kết luận mức độ liên hệ/giải thích thống kê, không suy diễn nhân quả.", "anchor": "CS8b §14"},
        {"id": "R12", "tag": "Phân biệt HĐ", "prompt": "Điểm khác biệt 1 câu giữa đề tài em với HĐ 2 và HĐ 3?", "hint": "Pháp luật · Ý định · Năng lực.", "answer": "HĐ 2 làm về pháp luật/quyền tác giả AI; HĐ 3 đo ý định dùng AI; nhóm em đo năng lực sử dụng GenAI (4 thành phần) gắn với thích ứng nghề nghiệp.", "anchor": "QĐ 2835"},
        {"id": "R13", "tag": "Dự toán", "prompt": "Tổng kinh phí đề tài và 3 khoản lớn nhất (theo Mẫu 3b)?", "hint": "15 triệu · K01, K08, K04.", "answer": "Tổng 15.000.000 đ (100% nguồn Trường). Lớn nhất: K01 Thù lao 11.840.000 đ; K08 Hội đồng 1.200.000 đ; K04 Hội thảo 985.000 đ.", "anchor": "Mẫu 3b"},
        {"id": "R14", "tag": "Dự toán", "prompt": "Xử lý chênh lệch 25.000 đ giữa Thuyết minh và Mẫu 3b thế nào?", "hint": "K09 và K07.", "answer": "Ghi nhận vào Biên bản họp CS10: Khoản 09 (Quản lý chung 5%) từ 725.000 đ → 750.000 đ; giảm bù Khoản 07 (VPP) từ 250.000 đ → 225.000 đ (vẫn ≤ trần 2% = 300k). Tổng vẫn 15 triệu.", "anchor": "Mẫu 3b · CS10"},
        {"id": "R15", "tag": "Lộ trình", "prompt": "4 mốc thời gian quan trọng nhất trong năm 2027?", "hint": "01/03 · 01/03–01/04 · T9 · T12.", "answer": "Trước 01/03: thử n=30 và khóa phiếu. 01/03–01/04: khảo sát chính thức 8 ngành. T9/2027: Hội thảo khoa học (K04). T12/2027: nghiệm thu cơ sở (K08).", "anchor": "CS8b §15.2"},
        {"id": "R16", "tag": "Nhóm", "prompt": "Kể tên 4 thành viên nhóm và ai chủ trì ND nào?", "hint": "Minh, Vy, Anh, Nhi.", "answer": "Hồ Sỹ Hoàng Minh (CN, ND1/3/4), Nguyễn Thị Thảo Vy (chủ trì ND2), Nguyễn Ngọc Minh Anh (TV ND2/3/4), Dương Mai Yến Nhi (TV ND1/2).", "anchor": "CS8b §8 · Mẫu 3b"},
        {"id": "R17", "tag": "Sản phẩm", "prompt": "02 báo cáo của đề tài được chuyển giao đúng cho những đơn vị nào?", "hint": "Nhà trường · Khoa Kinh tế · CTSV · Bộ môn QTKD.", "answer": "01 Báo cáo tổng kết nộp Nhà trường (không bàn giao định danh người trả lời); 01 Báo cáo khuyến nghị bàn giao Khoa Kinh tế, gửi Phòng CTSV & Nhà trường tham khảo (Bộ môn QTKD tham khảo kết quả tổng hợp trong giảng dạy).", "anchor": "CS8b §16–17"},
        {"id": "R18", "tag": "Khảo sát", "prompt": "Phân biệt NA và CT trong 1 câu ngắn?", "hint": "Phân tích nhu cầu vs Phản biện đầu ra.", "answer": "NA là phân tích nhu cầu & chọn đúng công cụ GenAI; CT là tư duy phản biện, đặt câu hỏi kiểm chứng đầu ra của GenAI.", "anchor": "Phụ lục tr. 21–24"},
        {"id": "R19", "tag": "Hội đồng", "prompt": "Chủ tịch, Thư ký và thành viên P.KHTC trong Hội đồng 1 là ai?", "hint": "Hoá · Phương · Tuấn.", "answer": "Chủ tịch: TS. Nguyễn Văn Hoá; Thư ký: TS. Nguyễn Thanh Phương; thành viên P.KHTC: ThS. Nguyễn Anh Tuấn.", "anchor": "QĐ 2835"},
        {"id": "R20", "tag": "Giao tiếp", "prompt": "Điều cấm nhớ nằm lòng khi gửi tin nhắn Zalo lên nhóm Hội đồng?", "hint": "Cô Bích dặn về ngày giờ họp.", "answer": "Không hỏi ngày giờ họp trên nhóm Zalo — Thầy Chủ tịch sẽ tự báo lịch. Lời giải trình tên đề tài lệch chỉ nói trực tiếp khi ra họp.", "anchor": "Hướng dẫn 18/12"},
    ]
    return cards


def build_budget() -> dict:
    return {
        "total": 15000000,
        "source": "100% nguồn kinh phí Trường ĐHTN (nguồn khác: 0 đ)",
        "note": "Toàn bộ Slide 12, Kịch bản 8 phút và biểu đồ SVG trong Sổ tay đều đã đồng hóa 100% về Mẫu 3b (K09 = 750.000 đ, K07 = 225.000 đ, tổng = 15.000.000 đ).",
        "items": [
            {"code": "K01", "name": "Thù lao thực hiện nhiệm vụ", "submitted": 11840000, "mau3b": 11840000, "note": "Khớp 100% Mục 8 & 15.2 (Hồ Sỹ Hoàng Minh 7.360k, Nguyễn Thị Thảo Vy 1.920k, Nguyễn Ngọc Minh Anh 1.600k, Dương Mai Yến Nhi 960k)."},
            {"code": "K04", "name": "Chi Hội thảo khoa học (T9/2027)", "submitted": 985000, "mau3b": 985000, "note": "1 chủ trì (75k) + 1 thư ký (60k) + 1 báo cáo viên (100k) + 15 đại biểu (50k)."},
            {"code": "K07", "name": "VPP, thông tin liên lạc, in ấn (≤ 2%)", "submitted": 250000, "mau3b": 225000, "note": "Giảm 25.000 đ (từ 1,67% xuống 1,50% ≤ trần 300.000 đ) để cân đối K09 = 5%."},
            {"code": "K08", "name": "Hội đồng nghiệm thu cơ sở", "submitted": 1200000, "mau3b": 1200000, "note": "Chủ tịch 300k + 4 TV (150k) + 2 nhận xét UVPB (150k)."},
            {"code": "K09", "name": "Quản lý chung đề tài (= 5%)", "submitted": 725000, "mau3b": 750000, "note": "Mẫu 3b cố định 5% × 15.000.000 = 750.000 đ (lệch +25.000 đ so với bản nộp, ghi nhận Biên bản CS10)."},
        ],
        "zero_items": ["K02 NVL/Hóa chất (0 đ)", "K03 Sửa chữa TSCĐ (0 đ)", "K05 Thuê ngoài KHCN (0 đ)", "K06 Điều tra/công tác phí (0 đ)", "K10 Chi khác (0 đ)"],
        "file4_note": "Hồ sơ thanh toán Mẫu File 4 (6 sheet, 9 trang PDF) được tách riêng hoàn toàn khỏi Thuyết minh 26 trang, chỉ dùng sau khi ký Hợp đồng CS12 để theo dõi chứng từ thực chi.",
    }


def extract_full_text_sections() -> list[dict]:
    """Extract clean verbatim paragraphs and real tables from the 26-page CS8b DOCX."""
    p = BASE / "06-ho-so-gui-hoi-dong-18-12/THUYET-MINH-2027-HO-SY-HOANG-MINH.docx"
    with zipfile.ZipFile(p) as z:
        root = ET.fromstring(z.read("word/document.xml"))

    major_sec_re = re.compile(
        r"^(?:"
        r"(?:1|8|9|10|11|12|13|14|15|16|17|18|19)\.\s+[A-ZÀ-Ỹ]"
        r"|BẢNG CÂU HỎI KHẢO SÁT"
        r")",
        re.UNICODE,
    )
    subh_re = re.compile(
        r"^(?:"
        r"\d{1,2}\.\d+(?:\.\d+)?\.\s+"
        r"|[a-e]\)\s+[A-ZÀ-Ỹ]"
        r"|Phần\s+[IVX]+\s*:"
        r"|[A-B]\.\s+[A-ZÀ-Ỹ]"
        r"|Bảng\s+\d+\."
        r"|Hình\s+\d+\."
        r"|Tài liệu tham khảo"
        r")",
        re.UNICODE,
    )

    sections: list[dict] = []
    cur = {"id": "sec-0", "heading": "Trang bìa & Thông tin mở đầu", "blocks": [], "paragraphs": []}

    def start_section(heading_txt: str) -> None:
        nonlocal cur
        if cur["blocks"]:
            sections.append(cur)
        label = heading_txt
        if heading_txt.startswith("1. TÊN ĐỀ TÀI"):
            label = "1–7. Thông tin chung đề tài"
        cur = {
            "id": f"sec-{len(sections)}",
            "heading": label,
            "blocks": [],
            "paragraphs": [],
        }

    def push_p(txt: str) -> None:
        if not txt:
            return
        if (
            major_sec_re.match(txt)
            and len(txt) < 160
            and not txt.startswith("1. Họ và tên")
            and not txt.startswith("1. Hoàn toàn")
        ):
            start_section(txt)
            if txt.startswith("1. TÊN ĐỀ TÀI"):
                cur["blocks"].append({"type": "p", "text": txt})
                cur["paragraphs"].append(txt)
            return
        if subh_re.match(txt) and len(txt) < 180 and not txt.startswith("1. Hoàn toàn"):
            cur["blocks"].append({"type": "subh", "text": txt})
        else:
            cur["blocks"].append({"type": "p", "text": txt})
        cur["paragraphs"].append(txt)

    def emit_table(rows_data: list[list[dict]]) -> None:
        clean_rows = [r for r in rows_data if any(c["text"].strip() for c in r)]
        if not clean_rows:
            return
        # Detect 2-row merged header (e.g. sec-8 sampling, sec-13 budget, sec-14 Likert tables)
        hdr_rows_raw = [clean_rows[0]]
        body_start = 1
        if len(clean_rows) >= 2:
            r0_cols = sum(c["cs"] for c in clean_rows[0])
            r1_has_blank = any(not c["text"].strip() for c in clean_rows[1])
            r1_cols = sum(c["cs"] for c in clean_rows[1])
            if r1_has_blank and r1_cols == r0_cols and any(c["cs"] > 1 for c in clean_rows[0]):
                hdr_rows_raw.append(clean_rows[1])
                body_start = 2

        col_count = max(sum(c["cs"] for c in r) for r in clean_rows)
        header_rows: list[list[dict]] = []
        if len(hdr_rows_raw) == 2:
            r0_out: list[dict] = []
            r1_out: list[dict] = []
            # Walk grid columns cleanly
            c_idx = 0
            r1_flat: list[dict] = []
            for c in hdr_rows_raw[1]:
                r1_flat.append(c)
            r1_pos = 0
            for c in hdr_rows_raw[0]:
                if c["cs"] > 1:
                    r0_out.append({"text": c["text"], "cs": c["cs"], "rs": 1})
                    span_left = c["cs"]
                    while span_left > 0 and r1_pos < len(r1_flat):
                        sc = r1_flat[r1_pos]
                        r1_out.append({"text": sc["text"], "cs": sc["cs"], "rs": 1})
                        span_left -= sc["cs"]
                        r1_pos += 1
                else:
                    r0_out.append({"text": c["text"], "cs": 1, "rs": 2})
                    if r1_pos < len(r1_flat) and not r1_flat[r1_pos]["text"].strip():
                        r1_pos += 1
                c_idx += c["cs"]
            header_rows = [r0_out, r1_out]
        else:
            header_rows = [[{"text": c["text"], "cs": c["cs"], "rs": 1} for c in hdr_rows_raw[0]]]

        headers = [c["text"] for c in hdr_rows_raw[0]]
        body_rows = []
        for r in clean_rows[body_start:]:
            if len(r) == 1 and r[0]["cs"] >= col_count:
                body_rows.append([r[0]["text"]])
            elif any(c["cs"] > 1 for c in r):
                body_rows.append([{"text": c["text"], "cs": c["cs"]} if c["cs"] > 1 else c["text"] for c in r])
            else:
                body_rows.append([c["text"] for c in r])

        cur["blocks"].append({
            "type": "table",
            "col_count": col_count,
            "headers": headers,
            "header_rows": header_rows,
            "rows": body_rows,
        })
        for r in clean_rows:
            cur["paragraphs"].append(" | ".join(c["text"].replace("\n", " ") for c in r if c["text"].strip()))

    def walk_table(tbl_el) -> None:
        buffered_rows: list[list[dict]] = []

        def flush_buf() -> None:
            nonlocal buffered_rows
            if buffered_rows:
                emit_table(buffered_rows)
                buffered_rows = []

        def tc_gridspan(tc) -> int:
            gs = tc.find("./w:tcPr/w:gridSpan", NS)
            if gs is not None:
                val = gs.attrib.get(f"{{{NS['w']}}}val") or gs.attrib.get("val") or "1"
                try:
                    return max(1, int(val))
                except ValueError:
                    return 1
            return 1

        for tr in tbl_el.findall("./w:tr", NS):
            tcs = tr.findall("./w:tc", NS)
            # Single-column layout containers in CS8b (Mục 8 header, 9 header, 10..15, 16 header, 17-18, 19 header)
            if len(tcs) == 1:
                tc = tcs[0]
                has_nested_tbl = any(ch.tag.endswith("}tbl") for ch in tc)
                first_txt = "\n".join(cell_lines(tc)).strip()
                # If we are already inside a multi-col data table (like CAAS-SF / GenAI-LLs / Mục 16) and this is a sub-banner row
                if buffered_rows and not has_nested_tbl and first_txt and not major_sec_re.match(first_txt):
                    col_c = max(sum(c["cs"] for c in r) for r in buffered_rows)
                    buffered_rows.append([{"text": first_txt, "cs": col_c}])
                    continue
                flush_buf()
                for child in tc:
                    ctag = child.tag.split("}")[-1]
                    if ctag == "p":
                        txt = para_text(child).replace("\n", " ")
                        push_p(txt)
                    elif ctag == "tbl":
                        walk_table(child)
                continue

            # Check if this row is a multi-column key/value form block (e.g. Mục 1..7)
            row_cells = [{"text": "\n".join(cell_lines(tc)), "cs": tc_gridspan(tc)} for tc in tcs]
            first_c = row_cells[0]["text"] if row_cells else ""
            if first_c.startswith("1. TÊN ĐỀ TÀI") or first_c.startswith("3. LĨNH VỰC") or first_c.startswith("7. CHỦ NHIỆM"):
                flush_buf()
                if first_c.startswith("1. TÊN ĐỀ TÀI"):
                    start_section("1–7. Thông tin chung đề tài")
                for c in row_cells:
                    for ln in c["text"].splitlines():
                        if ln.strip():
                            cur["blocks"].append({"type": "p", "text": ln.strip()})
                            cur["paragraphs"].append(ln.strip())
                continue

            buffered_rows.append(row_cells)
        flush_buf()

    for el in root.findall("./w:body/*", NS):
        tag = el.tag.split("}")[-1]
        if tag == "p":
            txt = para_text(el).replace("\n", " ")
            push_p(txt)
        elif tag == "tbl":
            walk_table(el)

    if cur["blocks"]:
        sections.append(cur)
    return sections


def main() -> None:
    slides = extract_14_slides()
    council = extract_council_and_qd2835()
    sampling = extract_sampling()
    refs = extract_references()
    survey = extract_survey_items()
    schedule = extract_schedule()
    cs8b = build_cs8b_19_sections()
    model = build_model_data()
    qa = build_qa_20()
    recall = build_recall_20(qa)
    budget = build_budget()
    full_text_sections = extract_full_text_sections()

    bundle = {
        "meta": {
            "app_title": "Sổ tay Hội đồng · NCKH 2027",
            "topic_title": council["name_cs8b"],
            "lead": "Hồ Sỹ Hoàng Minh (24402080 · QTKD K24B)",
            "advisor": "ThS. Phạm Nghiêm Hồng Ngọc Bích",
            "institution": "Khoa Kinh tế · Trường Đại học Tây Nguyên",
            "version": "4.0.0",
            "built_at": "2026-12-19",
            "total_population": sum(m["population"] for m in sampling),
            "total_quota": sum(m["quota"] for m in sampling),
            "total_classes_main": sum(m["classes_main"] for m in sampling),
            "total_classes_backup": sum(m["classes_backup"] for m in sampling),
        },
        "story_3min": {
            "scenario": "Hình dung hai sinh viên Quản trị kinh doanh cùng mở ChatGPT mỗi ngày: một bạn chỉ dán đề bài rồi chép nguyên văn câu trả lời để nộp; bạn còn lại biết chọn việc nào cần AI, viết câu lệnh rõ bối cảnh, đọc phản hồi rồi điều chỉnh câu lệnh khi cần, tự đánh giá lại bài làm và kiểm chứng nguồn trước khi dùng. Liệu cách dùng AI khác nhau có liên hệ với khả năng xoay xở trước biến động nghề nghiệp hay không — và điều đó có được phép đoán từ câu chuyện này không?",
            "three_questions": [
                {"q": "Mình muốn biết điều gì?", "a": "Bốn năng lực dùng AI tạo sinh (Phân tích nhu cầu · Câu lệnh và ngôn ngữ · Tự chủ học tập · Tư duy phản biện) liên hệ ra sao với khả năng thích ứng nghề nghiệp (CA) của sinh viên sau khi điều chỉnh các đặc điểm nền?"},
                {"q": "Mình hỏi ai?", "a": "Khung chọn mẫu gồm 1.639 SV (31 lớp) K23–K25 thuộc 08 ngành Khoa Kinh tế lập trước sàng lọc; đối tượng đủ điều kiện là sinh viên thuộc khung trên đã từng dùng GenAI trong học tập, hướng tới ≥ 160 phiếu hợp lệ."},
                {"q": "Mình kiểm tra bằng cách nào?", "a": "Chuyển ngữ 5 bước và phỏng vấn nhận thức / khảo sát thử 30 SV trước 01/03/2027 → thu phiếu phân tầng 8 ngành → chạy IBM SPSS Statistics 26.0 qua 3 chặng (Alpha → EFA tách riêng 2 thang → OLS 2 khối khám phá khi đáp ứng điều kiện)."},
            ],
            "retell_checklist": [
                "Nêu được tên đề tài bằng lời của mình (không đọc máy móc).",
                "Nêu đúng tên bốn thành phần NA, PLS, AL, CT và xác định CA là biến kết quả; giải thích được từng thành phần khi Hội đồng hỏi sâu.",
                "Nêu đúng phạm vi: K23–K25, 08 ngành Khoa Kinh tế (1.639 SV / 31 lớp trước sàng lọc), mục tiêu ≥ 160 phiếu hợp lệ.",
                "Chốt được giới hạn cốt lõi: thiết kế cắt ngang chỉ đánh giá mối liên hệ sau điều chỉnh đặc điểm nền, không kết luận nhân quả.",
            ],
            "sample_45s": "Dạ, nhóm em nghiên cứu mối liên hệ giữa bốn thành phần năng lực sử dụng AI tạo sinh gồm phân tích nhu cầu, kỹ năng câu lệnh và ngôn ngữ, tự chủ học tập, tư duy phản biện với khả năng thích ứng nghề nghiệp của sinh viên Khoa Kinh tế, Trường Đại học Tây Nguyên. Nhóm dự kiến khảo sát sinh viên K23–K25 thuộc tám ngành đã từng dùng AI tạo sinh trong học tập. Khung mẫu gồm 1.639 sinh viên tại 31 lớp, mục tiêu ít nhất 160 phiếu hợp lệ, tách riêng bước khảo sát thử 30 sinh viên. Vì khảo sát cắt ngang, nhóm chỉ đánh giá mối liên hệ sau điều chỉnh đặc điểm nền, không kết luận nhân quả ạ.",
        },
        "model": model,
        "cs8b_sections": cs8b,
        "survey": survey,
        "references": refs,
        "sampling": sampling,
        "schedule": schedule,
        "slides": slides,
        "council": council,
        "qa": qa,
        "recall": recall,
        "budget": budget,
        "full_text_sections": full_text_sections,
        "checklist_default": [
            {"id": "c1", "group": "Trước họp ≥ 3 ngày", "text": "Gửi 2 file Thuyết minh (Word + PDF 26 trang) kèm tin nhắn mẫu lên nhóm Zalo Hội đồng."},
            {"id": "c2", "group": "Trước họp ≥ 3 ngày", "text": "Đảm bảo đủ 07/07 thành viên Hội đồng 1 đã nhận được hồ sơ (Điều 2 QĐ 2835)."},
            {"id": "c3", "group": "Trước họp ≥ 3 ngày", "text": "Tuyệt đối KHÔNG nhắn hỏi ngày giờ họp trên nhóm Zalo — chờ Thầy Chủ tịch báo."},
            {"id": "c4", "group": "Tập luyện cá nhân", "text": "Tập nói trọn bộ 14 slide ít nhất 2 lần bấm giờ ≤ 7:40 (giữ 0:20 đệm)."},
            {"id": "c5", "group": "Tập luyện cá nhân", "text": "Nắm chắc lời giải trình tên đề tài lệch QĐ 2835 và phương án Khoản 09 (725k → 750k)."},
            {"id": "c6", "group": "Ngày ra Hội đồng", "text": "Chép sẵn Slide (.pptx, .ppsx, .pdf) vào USB dự phòng; mang theo 1 bộ Thuyết minh & 1 bộ Dự toán 3b."},
            {"id": "c7", "group": "Sau họp (< 28/12)", "text": "Ghi chép đủ mọi góp ý vào Biên bản xét duyệt CS10, cập nhật Thuyết minh & Dự toán 3b trước khi ký Hợp đồng CS12."},
        ],
    }

    data_dir = APP / "data"
    data_dir.mkdir(parents=True, exist_ok=True)
    out_json = data_dir / "nckh_bundle.json"
    out_js = data_dir / "nckh_bundle.js"
    text = json.dumps(bundle, ensure_ascii=False, indent=2)
    out_json.write_text(text, encoding="utf-8")
    out_js.write_text(f"window.NCKH_BUNDLE = {text};\n", encoding="utf-8")

    print(
        f"OK built data bundle: "
        f"cs8b={len(cs8b)}, scales={survey['scale_count']}, extra={survey['extra_count']}, "
        f"refs={len(refs)}, sampling={len(sampling)} (pop={bundle['meta']['total_population']}, quota={bundle['meta']['total_quota']}), "
        f"slides={len(slides)}, council={len(council['members'])}, qa={len(qa)}, recall={len(recall)}, "
        f"reader_sections={len(full_text_sections)}"
    )


if __name__ == "__main__":
    main()
