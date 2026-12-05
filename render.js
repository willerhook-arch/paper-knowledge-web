// Markdown + KaTeX 渲染：先把公式抽出来占位，交给 marked，再把公式渲染回去。
(function () {
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // 不渲染原始 HTML（AI 回复里的 HTML 一律当文本显示）
  marked.use({ renderer: { html(token) { return esc(token.text || token.raw || ""); } } });

  function renderMD(text, inline) {
    const maths = [];
    const hold = (tex, display) => { maths.push({ tex, display }); return `@@KGMATH${maths.length - 1}@@`; };
    let s = String(text || "");
    // 代码块里的 $ 不处理：先把代码块抽出
    const codes = [];
    s = s.replace(/```[\s\S]*?```|`[^`\n]+`/g, (m) => { codes.push(m); return `@@KGCODE${codes.length - 1}@@`; });
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => hold(t, true));
    s = s.replace(/\\\[([\s\S]+?)\\\]/g, (_, t) => hold(t, true));
    s = s.replace(/\\\(([\s\S]+?)\\\)/g, (_, t) => hold(t, false));
    s = s.replace(/\$([^\$\n]+?)\$/g, (_, t) => hold(t, false));
    s = s.replace(/@@KGCODE(\d+)@@/g, (_, i) => codes[+i]);
    let html = inline ? marked.parseInline(s) : marked.parse(s);
    html = html.replace(/@@KGMATH(\d+)@@/g, (_, i) => {
      const m = maths[+i];
      try {
        return katex.renderToString(m.tex, { displayMode: m.display, throwOnError: false, strict: "ignore" });
      } catch (e) {
        return esc(m.tex);
      }
    });
    return html;
  }

  window.KG_RENDER = { renderMD, esc };
})();
