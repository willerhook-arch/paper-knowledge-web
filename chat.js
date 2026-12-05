// AI 对话：Claude / ChatGPT / Gemini / OpenAI 兼容接口，浏览器直接调用官方 API（流式输出）
(function () {
  const { renderMD, esc } = window.KG_RENDER;
  const $ = (id) => document.getElementById(id);

  // 预设模型（2026-12 按各家官方文档核对；新模型可选“自定义…”直接填名字）
  const PROVIDERS = {
    anthropic: { name: "Claude", models: ["claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5", "claude-fable-5-2"] },
    openai:    { name: "ChatGPT", models: ["gpt-6.2-astra", "gpt-6.2-sol", "gpt-6.1-terra", "gpt-6-luna"] },
    gemini:    { name: "Gemini", models: ["gemini-4-argon", "gemini-3.1-pro-preview", "gemini-3.8-flash", "gemini-3.5-flash-lite"] },
    compat:    { name: "OpenAI 兼容", models: [] },
  };
  const CUSTOM = "__custom__";
  const DEFAULT_PROFILE = "我是表示论方向的研究者，关注 τ-tilting/silting 理论、Brauer 图代数、gentle 代数、n-cluster tilting、DG 代数与代数几何。";

  const store = {
    get: (k, d) => { try { const v = localStorage.getItem("kg." + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set: (k, v) => localStorage.setItem("kg." + k, JSON.stringify(v)),
  };

  let focus = null;      // {kind, graph, id, label, context()}
  let controller = null; // 当前请求的 AbortController

  // ---------- 设置 ----------
  const settings = () => ({
    keys: store.get("keys", {}),
    compatBase: store.get("compatBase", ""),
    profile: store.get("profile", DEFAULT_PROFILE),
    maxTokens: store.get("maxTokens", 16000),
  });
  function openSettings() {
    const s = settings();
    $("key-anthropic").value = s.keys.anthropic || "";
    $("key-openai").value = s.keys.openai || "";
    $("key-gemini").value = s.keys.gemini || "";
    $("key-compat").value = s.keys.compat || "";
    $("compat-base").value = s.compatBase;
    $("research-profile").value = s.profile;
    $("max-tokens").value = s.maxTokens;
    $("settings-modal").classList.remove("hidden");
  }
  function saveSettings() {
    store.set("keys", {
      anthropic: $("key-anthropic").value.trim(), openai: $("key-openai").value.trim(),
      gemini: $("key-gemini").value.trim(), compat: $("key-compat").value.trim(),
    });
    store.set("compatBase", $("compat-base").value.trim().replace(/\/+$/, ""));
    store.set("profile", $("research-profile").value.trim());
    store.set("maxTokens", Math.max(256, parseInt($("max-tokens").value, 10) || 16000));
    $("settings-modal").classList.add("hidden");
  }

  // ---------- 模型选择 ----------
  function fillProviders() {
    const sel = $("provider");
    sel.innerHTML = Object.entries(PROVIDERS).map(([k, p]) => `<option value="${k}">${p.name}</option>`).join("");
    sel.value = store.get("provider", "anthropic");
    sel.onchange = () => { store.set("provider", sel.value); fillModels(); };
    fillModels();
  }
  function fillModels() {
    const prov = $("provider").value;
    const sel = $("model"), custom = $("model-custom");
    const models = PROVIDERS[prov].models;
    sel.innerHTML = models.map((m) => `<option>${m}</option>`).join("") + `<option value="${CUSTOM}">自定义…</option>`;
    const saved = store.get("model." + prov, models[0] || CUSTOM);
    const savedCustom = store.get("customModel." + prov, "");
    if (models.includes(saved)) sel.value = saved; else { sel.value = CUSTOM; custom.value = savedCustom || (saved !== CUSTOM ? saved : ""); }
    const sync = () => {
      custom.classList.toggle("hidden", sel.value !== CUSTOM);
      store.set("model." + prov, sel.value);
    };
    sel.onchange = sync;
    custom.oninput = () => store.set("customModel." + prov, custom.value.trim());
    sync();
  }
  const currentModel = () => ($("model").value === CUSTOM ? $("model-custom").value.trim() : $("model").value);

  // ---------- 历史（按节点/连线分别保存） ----------
  const histKey = () => "hist." + (focus ? `${focus.graph}:${focus.kind}:${focus.id}` : "free");
  const loadHist = () => store.get(histKey(), []);
  const saveHist = (h) => store.set(histKey(), h);

  function renderMessages() {
    const box = $("messages");
    const hist = loadHist();
    box.innerHTML = hist.length ? "" : `<div class="msg assistant" style="color:#6b7280">${
      focus ? `针对「${esc(focus.label)}」提问。已自动附上它的介绍、相邻联系和相关论文摘要。` : "自由提问。选中节点或连线后，会针对它分别保存对话。"}</div>`;
    hist.forEach((m) => box.appendChild(msgEl(m)));
    box.scrollTop = box.scrollHeight;
  }
  function msgEl(m) {
    const d = document.createElement("div");
    d.className = "msg " + m.role;
    if (m.role === "assistant") d.innerHTML = (m.model ? `<div class="meta">${esc(m.model)}</div>` : "") + renderMD(m.content);
    else d.textContent = m.content;
    return d;
  }

  function setFocus(f) {
    focus = f;
    $("chat-focus").textContent = f ? (f.kind === "node" ? "节点：" : "联系：") + f.label : "未选中：自由提问";
    renderMessages();
  }

  // ---------- 提示词 ----------
  function systemPrompt() {
    const s = settings();
    const parts = [
      "你是一位数学研究助手，擅长表示论、同调代数与相关几何。用中文回答，数学术语保留英文；公式用 LaTeX（行内 $...$，独立 $$...$$）。回答要准确、紧凑；不确定的地方直接说明，不要编造文献。",
      s.profile ? `【用户背景】${s.profile}` : "",
    ];
    if (focus && $("use-context").checked) {
      parts.push("以下是用户个人论文知识网中的当前内容（来自其 Obsidian 论文笔记），回答时优先结合这些内容：\n\n" + focus.context());
    }
    return parts.filter(Boolean).join("\n\n");
  }

  // ---------- SSE 流读取 ----------
  async function readSSE(resp, onEvent) {
    const reader = resp.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let i;
      while ((i = buf.search(/\r?\n\r?\n/)) >= 0) {
        const chunk = buf.slice(0, i);
        buf = buf.slice(i).replace(/^\r?\n\r?\n/, "");
        let event = "", data = "";
        for (const line of chunk.split(/\r?\n/)) {
          if (line.startsWith("event:")) event = line.slice(6).trim();
          else if (line.startsWith("data:")) data += line.slice(5).trim();
        }
        if (data) onEvent(event, data);
      }
    }
  }
  async function httpError(resp) {
    let t = await resp.text();
    try { const j = JSON.parse(t); t = j.error?.message || j.message || t; } catch {}
    return new Error(`HTTP ${resp.status}：${t}`);
  }

  // ---------- 各家接口 ----------
  async function callAnthropic(key, model, system, msgs, maxTokens, signal, onText) {
    const resp = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", signal,
      headers: {
        "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({ model, max_tokens: maxTokens, system, messages: msgs, stream: true }),
    });
    if (!resp.ok) throw await httpError(resp);
    await readSSE(resp, (ev, data) => {
      const j = JSON.parse(data);
      if (j.type === "content_block_delta" && j.delta?.type === "text_delta") onText(j.delta.text);
      else if (j.type === "message_delta" && j.delta?.stop_reason === "refusal") onText("\n\n> （模型拒绝回答此请求）");
      else if (j.type === "message_delta" && j.delta?.stop_reason === "max_tokens") onText("\n\n> （达到最大输出长度，已截断）");
      else if (j.type === "error") throw new Error(j.error?.message || "Claude 返回错误");
    });
  }

  async function callOpenAI(key, model, system, msgs, maxTokens, signal, onText) {
    const resp = await fetch("https://api.openai.com/v1/responses", {
      method: "POST", signal,
      headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
      body: JSON.stringify({ model, instructions: system, input: msgs, stream: true, max_output_tokens: maxTokens }),
    });
    if (!resp.ok) throw await httpError(resp);
    await readSSE(resp, (ev, data) => {
      if (data === "[DONE]") return;
      const j = JSON.parse(data);
      const type = j.type || ev;
      if (type === "response.output_text.delta") onText(j.delta || "");
      else if (type === "response.refusal.delta") onText(j.delta || "");
      else if (type === "error" || type === "response.failed")
        throw new Error(j.error?.message || j.response?.error?.message || "OpenAI 返回错误");
    });
  }

  async function callCompat(base, key, model, system, msgs, maxTokens, signal, onText) {
    if (!base) throw new Error("请先在“设置”里填写 OpenAI 兼容接口的 Base URL。");
    const resp = await fetch(base + "/chat/completions", {
      method: "POST", signal,
      headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
      body: JSON.stringify({ model, messages: [{ role: "system", content: system }, ...msgs], stream: true, max_tokens: maxTokens }),
    });
    if (!resp.ok) throw await httpError(resp);
    await readSSE(resp, (ev, data) => {
      if (data === "[DONE]") return;
      const j = JSON.parse(data);
      const t = j.choices?.[0]?.delta?.content;
      if (t) onText(t);
    });
  }

  async function callGemini(key, model, system, msgs, maxTokens, signal, onText) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`;
    const resp = await fetch(url, {
      method: "POST", signal,
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: msgs.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
        generationConfig: { maxOutputTokens: maxTokens },
      }),
    });
    if (!resp.ok) throw await httpError(resp);
    await readSSE(resp, (ev, data) => {
      const j = JSON.parse(data);
      if (j.error) throw new Error(j.error.message);
      for (const p of j.candidates?.[0]?.content?.parts || []) if (p.text && !p.thought) onText(p.text);
    });
  }

  // ---------- 发送 ----------
  async function send(text) {
    const prov = $("provider").value, model = currentModel();
    const s = settings();
    const key = s.keys[prov];
    const hist = loadHist();
    hist.push({ role: "user", content: text });
    saveHist(hist);
    renderMessages();

    const box = $("messages");
    const out = document.createElement("div");
    out.className = "msg assistant";
    out.innerHTML = `<div class="meta">${esc(PROVIDERS[prov].name)} · ${esc(model || "?")}</div><span style="color:#9ca3af">思考中…</span>`;
    box.appendChild(out);
    box.scrollTop = box.scrollHeight;

    if (!model) return fail(out, "请先选择或填写模型名。", hist);
    if (!key && prov !== "compat") return fail(out, `还没有填 ${PROVIDERS[prov].name} 的 API key：点右上角“设置”。`, hist);

    const msgs = hist.map((m) => ({ role: m.role, content: m.content }));
    const system = systemPrompt();
    let acc = "";
    let pending = false;
    const onText = (t) => {
      acc += t;
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        out.innerHTML = `<div class="meta">${esc(PROVIDERS[prov].name)} · ${esc(model)}</div>` + renderMD(acc);
        box.scrollTop = box.scrollHeight;
      });
    };
    controller = new AbortController();
    toggleBusy(true);
    try {
      const args = [model, system, msgs, s.maxTokens, controller.signal, onText];
      if (prov === "anthropic") await callAnthropic(key, ...args);
      else if (prov === "openai") await callOpenAI(key, ...args);
      else if (prov === "gemini") await callGemini(key, ...args);
      else await callCompat(s.compatBase, key, ...args);
    } catch (e) {
      if (e.name === "AbortError") acc += "\n\n> （已停止）";
      else {
        const net = e instanceof TypeError;
        const hint = net ? "\n\n网络请求失败：可能是断网、key 无效被拦截，或浏览器阻止了从本地文件发出的请求。若一直如此，请双击 4.知识网站 里的「启动.command」，用本地服务器方式打开。" : "";
        if (!acc) { controller = null; toggleBusy(false); return fail(out, `${e.message}${hint}`, hist); }
        acc += `\n\n> 出错：${e.message}`;
      }
    } finally {
      controller = null;
      toggleBusy(false);
    }
    hist.push({ role: "assistant", content: acc, model: `${PROVIDERS[prov].name} · ${model}` });
    saveHist(hist);
    renderMessages();
  }
  function fail(out, msg, hist) {
    out.className = "msg error";
    out.textContent = msg;
    const last = hist.pop();  // 失败的提问不进历史，放回输入框方便重试
    saveHist(hist);
    if (last && !$("chat-input").value) $("chat-input").value = last.content;
  }
  function toggleBusy(b) {
    $("btn-send").disabled = b;
    $("btn-stop").classList.toggle("hidden", !b);
  }

  // ---------- 导出 ----------
  function exportMD() {
    const hist = loadHist();
    if (!hist.length) return;
    const title = focus ? focus.label : "自由提问";
    const date = new Date().toISOString().slice(0, 10);
    const md = [`---`, `type: AI对话`, `topic: "${title.replace(/"/g, "'")}"`, `date: ${date}`, `source: 论文知识网`, `---`, ``, `# ${title}`, ``,
      ...hist.map((m) => (m.role === "user" ? `## 问\n\n${m.content}\n` : `## 答（${m.model || "AI"}）\n\n${m.content}\n`))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([md], { type: "text/markdown" }));
    a.download = `${date} ${title.replace(/[\\/:*?"<>|]/g, "_")}.md`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ---------- 绑定 ----------
  function init() {
    fillProviders();
    $("btn-settings").onclick = openSettings;
    $("btn-settings-cancel").onclick = () => $("settings-modal").classList.add("hidden");
    $("btn-settings-save").onclick = saveSettings;
    $("btn-clear").onclick = () => { saveHist([]); renderMessages(); };
    $("btn-export").onclick = exportMD;
    $("btn-stop").onclick = () => controller && controller.abort();
    $("chat-form").onsubmit = (e) => {
      e.preventDefault();
      const t = $("chat-input").value.trim();
      if (!t || controller) return;
      $("chat-input").value = "";
      send(t);
    };
    $("chat-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("chat-form").requestSubmit(); }
    });
    renderMessages();
    if (!Object.values(settings().keys).some(Boolean))
      $("messages").insertAdjacentHTML("afterbegin", `<div class="msg assistant" style="color:#6b7280">首次使用：点右上角“设置”填入 API key。</div>`);
  }
  window.KG_CHAT = { setFocus };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
