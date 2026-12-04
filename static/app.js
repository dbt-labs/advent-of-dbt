(function () {
  const KEY = "aod-" + AOD.year;
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const store = (s) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
  async function sha(t) {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
    return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, "0")).join("");
  }
  const isSolved = (s, day, part) => !!(s[day] && s[day][part]);

  // ---- day page: answer forms and part 2 gate
  const part2 = document.getElementById("part2");
  function refreshGate() {
    if (!part2) return;
    const day = document.body.dataset.day;
    const reveal = AOD.reveal && /[?&]reveal\b/.test(location.search);
    const open = reveal || isSolved(load(), day, "part1");
    part2.hidden = !open;
    const note = document.getElementById("part2-lock");
    if (note) note.hidden = open;
    const after = document.getElementById("after");
    if (after) after.hidden = !(reveal || isSolved(load(), day, "part2"));
  }
  document.querySelectorAll("form.answer").forEach((f) => {
    const day = f.dataset.day, part = f.dataset.part;
    const msg = f.querySelector(".msg"), input = f.querySelector("input");
    const mark = () => {
      if (isSolved(load(), day, part)) {
        f.classList.add("solved");
        msg.className = "msg ok";
        msg.textContent = "Crumb found.";
      }
    };
    mark();
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const h = await sha(`${AOD.salt}:${day}:${part}:${norm(input.value)}`);
      if (h === AOD.hashes[day][part]) {
        const s = load(); s[day] = s[day] || {}; s[day][part] = true; store(s);
        mark(); refreshGate(); input.value = "";
      } else {
        msg.className = "msg bad";
        msg.textContent = "Not quite. Check the command and try again.";
      }
    });
  });
  refreshGate();

  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) {}
    const ta = document.createElement("textarea");
    ta.value = t; ta.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    ta.remove();
    return ok;
  }
  document.querySelectorAll("main pre").forEach((pre) => {
    const wrap = document.createElement("div");
    wrap.className = "codewrap";
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);
    const b = document.createElement("button");
    b.type = "button"; b.className = "copy"; b.textContent = "Copy";
    b.setAttribute("aria-label", "Copy code to clipboard");
    let timer;
    b.addEventListener("click", async () => {
      const ok = await copyText(pre.innerText.replace(/\n$/, ""));
      b.textContent = ok ? "Copied!" : "Press Ctrl+C";
      b.classList.toggle("done", ok);
      clearTimeout(timer);
      timer = setTimeout(() => { b.textContent = "Copy"; b.classList.remove("done"); }, 1800);
    });
    wrap.appendChild(b);
  });

  // ---- calendar: progress
  const dots = document.querySelectorAll(".crumb");
  if (dots.length || document.querySelector(".card")) {
    const s = load();
    let crumbs = 0;
    document.querySelectorAll(".card[data-day]").forEach((c) => {
      const d = c.dataset.day;
      const n = (isSolved(s, d, "part1") ? 1 : 0) + (isSolved(s, d, "part2") ? 1 : 0);
      if (n === 2) c.classList.add("done"); else if (n === 1) c.classList.add("half");
      const st = c.querySelector(".s");
      if (st && !c.classList.contains("locked") && n) st.textContent = n + " of 2 crumbs";
    });
    Object.keys(s).forEach((d) => {
      ["part1", "part2"].forEach((p, i) => {
        if (s[d][p]) { crumbs++; const dot = document.querySelector(`.crumb[data-i="${(d - 1) * 2 + i}"]`); if (dot) dot.classList.add("on"); }
      });
    });
    const c = document.getElementById("count");
    if (c) c.textContent = crumbs;
  }
  const reset = document.getElementById("reset");
  if (reset) reset.addEventListener("click", (e) => { e.preventDefault(); if (confirm("Forget all progress in this browser?")) { store({}); location.reload(); } });
})();
