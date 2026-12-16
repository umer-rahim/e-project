(() => {
    const HIDE_ON = "down";
    const body = document.body;
    const nav = document.getElementById("mainNav");
    const bar = document.createElement("div");
    bar.id = "scrollBar";
    body.appendChild(bar);
    const SHOW_AFTER = 180;
    let lastY = window.scrollY;
    let origin = lastY;
    let ticking = false;
    const update = () => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
        const menuOpen = nav && nav.querySelector(".navbar-collapse.show");
        if (y < 80 || menuOpen) {
            body.classList.remove("bars-hidden");
            origin = y;
        } else if (y !== lastY) {
            const movingDown = y > lastY;
            const hideDirection = HIDE_ON === "up" ? !movingDown : movingDown;
            if (hideDirection) {
                origin = y;
                if (Math.abs(y - lastY) > 6) body.classList.add("bars-hidden");
            } else if (Math.abs(y - origin) > SHOW_AFTER) {
                body.classList.remove("bars-hidden");
            }
        }
        if (y < 80 || menuOpen) body.classList.remove("nav-faded");
        else if (y !== lastY) body.classList.toggle("nav-faded", y > lastY);
        lastY = y;
        ticking = false;
    };
    window.addEventListener("scroll", () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }, { passive: true });
    update();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const makeSprites = theme => {
        const light = theme === "light";
        const crystals = [10, 14, 19].map(r => {
            const s = Math.ceil(r * 2 + 10);
            const c = document.createElement("canvas");
            c.width = c.height = s;
            const x = c.getContext("2d");
            x.translate(s / 2, s / 2);
            x.lineCap = "round";
            const arm = (width, color) => {
                x.lineWidth = width;
                x.strokeStyle = color;
                for (let i = 0; i < 6; i++) {
                    x.save();
                    x.rotate(i * Math.PI / 3);
                    x.beginPath();
                    x.moveTo(0, 0);
                    x.lineTo(0, -r);
                    [.45, .72].forEach((t, k) => {
                        const y = -r * t, l = r * (k ? .2 : .32);
                        x.moveTo(0, y);
                        x.lineTo(-l * .8, y - l * .6);
                        x.moveTo(0, y);
                        x.lineTo(l * .8, y - l * .6);
                    });
                    x.stroke();
                    x.restore();
                }
            };
            if (light) {
                arm(r / 6 + 1.8, "rgba(171,240,255,.95)");
                arm(r / 12 + .8, "#abf0ff");
            } else {
                x.shadowColor = "rgba(171,240,255,.95)";
                x.shadowBlur = 5;
                arm(r / 12 + .9, "rgba(171,240,255,.97)");
            }
            return c;
        });
        const balls = [2.4, 3.4, 4.6].map(r => {
            const s = Math.ceil(r * 2 + 10);
            const c = document.createElement("canvas");
            c.width = c.height = s;
            const x = c.getContext("2d");
            x.translate(s / 2, s / 2);
            x.shadowColor = light ? "rgba(120,200,225,.55)" : "rgba(171,240,255,.9)";
            x.shadowBlur = light ? 3.5 : 6;
            const g = x.createRadialGradient(-r * .3, -r * .3, 0, 0, 0, r);
            g.addColorStop(0, "#abf0ff");
            g.addColorStop(1, light ? "#d8f7ff" : "#c9f5ff");
            x.fillStyle = g;
            x.beginPath();
            x.arc(0, 0, r, 0, Math.PI * 2);
            x.fill();
            if (light) {
                x.shadowBlur = 0;
                x.strokeStyle = "rgba(90,180,210,.7)";
                x.lineWidth = .9;
                x.stroke();
            }
            return c;
        });
        return { crystals, balls };
    };
    const sprites = { light: makeSprites("light"), dark: makeSprites("dark") };

    const scenes = [];
    let running = false;

    const spawn = (scene, top) => {
        const sp = sprites[scene.theme];
        const crystal = Math.random() < .42;
        const pool = crystal ? sp.crystals : sp.balls;
        return {
            img: pool[Math.floor(Math.random() * pool.length)],
            crystal,
            x: Math.random() * scene.w,
            y: top ? -20 : Math.random() * scene.h,
            s: crystal ? Math.random() * .45 + .3 : Math.random() * .7 + .45,
            p: Math.random() * 6.28,
            r: Math.random() * 6.28,
            rs: (Math.random() - .5) * .025,
            a: Math.random() * .35 + .55
        };
    };

    const resize = scene => {
        scene.w = scene.cv.width = scene.host.clientWidth;
        scene.h = scene.cv.height = scene.host.clientHeight;
        const want = Math.round(Math.min(scene.max, Math.max(10, scene.w * scene.h / scene.area)));
        while (scene.flakes.length < want) scene.flakes.push(spawn(scene, false));
        scene.flakes.length = Math.min(scene.flakes.length, want);
    };

    const frame = () => {
        let any = false;
        for (const sc of scenes) {
            if (!sc.visible) continue;
            any = true;
            const ctx = sc.ctx;
            ctx.clearRect(0, 0, sc.w, sc.h);
            for (const f of sc.flakes) {
                f.y += f.s;
                f.p += .013;
                f.r += f.rs;
                f.x += Math.sin(f.p) * .4 + .1;
                if (f.y > sc.h + 24) Object.assign(f, spawn(sc, true));
                if (f.x > sc.w + 24) f.x = -24;
                ctx.globalAlpha = f.a;
                if (f.crystal) {
                    ctx.save();
                    ctx.translate(f.x, f.y);
                    ctx.rotate(f.r);
                    ctx.drawImage(f.img, -f.img.width / 2, -f.img.height / 2);
                    ctx.restore();
                } else {
                    ctx.drawImage(f.img, f.x - f.img.width / 2, f.y - f.img.height / 2);
                }
            }
        }
        running = any;
        if (any) requestAnimationFrame(frame);
    };

    const addScene = (host, theme, cls, before, area, max) => {
        if (!host) return;
        if (getComputedStyle(host).position === "static") host.style.position = "relative";
        const cv = document.createElement("canvas");
        cv.className = cls;
        cv.setAttribute("aria-hidden", "true");
        if (before) host.insertBefore(cv, before);
        else host.appendChild(cv);
        const scene = { host, cv, ctx: cv.getContext("2d"), theme, flakes: [], w: 0, h: 0, visible: false, area, max };
        scenes.push(scene);
        resize(scene);
        new ResizeObserver(() => resize(scene)).observe(host);
        new IntersectionObserver(entries => {
            scene.visible = entries[0].isIntersecting;
            if (scene.visible && !running) {
                running = true;
                requestAnimationFrame(frame);
            }
        }).observe(host);
    };

    if (!reduce) {
        const hero = document.getElementById("home");
        if (hero) addScene(hero, "dark", "hero-snow", hero.querySelector(".hero-content"), 14000, 80);
        ["#about > div:first-of-type", "#overview", "#typeStage", "#organizations", "#history > div:first-of-type", "#milestones", "#stories", "#updates"]
            .forEach(sel => addScene(document.querySelector(sel), "light", "snow-canvas", null, 20000, 55));
    }

    const track = document.getElementById("typeTrack");
    const stage = document.getElementById("typeStage");
    if (track && stage) {
        const slides = Array.from(stage.querySelectorAll(".ts-slide"));
        const total = slides.length;
        const num = document.getElementById("tsNum");
        const fill = document.getElementById("tsFill");
        const parts = slides.map(sl => ({
            head: sl.querySelector(".ts-head"),
            fig: sl.querySelector(".ts-img"),
            img: sl.querySelector(".ts-img img"),
            text: sl.querySelector(".ts-text")
        }));
        const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
        const seg = (t, a, b) => 1 - Math.pow(1 - clamp((t - a) / (b - a)), 3);
        let step = 0, lead = 0, top0 = 60, shown = -1, queued = false;
        const measure = () => {
            const vh = window.innerHeight;
            step = Math.max(vh * .6, 400);
            lead = Math.min(vh * .35, step * .55);
            top0 = parseFloat(getComputedStyle(stage).top) || 60;
            track.style.height = stage.offsetHeight + total * step - lead + "px";
            render();
        };
        const render = () => {
            queued = false;
            const r = track.getBoundingClientRect();
            const q = top0 - r.top + lead;
            const active = clamp(Math.floor(q / step), 0, total - 1);
            slides.forEach((sl, i) => {
                const t = q / step - i;
                const last = i === total - 1;
                if (t < -.001 || (t > 1.001 && !last)) {
                    sl.style.visibility = "hidden";
                    return;
                }
                sl.style.visibility = "visible";
                const p = parts[i];
                const h = seg(t, 0, .14);
                const im = seg(t, .06, .3);
                const tx = seg(t, .22, .44);
                const out = last ? 0 : seg(t, .84, 1);
                const live = clamp(t, 0, 1);
                sl.style.opacity = String(1 - out);
                sl.style.transform = "translateY(" + (-out * 30) + "px)";
                p.head.style.opacity = String(h);
                p.head.style.transform = "translateY(" + (1 - h) * 24 + "px)";
                p.fig.style.opacity = String(im);
                p.fig.style.transform = "translateX(" + (1 - im) * -90 + "px)";
                p.img.style.transform = "scale(" + (1.16 - .16 * im + .05 * live) + ")";
                p.text.style.opacity = String(tx);
                p.text.style.transform = "translateX(" + (1 - tx) * 70 + "px)";
            });
            if (active !== shown) {
                shown = active;
                num.textContent = String(active + 1).padStart(2, "0");
            }
            fill.style.transform = "scaleX(" + clamp(q / (total * step)) + ")";
        };
        window.addEventListener("scroll", () => {
            if (!queued) {
                queued = true;
                requestAnimationFrame(render);
            }
        }, { passive: true });
        window.addEventListener("resize", measure);
        window.addEventListener("load", measure);
        measure();
    }
})();

