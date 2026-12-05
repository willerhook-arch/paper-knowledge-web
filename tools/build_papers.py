#!/usr/bin/env python3
"""从 3.论文 的摘要笔记生成 data/papers.js，并检查知识网数据。

用法（在 4.知识网站 目录或任意位置）：
    python3 tools/build_papers.py

做三件事：
1. 扫描 ../3.论文 下所有论文笔记（.md，跳过 论文索引.md），提取 title/authors/year/topic、
   一句话、主要结果、关键词，写入 data/papers.js（网页和 AI 对话的论文上下文都来自这里）。
2. 检查 data/graph-*.js 里引用的论文是否都存在（防止改名后链接失效）。
3. 列出还没有挂到任何知识网节点/连线上的论文（新增论文时据此更新知识网）。
"""
import json
import os
import re
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent           # 4.知识网站
VAULT = SITE.parent                                     # 个人研究库
PAPERS_DIR = VAULT / "3.论文"
OUT = SITE / "data" / "papers.js"

# 每个文件夹（3.论文 下的一级目录）对应哪张知识网
FOLDER_TO_GRAPH = {
    "τ-tilting 与 silting": "tau-tilting",
    "Brauer 图代数": "brauer-gentle",
    "Gentle 代数": "brauer-gentle",
    "分次代数": "brauer-gentle",
    "DG 代数": "derived",
    "Fukaya 范畴": "derived",
    "n-cluster tilting": "derived",
    "代数几何前沿": "ag",
    "代数几何基础": "ag-basic",
}


def yaml_field(text, key):
    m = re.search(rf"^{key}:\s*(.+)$", text, re.M)
    if not m:
        return ""
    v = m.group(1).strip()
    if v.startswith("[") and v.endswith("]"):
        return [s.strip().strip('"\'') for s in v[1:-1].split(",") if s.strip()]
    return v.strip('"\'')


def section(text, name, limit=700):
    m = re.search(rf"^## {name}\s*\n(.*?)(?=^## |\Z)", text, re.M | re.S)
    if not m:
        return ""
    s = re.sub(r"\n{2,}", "\n", m.group(1).strip())
    return s if len(s) <= limit else s[:limit].rstrip() + "…"


def parse_note(path):
    text = path.read_text(encoding="utf-8")
    one = re.search(r"\*\*一句话\*\*\s*[:：]\s*(.+)", text)
    rel = path.relative_to(VAULT).as_posix()
    folder = path.relative_to(PAPERS_DIR).parts[0]
    pdf = path.with_suffix(".pdf")
    return {
        "title": yaml_field(text, "title") or path.stem,
        "authors": yaml_field(text, "authors") or [],
        "year": yaml_field(text, "year"),
        "folder": folder,
        "path": rel,
        "pdf": pdf.relative_to(VAULT).as_posix() if pdf.exists() else "",
        "oneLine": one.group(1).strip() if one else "",
        "results": section(text, "主要结果"),
        "keywords": section(text, "关键词", 300),
    }


def main():
    if not PAPERS_DIR.is_dir():
        sys.exit(f"找不到论文文件夹：{PAPERS_DIR}")
    papers = {}
    for p in sorted(PAPERS_DIR.rglob("*.md")):
        if p.name == "论文索引.md":
            continue
        info = parse_note(p)
        stem = p.stem
        if stem in papers:  # 同一篇论文在两个文件夹各有一份笔记
            papers[stem].setdefault("alsoPaths", []).append(info["path"])
            continue
        papers[stem] = info

    vault_name = VAULT.name
    OUT.write_text(
        "// 自动生成：python3 tools/build_papers.py（不要手工编辑）\n"
        f"window.KG_VAULT = {json.dumps(vault_name, ensure_ascii=False)};\n"
        f"window.KG_PAPERS = {json.dumps(papers, ensure_ascii=False, indent=1)};\n",
        encoding="utf-8",
    )
    print(f"✓ 写入 {OUT.relative_to(VAULT)}：{len(papers)} 篇论文笔记")

    # 收集知识网数据里引用的论文
    referenced = {}
    built_graphs = set()
    for g in sorted((SITE / "data").glob("graph-*.js")):
        gid = g.stem[len("graph-"):]
        built_graphs.add(gid)
        src = g.read_text(encoding="utf-8")
        m = re.search(r"const P = \{(.*?)^\};", src, re.S | re.M)   # 论文简写表 P
        refs = set(re.findall(r'^\s*\w+:\s*"([^"]+)",?\s*$', m.group(1), re.M)) if m else set()
        # 结构检查：连线两端的节点必须存在；模板字符串里不能出现 ${（会被当成 JS 插值）
        node_ids = re.findall(r'^\{ id: "([^"]+)"', src, re.M)
        dup = sorted({i for i in node_ids if node_ids.count(i) > 1})
        bad_edges = [(a, b) for a, b in re.findall(r'source: "([^"]+)", target: "([^"]+)"', src)
                     if a not in node_ids or b not in node_ids]
        if dup:
            print(f"✗ {g.name} 节点 id 重复：{', '.join(dup)}")
        if bad_edges:
            print(f"✗ {g.name} 连线指向不存在的节点：{bad_edges}")
        if "${" in src:
            print(f"✗ {g.name} 含有 '${{'，请改成 '$\\,{{'")
        n_edges = len(re.findall(r'source: "', src))
        print(f"  {g.name}：{len(node_ids)} 个节点，{n_edges} 条连线")
        missing = sorted(r for r in refs if r not in papers)
        for r in refs:
            referenced.setdefault(r, set()).add(gid)
        if missing:
            print(f"✗ {g.name} 引用了不存在的论文笔记（可能被改名或删除）：")
            for r in missing:
                print("    -", r)
        else:
            print(f"✓ {g.name}：引用 {len(refs)} 篇，全部存在")

    # 未挂到知识网上的论文
    print("\n未挂到任何知识网的论文（教材除外）：")
    count = 0
    for stem, info in papers.items():
        if info["folder"] == "教材" or stem in referenced:
            continue
        graph = FOLDER_TO_GRAPH.get(info["folder"], "?")
        status = "" if graph in built_graphs else "（该图尚未建立）"
        print(f"  - [{graph}]{status} {stem}")
        count += 1
    if count == 0:
        print("  （无）")


if __name__ == "__main__":
    main()
