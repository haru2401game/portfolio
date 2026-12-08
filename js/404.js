/* ========================================
   404 ミニゲーム（キャラクターで障害物をよける）
   - 地面を歩く赤い魚 → ジャンプでよける
   - 空を飛ぶ青い魚（スコア150から）→ ジャンプしないでよける
   - だんだん速くなる。ハイスコアはこのブラウザに保存
======================================== */
/* 言語：トップページの設定（⚙ OPTIONS）で English を選んでいたら英語で表示 */
const EN = (() => {
    try {
        return JSON.parse(localStorage.getItem("pa-settings"))?.lang === "en";
    } catch {
        return false;
    }
})();
const L = (ja, en) => (EN ? en : ja);

/* 効果音：トップページの設定で「効果音 ON」のときだけ鳴らす（音量も同じ設定） */
const beep = (() => {
    let saved = {};
    try {
        saved = JSON.parse(localStorage.getItem("pa-settings")) || {};
    } catch {
        saved = {};
    }
    const volume = Number.isFinite(Number(saved.volume)) ? Number(saved.volume) : 70;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (saved.sfx !== "on" || saved.muted || volume <= 0 || !Ctx) return () => {};
    let audio = null;
    return (notes, slide = 0) => {
        audio = audio || new Ctx();
        const master = audio.createGain();
        master.gain.value = (volume / 100) * 0.1;
        master.connect(audio.destination);
        const now = audio.currentTime;
        notes.forEach(([frequency, start, length]) => {
            const osc = audio.createOscillator();
            const env = audio.createGain();
            osc.type = "square";
            osc.frequency.setValueAtTime(frequency, now + start);
            if (slide) osc.frequency.exponentialRampToValueAtTime(frequency * slide, now + start + length);
            env.gain.setValueAtTime(0.0001, now + start);
            env.gain.exponentialRampToValueAtTime(1, now + start + 0.008);
            env.gain.exponentialRampToValueAtTime(0.0001, now + start + length);
            osc.connect(env);
            env.connect(master);
            osc.start(now + start);
            osc.stop(now + start + length + 0.02);
        });
    };
})();
if (EN) {
    document.documentElement.lang = "en";
    document.title = "GAME OVER | Haruta Nagaya Portfolio";
    const set = (selector, text) => {
        const element = document.querySelector(selector);
        if (element) element.textContent = text;
    };
    set(".message", "The page you were looking for could not be found.");
    document.querySelector(".sub").innerHTML = "The URL may be wrong, or the page may have moved.<br>Since you're here, why not play a round?";
    document.querySelector("#game").setAttribute("aria-label", "Mini-game: make the character jump to dodge the fish walking on the ground. Press Space or tap to jump.");
    document.querySelector(".game-tip").innerHTML = "<kbd>SPACE</kbd> / <kbd>↑</kbd> / tap to jump. Don't jump for the flying fish — let them pass overhead.";
    set(".actions .is-primary", "▶ CONTINUE (back to top)");
    set(".actions .button:not(.is-primary)", "View all works");
    set(".nf-message", "The page you were looking for could not be found.");
    set(".nf-sub", "The URL may be wrong, or the page may have moved.");
    set(".nf-button", "Back to top");
    set(".nf-button.is-sub", "View works");
}