document.addEventListener("keydown", event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.target && event.target.closest && event.target.closest("#contactForm")) return;
    const navigationKeys = ["Tab", "Enter", " ", "Escape", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "PageUp", "PageDown", "Home", "End"];
    if (navigationKeys.includes(event.key)) return;
    if (event.key.length === 1 || event.key === "Backspace" || event.key === "Delete") {
        event.preventDefault();
    }
}, true);

(() => {
    const form = document.getElementById("contactForm");
    if (!form) return;
    const fields = ["fName", "fEmail", "fCountry", "fInterest", "fLevel", "fMsg"]
        .map(id => document.getElementById(id)).filter(Boolean);
    const emailOk = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

    const bar = document.createElement("div");
    bar.className = "cf-progress";
    bar.innerHTML = '<div class="cf-track"><span class="cf-fill"></span></div><small class="cf-label">0% complete</small>';
    form.prepend(bar);
    const fill = bar.querySelector(".cf-fill");
    const label = bar.querySelector(".cf-label");

    const update = () => {
        const done = fields.filter(f => f.value.trim() && (f.id !== "fEmail" || emailOk(f.value))).length;
        const pct = Math.round(done / fields.length * 100);
        fill.style.width = pct + "%";
        label.textContent = pct + "% complete";
        const email = document.getElementById("fEmail");
        if (email) email.classList.toggle("cf-valid", emailOk(email.value));
    };

    const msg = document.getElementById("fMsg");
    if (msg) {
        msg.maxLength = 500;
        const count = document.createElement("small");
        count.className = "cf-count";
        msg.insertAdjacentElement("afterend", count);
        const show = () => { count.textContent = msg.value.length + " / 500 characters"; };
        show();
        msg.addEventListener("input", show);
    }

    fields.forEach(f => { f.addEventListener("input", update); f.addEventListener("change", update); });
    update();
})();

