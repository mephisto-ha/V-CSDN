// Original V-CSDN force graph, shared by the reference and document views.
const Ie=window.React,e=Ie
    var xn = [{ n: "前端与图形", cats: ["前端", "图形"], light: "#2f6fd0", dark: "#7fb0ff" }, { n: "后端与网络", cats: ["后端", "数据库", "架构", "网络"], light: "#0b7a75", dark: "#5fd0c5" }, { n: "编程与工程", cats: ["编程", "工程"], light: "#5a6472", dark: "#b4bdc9" }, { n: "安全", cats: ["安全"], light: "#b3261e", dark: "#ff8f85" }, { n: "AI 与科研", cats: ["AI", "机器学习", "科研"], light: "#7a3fb5", dark: "#c9a0f5" }, { n: "计算机基础", cats: ["数据结构", "算法", "操作系统", "组成原理"], light: "#9a5b00", dark: "#f0b35a" }, { n: "硬件", cats: ["硬件"], light: "#2c7a2f", dark: "#7fd08a" }, { n: "创作与设计", cats: ["设计", "动画", "影视", "绘画"], light: "#b0306f", dark: "#f49ac4" }, {n:"商业与职业",cats:["商业","职业"],light:"#bc5b18",dark:"#ffb47a"}], Zr = (n) => xn.findIndex((t) => t.cats.includes(n));
    function Rr(n) {
      return n.map((t, s) => {
        let i = 14 * Math.sqrt(s + 0.5), o = s * 2.39996;
        return { ...t, x: (t.hx ?? 0) + i * Math.cos(o), y: (t.hy ?? 0) + i * Math.sin(o), vx: 0, vy: 0 };
      });
    }
    function js(n, t, s, i = 1) {
      for (let r = 0; r < n.length; r++) for (let l = r + 1; l < n.length; l++) {
        let a = n[r], h = n[l], d = h.x - a.x, u = h.y - a.y, c = d * d + u * u;
        if (c > 16e4 * i) continue;
        c < 1 && (d = 0.5 + r * 0.01, u = 0.5 - l * 0.01, c = 1);
        let m = Math.sqrt(c), p = a.r + h.r + 8, f = (900 * i / c + (m < p ? (p - m) * 0.25 : 0)) * s, y = d / m * f, b = u / m * f;
        a.vx -= y, a.vy -= b, h.vx += y, h.vy += b;
      }
      let o = new Array(n.length).fill(0);
      t.forEach((r) => {
        o[r.a]++, o[r.b]++;
      });
      for (let r of t) {
        let l = n[r.a], a = n[r.b], h = a.x - l.x, d = a.y - l.y, u = Math.hypot(h, d) || 1, c = (u - 62 * i) / u * 0.32 * s / Math.sqrt(Math.min(o[r.a], o[r.b]) || 1);
        l.vx += h * c, l.vy += d * c, a.vx -= h * c, a.vy -= d * c;
      }
      for (let r of n) {
        if (r.fixed) {
          r.vx = r.vy = 0;
          continue;
        }
        r.vx = (r.vx - (r.x - (r.hx ?? 0)) * 0.014 * s) * 0.62, r.vy = (r.vy - (r.y - (r.hy ?? 0)) * 0.014 * s) * 0.62;
        let l = Math.hypot(r.vx, r.vy), a = l > 24 ? 24 / l : 1;
        r.x += r.vx * a, r.y += r.vy * a;
      }
    }
    var w1 = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), x2 = [0, 1, 3, 4, 7, 6, 5, 2, 8], b2 = () => getComputedStyle(document.documentElement).colorScheme.includes("dark");
    function Fs({ net: n, sel: t, onPick: s, wheel: i = true, labels: o = "auto", caption = "概念网络", focus=0, onClear }) {
      let r = (0, Ie.useRef)(null), l = (0, Ie.useRef)(null), a = (0, Ie.useRef)({ sel: t, onPick: s }), h = (0, Ie.useRef)(null);
      return a.current = { sel: t, onPick: s, onClear }, (0, Ie.useEffect)(() => {
        let d = r.current, u = l.current, c = u.getContext("2d"), m = new Map(n.nodes.map((L, U) => [L.id, U])), p = n.links.map(([L, U]) => ({ a: m.get(L), b: m.get(U) })), f = n.nodes.map(() => 0), y = n.nodes.map(() => /* @__PURE__ */ new Set());
        p.forEach((L) => {
          f[L.a]++, f[L.b]++, y[L.a].add(L.b), y[L.b].add(L.a);
        });
        let narrow=d.clientWidth < 580, b = n.nodes.length < 60, x = b ? 2.4 : 1.7, v = b ? 0 : 400, E = (L) => {
          let U = n.nodes[L], se = U.g >= 0 ? U.g : n.nodes[[...y[L]][0]]?.g ?? 0, ue = x2.indexOf(se) / xn.length * 6.283 - 1.2;
          return { hx: Math.cos(ue) * v * (narrow?0.94:1.45), hy: Math.sin(ue) * v * (narrow?1.46:0.85) };
        }, $ = Rr(n.nodes.map((L, U) => ({ id: L.id, r: L.kind === "art" ? 3.5 : (b ? 6 : 5) + Math.sqrt(f[U]) * 2, ...E(U) })));
        const times=Math.max(12,Math.min(320,Math.round(32000000/Math.max(1,$.length**2))));
        for (let L = 0; L < times; L++) js($, p, 1 - L / (times*1.125), x);
        let S = 0, A = 0, w = 0, _ = 0, G = -1, z = { x: 0, y: 0, k: 1 }, X = false, P = () => {
          if(!$.length)return;let L = $.map((ne) => ne.x), U = $.map((ne) => ne.y), se = Math.min(...L) - 40, ue = Math.max(...L) + 40, J = Math.min(...U) - 30, te = Math.max(...U) + 30, de = Math.min((w-22) / (ue - se), (_-24) / (te - J), 1.7);
          z = { k: de, x: w / 2 - (se + ue) / 2 * de, y: _ / 2 - (J + te) / 2 * de };
        }, H = () => {
          A = 0, S > 0.02 && (js($, p, S, x), S *= 0.985, K());
          let L = b2(), U = w1("--text"), se = w1("--text2"), ue = w1("--card"), J = devicePixelRatio || 1, te = G >= 0 ? G : m.get(a.current.sel ?? "") ?? -1, de = (pe) => n.nodes[pe].g < 0 ? se : xn[n.nodes[pe].g][L ? "dark" : "light"];
          c.setTransform(J, 0, 0, J, 0, 0), c.clearRect(0, 0, w, _), c.translate(z.x, z.y), c.scale(z.k, z.k);
          let ne = (pe) => te < 0 || pe === te || y[te].has(pe);
          for (let pe of p) {
            let be = te >= 0 && (pe.a === te || pe.b === te);
            c.globalAlpha = te < 0 ? 0.3 : be ? 0.9 : b ? 0.35 : 0.07, c.strokeStyle = be ? de(te) : se, c.lineWidth = (be ? 1.6 : 1) / z.k, c.beginPath(), c.moveTo($[pe.a].x, $[pe.a].y), c.lineTo($[pe.b].x, $[pe.b].y), c.stroke();
          }
          $.forEach((pe, be) => {
            c.globalAlpha = ne(be) || b ? 1 : 0.16, c.fillStyle = de(be), c.beginPath(), n.nodes[be].kind === "art" ? c.rect(pe.x - pe.r, pe.y - pe.r, pe.r * 2, pe.r * 2) : c.arc(pe.x, pe.y, pe.r, 0, 7), c.fill(), be === te && (c.lineWidth = 2 / z.k, c.strokeStyle = U, c.stroke());
          });
          let ye = Math.max(11, Math.min(14, 12.5 * Math.sqrt(z.k))) / z.k;
          c.font = `${ye}px ${w1("--font")}`, c.textAlign = "center", c.textBaseline = "top", c.lineJoin = "round";
          // Place names in screen space. Skip obscured labels until the view is enlarged.
          const labelOrder=$.map((_,k)=>k).sort((a,b)=>+(b===te)-+(a===te)||Number(y[te]?.has(b)||0)-Number(y[te]?.has(a)||0)||f[b]-f[a])
          const taken=[],space=3/z.k, bounds=[-z.x/z.k,-z.y/z.k,(w-z.x)/z.k,(_-z.y)/z.k]
          const visible=$.filter(v=>v.x>bounds[0]&&v.x<bounds[2]&&v.y>bounds[1]&&v.y<bounds[3])
          for(const k of labelOrder){
            if(!ne(k)&&!b || o==='auto'&&te<0&&n.nodes[k].kind==='art'&&z.k<1.5&&!b)continue
            const v=$[k]
            if(v.x<bounds[0]||v.y<bounds[1]||v.x>bounds[2]||v.y>bounds[3])continue
            const title=n.nodes[k].label, txt=title.length>18?title.slice(0,17)+'…':title, half=c.measureText(txt).width/2
            const xx=Math.max(bounds[0]+half+space,Math.min(v.x,bounds[2]-half-space))
            for(const dy of [v.r+space,-v.r-ye-space]){
              const yy=v.y+dy, left=xx-half-space,right=xx+half+space,top=yy-space/2,bottom=yy+ye+space
              if(top<bounds[1]||bottom>bounds[3]||taken.some(t=>t.l<right&&left<t.r&&t.t<bottom&&top<t.b))continue
              if(k!==te&&te<0&&visible.some(p=>p!==v&&p.x+p.r>left&&p.x-p.r<right&&p.y+p.r>top&&p.y-p.r<bottom))continue
              taken.push({l:left,r:right,t:top,b:bottom})
              c.globalAlpha=1;c.lineWidth=3/z.k;c.strokeStyle=ue;c.strokeText(txt,xx,yy);c.fillStyle=U;c.fillText(txt,xx,yy)
              break
            }
          }
          c.globalAlpha = 1;
        }, K = () => {
          A || (A = requestAnimationFrame(H));
        }, Pe = (L, U = w / 2, se = _ / 2) => {
          let ue = Math.min(5, Math.max(0.2, z.k * L));
          z = { k: ue, x: U - (U - z.x) * ue / z.k, y: se - (se - z.y) * ue / z.k }, X = true, K();
        };
        h.current = { fit: () => {
          X=false,P(), K();
        }, zoom: Pe, wake: K, look: (L) => {
          let U = $[m.get(L) ?? -1];
          if (!U) return;
          let se = Math.max(z.k, 1.1);
          z = { k: se, x: w / 2 - U.x * se, y: _ / 2 - U.y * se }, X = true, K();
        } };
        let resize=()=>{
          if (w = d.clientWidth, _ = d.clientHeight, !w || !_) return;
          let L = devicePixelRatio || 1;
          u.width = w * L, u.height = _ * L, u.style.width = w + "px", u.style.height = _ + "px", X || P(), K();
        };const me=new ResizeObserver(resize);resize();me.observe(d);
        let k = (L) => {
          let U = u.getBoundingClientRect();
          return [L.clientX - U.left, L.clientY - U.top];
        }, C = (L, U) => {
          let se = (L - z.x) / z.k, ue = (U - z.y) / z.k, J = -1, te = (B ? 16 : 9) / z.k;
          return $.forEach((de, ne) => {
            let ye = Math.hypot(de.x - se, de.y - ue) - de.r;
            ye < te && (te = ye, J = ne);
          }), J;
        }, B = null, V = /* @__PURE__ */ new Map(), W = (L) => {
          let [U, se] = k(L);
          V.set(L.pointerId, [U, se]); if(V.size>1){if(B&&B.i>=0)$[B.i].fixed=false;B=null;return} B = { x: U, y: se, i: -1, moved: 0 }; B.i = C(U, se);
          try {
            u.setPointerCapture(L.pointerId);
          } catch {
          }
        }, Q = (L) => {
          let [U, se] = k(L), ue = V.get(L.pointerId);
          if (!ue) {
            let J = C(U, se);
            J !== G && (G = J, u.title=J>=0?n.nodes[J].label:"", u.style.cursor = J >= 0 ? "pointer" : "grab", K());
            return;
          }
          if (V.size === 2) {
            let J = [...V].find(([ne]) => ne !== L.pointerId)[1], te = Math.hypot(ue[0] - J[0], ue[1] - J[1]), de = Math.hypot(U - J[0], se - J[1]);
            te && Pe(de / te, (U + J[0]) / 2, (se + J[1]) / 2);
          } else if (B && (B.moved += Math.hypot(U - ue[0], se - ue[1]), B.moved > 5)) {
            if (X = true, B.i >= 0) {
              let J = $[B.i];
              J.fixed = true, J.x = (U - z.x) / z.k, J.y = (se - z.y) / z.k, matchMedia("(prefers-reduced-motion: reduce)").matches || (S = Math.max(S, 0.35));
            } else z.x += U - ue[0], z.y += se - ue[1];
            K();
          }
          V.set(L.pointerId, [U, se]);
        }, Ne = (L) => {
          B && B.moved <= 5 && V.size === 1 && L.type === "pointerup" && (B.i>=0 ? a.current.onPick(n.nodes[B.i].id) : a.current.onClear?.()), B && B.i >= 0 && ($[B.i].fixed = false), V.delete(L.pointerId), B = null;
        }, Ue = () => {
          !V.size && G >= 0 && (G = -1, K());
        }, ot = (L) => {
          if (!i && !L.ctrlKey && !L.metaKey) return;
          L.preventDefault();
          let U = u.getBoundingClientRect();
          Pe(Math.exp(-L.deltaY * (L.ctrlKey ? 0.01 : 16e-4)), L.clientX - U.left, L.clientY - U.top);
        }, h1 = new AbortController(), Ft = { signal: h1.signal };
        u.addEventListener("pointerdown", W, Ft), u.addEventListener("pointermove", Q, Ft), u.addEventListener("pointerup", Ne, Ft), u.addEventListener("pointercancel", Ne, Ft), u.addEventListener("pointerleave", Ue, Ft), u.addEventListener("wheel", ot, { ...Ft, passive: false });
        let Vt = matchMedia("(prefers-color-scheme: dark)"), M = new MutationObserver(K);
        return Vt.addEventListener("change", K), M.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] }), () => {
          cancelAnimationFrame(A), me.disconnect(), M.disconnect(), Vt.removeEventListener("change", K), h1.abort();
        };
      }, [n, i, o]), (0, Ie.useEffect)(() => {
        h.current?.wake();
      }, [t]), Ie.useEffect(()=>{if(focus&&t)h.current?.look(t)},[focus]), e.createElement("div", { className: "net", ref: r }, e.createElement("canvas", { ref: l, role: "img", "aria-label": caption+"，共 "+n.nodes.length+" 个点，"+n.links.length+" 组连线" }), e.createElement("div", { className: "zoom" }, e.createElement("button", { "aria-label": "缩小", onClick: () => h.current?.zoom(0.75) }, "−"), e.createElement("button", { onClick: () => h.current?.fit() }, "适应"), e.createElement("button", { "aria-label": "放大", onClick: () => h.current?.zoom(1.33) }, "+")));
    }

export {Fs as Force94, xn as groups94, Zr as groupOf94}
