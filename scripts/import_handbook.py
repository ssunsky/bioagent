"""把《生信分析百宝箱》PDF 产品手册转换为按产品分节的 Markdown 语料。

用法：
    python scripts/import_handbook.py [pdf_path] [out_dir]

默认读取项目上级目录的《生信手册v4.0.1_（百宝箱2024版本）.pdf》，
输出到 data/corpus/handbook/ 下，每个一级分类一个 .md 文件。
PDF 中每页正文由“应用场景 / 分析方法 / 图表展示”等段落组成，
脚本按手册目录的产品起始页切分，并以 `## 产品名` 作为章节标题，
方便 BM25 检索时把命中片段归到具体产品。
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_PDF = ROOT.parent / "生信手册v4.0.1_（百宝箱2024版本）.pdf"
DEFAULT_OUT = ROOT / "data" / "corpus" / "handbook"

# 每个分类的手册印刷页码 -> PDF 页码偏移（分类之间夹有 1 页无页码分隔页）
CATEGORIES = [
    {
        "key": "01_standard_report",
        "title": "标准报告 Standard Report",
        "delta": 5,
        "end_printed": 20,
        "items": [
            ("重复性分析", 1),
            ("蛋白/修饰位点强度值分析", 3),
            ("差异分析", 5),
            ("功能分类分析", 7),
            ("功能富集分析", 9),
            ("功能聚类分析", 11),
            ("单比较组Q分类分析", 12),
            ("蛋白互作网络分析", 13),
            ("修饰位点Motif分析", 14),
            ("宏蛋白定量组学", 16),
            ("完整N糖肽修饰组学", 18),
        ],
    },
    {
        "key": "02_data_center",
        "title": "数据中心 Data Center",
        "delta": 6,
        "end_printed": 31,
        "items": [
            ("蛋白功能注释", 21),
            ("蛋白靶向药物注释", 28),
            ("组织特异性蛋白注释", 30),
        ],
    },
    {
        "key": "03_data_visualization",
        "title": "科学作图 Data Visualization",
        "delta": 7,
        "end_printed": 45,
        "items": [
            ("KEGG通路图多分组标注", 32),
            ("蛋白结构展示", 33),
            ("小分子结合口袋预测", 34),
            ("蛋白互作网络功能模块分析", 35),
            ("修饰组关联分析网络", 37),
            ("ClueGO功能分组网络图", 39),
            ("多修饰组学circos图", 40),
            ("GOplot富集分析结果展示", 42),
            ("个性化图片", 44),
        ],
    },
    {
        "key": "04_analysis_module",
        "title": "算法模块 Analysis Module",
        "delta": 8,
        "end_printed": 81,
        "items": [
            ("修饰位点icelogo分析", 46),
            ("多集合交叠分析", 47),
            ("GSEA/ssGSEA分析", 49),
            ("PTM-SEA富集分析", 52),
            ("分泌蛋白预测", 54),
            ("因果通路CausalPath", 55),
            ("二级结构与表面可及性预测", 56),
            ("修饰位点保守性分析", 57),
            ("修饰位点同源性分析", 59),
            ("蛋白酶与翻译后修饰的相关性分析", 60),
            ("转录因子分析", 62),
            ("转录因子活性预测", 64),
            ("多肽功能预测", 67),
            ("临床信息与差异蛋白相关性圈图", 68),
            ("节律分析", 70),
            ("生存分析", 72),
            ("修饰位点所在结构域靶向药物预测", 74),
            ("AlphaFold2预测蛋白结构", 76),
            ("修饰位点/突变对蛋白结构的影响", 77),
            ("分子对接分析", 78),
            ("肽段与MHC分子亲和力预测", 80),
        ],
    },
    {
        "key": "05_conjoint_analyses",
        "title": "联合分析 Conjoint Analyses",
        "delta": 9,
        "end_printed": 112,
        "items": [
            ("表达模式聚类分析", 82),
            ("WGCNA分析", 84),
            ("磷酸激酶分析", 86),
            ("泛素化/去泛素化酶分析", 89),
            ("两组学关联分析", 92),
            ("蛋白组与转录组关联分析-差异", 94),
            ("蛋白组与转录组关联分析-定量", 97),
            ("蛋白组与转录组关联分析-PTR", 100),
            ("蛋白组与代谢组关联分析", 101),
            ("分子分型", 105),
            ("生物标志物预测", 107),
            ("蛋白靶点的可药性分析", 111),
        ],
    },
]

ALL_NAMES = [name for cat in CATEGORIES for name, _ in cat["items"]]
ALL_NAMES_CLEAN = [re.sub(r"\s+", "", n) for n in ALL_NAMES]

PARA_START = re.compile(
    r"^(应用场景|分析方法|图表展示|注[：:]|参考文献|景杰云平台|.*云平台小工具|"
    r"生物信息服务手册|\d+[）)]|[一二三四五六七八九十]+[、.])"
)


def is_garbled(line: str) -> bool:
    """过滤 PDF 字体映射错误产生的乱码页眉。"""
    if not line:
        return True
    return re.search(r"[一-鿿A-Za-z0-9]", line) is None


def is_running_header(line: str) -> bool:
    norm = re.sub(r"\s+", "", line)
    if not norm:
        return True
    if re.fullmatch(r"\d{1,3}", norm):
        return True
    if norm == "生物信息服务手册":
        return True
    for name in ALL_NAMES_CLEAN:
        if norm == name or re.fullmatch(re.escape(name) + r"\d{1,3}", norm):
            return True
    return False


def smart_join(lines: list[str]) -> str:
    out = ""
    for raw in lines:
        line = raw.strip()
        if not line:
            continue
        if not out:
            out = line
        elif re.search(r"[A-Za-z0-9]$", out) and re.match(r"[A-Za-z0-9]", line):
            out += " " + line
        else:
            out += line
    return re.sub(r"[ \t]{2,}", " ", out).strip()


def clean_page_text(raw: str) -> list[str]:
    """把一页文本整理成若干段落。"""
    paragraphs: list[str] = []
    buf: list[str] = []
    for raw_line in raw.splitlines():
        line = raw_line.strip()
        if not line or is_garbled(line) or is_running_header(line):
            continue
        if "参考价格" in line:
            line = re.sub(r"参考价格[：:][^\n]*", "", line).strip()
            if not line:
                continue
        if PARA_START.match(line) or re.match(r"^[A-Za-z0-9一-鿿].{0,18}[：:]$", line):
            if buf:
                paragraphs.append(smart_join(buf))
                buf = []
        buf.append(line)
    if buf:
        paragraphs.append(smart_join(buf))
    # 去掉参考文献/脚注过短残留与空段
    result = []
    for p in paragraphs:
        p = p.strip()
        if len(p) >= 2:
            result.append(p)
    return result


def convert(pdf_path: Path, out_dir: Path) -> list[Path]:
    from pypdf import PdfReader

    reader = PdfReader(str(pdf_path))
    out_dir.mkdir(parents=True, exist_ok=True)
    written: list[Path] = []
    overview_lines = [
        "# 生信分析百宝箱 2024 产品手册概览",
        "",
        "本手册按标准报告、数据中心、科学作图、算法模块、联合分析五类介绍蛋白组 / 修饰组生信产品，",
        "每个产品包含应用场景、分析方法与图表展示说明。文中“云平台小工具”表示该产品可在云平台直接使用。",
        "",
    ]
    for cat in CATEGORIES:
        lines = [f"# 生信产品手册 · {cat['title']}", ""]
        overview_lines.append(f"## {cat['title']}")
        overview_lines.append("")
        items = cat["items"]
        for idx, (name, start_printed) in enumerate(items):
            next_printed = items[idx + 1][1] if idx + 1 < len(items) else cat["end_printed"] + 1
            start_pdf = start_printed + cat["delta"]
            end_pdf = (next_printed - 1) + cat["delta"]
            paras: list[str] = []
            for page_no in range(start_pdf, end_pdf + 1):
                if page_no < 1 or page_no > len(reader.pages):
                    continue
                raw = reader.pages[page_no - 1].extract_text() or ""
                for p in clean_page_text(raw):
                    if p not in paras:
                        paras.append(p)
            lines.append(f"## {name}")
            lines.append("")
            lines.extend(paras)
            lines.append("")
            overview_lines.append(f"- {name}（手册页码 P{start_printed:02d}）")
        path = out_dir / f"{cat['key']}.md"
        path.write_text("\n".join(lines).strip() + "\n", encoding="utf-8")
        written.append(path)
        overview_lines.append("")
    overview = out_dir / "00_overview.md"
    overview.write_text("\n".join(overview_lines).strip() + "\n", encoding="utf-8")
    written.insert(0, overview)
    return written


def main() -> None:
    pdf = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PDF
    out = Path(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_OUT
    if not pdf.exists():
        raise SystemExit(f"pdf not found: {pdf}")
    files = convert(pdf, out)
    print(f"wrote {len(files)} markdown files -> {out}")


if __name__ == "__main__":
    main()