(() => {
    const section = document.getElementById("records");
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = document.createElement("canvas");
    canvas.className = "wave-canvas";
    canvas.setAttribute("aria-hidden", "true");
    section.prepend(canvas);
    const ctx = canvas.getContext("2d");
    let width = 0, height = 0;

    const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = section.clientWidth;
        height = section.clientHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const waves = [
        { amp: .07, freq: .010, speed: .9, pos: .22, color: "31,111,150",  alpha: .55 },
        { amp: .09, freq: .007, speed: .6, pos: .50, color: "79,184,216",  alpha: .40 },
        { amp: .06, freq: .016, speed: 1.3, pos: .78, color: "127,227,214", alpha: .50 }
    ];

    let t = 0;
    let visible = true;
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }).observe(section);

    const draw = () => {
        if (visible) {
            ctx.clearRect(0, 0, width, height);
            waves.forEach((w, i) => {
                ctx.beginPath();
                for (let x = 0; x <= width; x += 6) {
                    const y = height * w.pos
                        + Math.sin(x * w.freq + t * w.speed) * height * w.amp
                        + Math.sin(x * w.freq * 2.3 - t * w.speed * 0.6 + i) * height * w.amp * 0.35;
                    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
                }
                ctx.strokeStyle = `rgba(${w.color},${w.alpha})`;
                ctx.lineWidth = 1.6;
                ctx.shadowColor = `rgba(${w.color},.45)`;
                ctx.shadowBlur = 8;
                ctx.stroke();
            });
            ctx.shadowBlur = 0;
            t += 0.018;
        }
        requestAnimationFrame(draw);
    };
    draw();
})();