(() => {
    if (document.documentElement.dataset.look === "new") {
        document.title = EN ? "Page Not Found | Haruta Nagaya Portfolio" : "ページが見つかりません | 長屋晴太 Portfolio";
        return;
    } // 新デザインではミニゲームを出さない（動かさない）
    const canvas = document.getElementById("game");
    const ctx = canvas.getContext("2d");
    const scoreEl = document.getElementById("score");
    const highEl = document.getElementById("high");
    const announce = document.getElementById("announce");

    // スマホなど幅が狭いときは、画面を少し近くに寄せる（キャラが小さくなりすぎないように）
    const narrow = canvas.clientWidth < 520;
    const W = narrow ? 460 : 720;
    const H = narrow ? 250 : 240;
    const GROUND = H - 36;
    const GRAVITY = 2600;
    const JUMP = -820;

    // 高解像度の画面でもくっきり描く
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * ratio;
    canvas.height = H * ratio;
    ctx.scale(ratio, ratio);
    ctx.imageSmoothingEnabled = false;

    const load = (name) => {
        const img = new Image();
        img.src = `/portfolio/images/character/${name}.png`;
        return img;
    };
    const sprites = { player: load("Player"), walker: load("RedFish"), flyer: load("Fish") };

    let high = 0;
    try { high = Number(localStorage.getItem("pa-404-high")) || 0; } catch { high = 0; }

    const pad = (n) => String(Math.floor(n)).padStart(5, "0");
    highEl.textContent = pad(high);

    const player = { x: 76, y: GROUND, vy: 0, size: 46 };
    let obstacles = [];
    let clouds = Array.from({ length: 5 }, (_, i) => ({ x: i * (W / 4.5) + 40, y: 30 + (i % 3) * 26, w: 40 + (i % 2) * 24 }));
    let state = "ready";      // ready / play / over
    let speed = 330;
    let score = 0;
    let spawnIn = 1.2;
    let last = 0;
    let blink = 0;

    const reset = () => {
        obstacles = [];
        player.y = GROUND;
        player.vy = 0;
        speed = 330;
        score = 0;
        spawnIn = 1.1;
    };

    const jump = () => {
        if (state === "ready" || state === "over") {
            reset();
            state = "play";
            announce.textContent = L("スタート", "Start");
        }
        if (player.y >= GROUND) {
            player.vy = JUMP;
            beep([[523, 0, 0.12]], 2);
        }
    };

    const spawn = () => {
        const flying = score > 150 && Math.random() < 0.35;
        obstacles.push(flying
            ? { kind: "flyer", x: W + 20, y: GROUND - 92 - Math.random() * 14, size: 38, wobble: Math.random() * 6 }
            : { kind: "walker", x: W + 20, y: GROUND, size: 34 + Math.random() * 10, wobble: 0 });
        spawnIn = Math.max(0.55, (0.85 + Math.random() * 0.9) * (330 / speed) * 1.25);
    };

    const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

    const update = (dt) => {
        clouds.forEach((c) => {
            c.x -= speed * 0.15 * dt;
            if (c.x < -80) c.x = W + Math.random() * 60;
        });
        if (state !== "play") return;

        speed = Math.min(780, speed + 14 * dt);
        score += speed * dt * 0.05;

        player.vy += GRAVITY * dt;
        player.y = Math.min(GROUND, player.y + player.vy * dt);
        if (player.y >= GROUND) player.vy = 0;

        spawnIn -= dt;
        if (spawnIn <= 0) spawn();

        const me = { x: player.x + 10, y: player.y - player.size + 8, w: player.size - 20, h: player.size - 10 };
        for (const o of obstacles) {
            o.x -= speed * dt * (o.kind === "flyer" ? 1.15 : 1);
            o.wobble += dt * 8;
            const top = o.kind === "flyer" ? o.y + Math.sin(o.wobble) * 4 : o.y;
            const box = { x: o.x + 7, y: top - o.size + 8, w: o.size - 14, h: o.size - 12 };
            if (hit(me, box)) {
                state = "over";
                beep([[392, 0, 0.12], [262, 0.12, 0.3]]);
                if (score > high) {
                    high = Math.floor(score);
                    try { localStorage.setItem("pa-404-high", String(high)); } catch { /* ignore */ }
                    highEl.textContent = pad(high);
                    announce.textContent = L(`ミス！ スコア ${Math.floor(score)}。ハイスコア更新！`, `Miss! Score ${Math.floor(score)}. New high score!`);
                } else {
                    announce.textContent = L(`ミス！ スコア ${Math.floor(score)}`, `Miss! Score ${Math.floor(score)}`);
                }
                break;
            }
        }
        obstacles = obstacles.filter((o) => o.x > -60);
        scoreEl.textContent = pad(score);
    };

    const drawSprite = (img, x, groundY, size, flip) => {
        if (!img.complete || !img.naturalWidth) {
            ctx.fillStyle = "#111713";
            ctx.fillRect(x, groundY - size, size, size);
            return;
        }
        ctx.save();
        if (flip) {
            ctx.translate(x + size, groundY - size);
            ctx.scale(-1, 1);
            ctx.drawImage(img, 0, 0, size, size);
        } else {
            ctx.drawImage(img, x, groundY - size, size, size);
        }
        ctx.restore();
    };

    const text = (value, y, size, color) => {
        ctx.font = `900 ${size}px Inter, "Noto Sans JP", sans-serif`;
        ctx.textAlign = "center";
        ctx.lineWidth = 6;
        ctx.strokeStyle = "#fff";
        ctx.strokeText(value, W / 2, y);
        ctx.fillStyle = color;
        ctx.fillText(value, W / 2, y);
    };

    const draw = () => {
        ctx.clearRect(0, 0, W, H);

        // 空とドット
        ctx.fillStyle = "#f5f8fc";
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#dfe7f1";
        clouds.forEach((c) => {
            ctx.fillRect(c.x, c.y, c.w, 10);
            ctx.fillRect(c.x + 8, c.y - 8, c.w - 16, 8);
        });

        // 地面
        ctx.fillStyle = "#111713";
        ctx.fillRect(0, GROUND, W, 3);
        ctx.fillStyle = "#cfd8e3";
        const offset = (performance.now() / 1000 * (state === "play" ? speed : 60)) % 40;
        for (let x = -offset; x < W; x += 40) ctx.fillRect(x, GROUND + 14, 14, 3);

        // 障害物
        obstacles.forEach((o) => {
            const y = o.kind === "flyer" ? o.y + Math.sin(o.wobble) * 4 : o.y;
            drawSprite(o.kind === "flyer" ? sprites.flyer : sprites.walker, o.x, y, o.size, false);
        });

        // プレイヤー（走っているあいだは少し跳ねる）
        const bob = state === "play" && player.y >= GROUND ? Math.abs(Math.sin(performance.now() / 70)) * 3 : 0;
        drawSprite(sprites.player, player.x, player.y - bob, player.size, false);

        blink += 1;
        if (state === "ready") {
            text("BONUS STAGE", 92, 34, "#d6363d");
            if (Math.floor(blink / 30) % 2 === 0) text(L("▶ スペース / タップでスタート", "▶ SPACE / TAP TO START"), 132, 18, "#111713");
        } else if (state === "over") {
            text("MISS!", 92, 40, "#d6363d");
            text(`SCORE ${Math.floor(score)}`, 126, 20, "#111713");
            if (Math.floor(blink / 30) % 2 === 0) text(L("▶ もう一度（スペース / タップ）", "▶ TRY AGAIN (SPACE / TAP)"), 156, 16, "#5b6560");
        }
    };

    const loop = (time) => {
        const dt = Math.min((time - last) / 1000 || 0, 0.05);
        last = time;
        update(dt);
        draw();
        requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    // 操作：スペース・↑・W、または画面をタップ
    document.addEventListener("keydown", (event) => {
        if (!["Space", "ArrowUp", "KeyW"].includes(event.code)) return;
        if (event.target.closest("a") && event.code === "Space") return;
        event.preventDefault();
        jump();
    });
    canvas.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        canvas.focus({ preventScroll: true });
        jump();
    });

    // 別のタブに移ったら一時停止
    document.addEventListener("visibilitychange", () => {
        last = performance.now();
    });
})();
