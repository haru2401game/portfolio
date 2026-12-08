/* ========================================
   Access Analytics（自作・Cloudflare Workers）

   - Cookie は使わず、IPアドレスなど個人を特定できる情報も送らない
   - 訪問の区別には、タブを閉じると消えるランダムID（sessionStorage）だけを使う
   - 自分の閲覧を除外するには、URLの末尾に ?notrack を付けて一度開く
     （元に戻すときは ?track を付けて開く）
======================================== */

(() => {
    // デプロイ後に表示される Worker のURL + /collect を入れる（空のあいだは何も送らない）
    const ENDPOINT = "https://portfolio-analytics.haru2401game.workers.dev/collect";

    if (!ENDPOINT) return;

    // <meta name="pa-analytics" content="off"> のページでは送らない（今は使っていない。必要になったときの止め方）
    if (document.querySelector('meta[name="pa-analytics"][content="off"]')) return;

    try {
        const params = new URLSearchParams(location.search);
        if (params.has("notrack")) localStorage.setItem("pa-notrack", "1");
        if (params.has("track")) localStorage.removeItem("pa-notrack");
        if (localStorage.getItem("pa-notrack") === "1") return;
    } catch {
        /* storage unavailable: keep tracking anonymously */
    }

    if (location.protocol === "file:" || /^(localhost|127\.|192\.168\.)/.test(location.hostname)) return;
    if (navigator.webdriver) return;

    /* ---------- 訪問ID（タブを閉じると消える） ---------- */

    const makeId = () => {
        const bytes = new Uint8Array(12);
        crypto.getRandomValues(bytes);
        return Array.from(bytes, (b) => (b % 36).toString(36)).join("");
    };

    let session = "";
    try {
        session = sessionStorage.getItem("pa-session") || "";
        if (!/^[a-z0-9]{8,32}$/.test(session)) {
            session = makeId();
            sessionStorage.setItem("pa-session", session);
        }
    } catch {
        session = makeId();
    }

    const seen = new Set();
    const remember = (key) => {
        if (seen.has(key)) return false;
        seen.add(key);
        try {
            const stored = JSON.parse(sessionStorage.getItem("pa-seen") || "[]");
            if (stored.includes(key)) return false;
            stored.push(key);
            sessionStorage.setItem("pa-seen", JSON.stringify(stored));
        } catch {
            /* fall back to in-memory only */
        }
        return true;
    };

    // どちらのデザインで見られたか（新デザイン new／クラシック classic）。新旧を比べるため
    // トップは <html data-design>、作品ページ・404 は <html data-look>（js/look.js）
    const root = document.documentElement;
    const design = ["new", "classic"].includes(root.dataset.design) ? root.dataset.design : ["new", "classic"].includes(root.dataset.look) ? root.dataset.look : "";

    /* ---------- 送信（まとめて送る） ---------- */

    const queue = [];
    let timer = 0;

    const flush = () => {
        clearTimeout(timer);
        timer = 0;
        if (!queue.length) return;
        const body = JSON.stringify({ s: session, w: window.innerWidth, d: design, events: queue.splice(0, 20) });
        const blob = new Blob([body], { type: "text/plain" });
        if (!(navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, blob))) {
            fetch(ENDPOINT, { method: "POST", body, keepalive: true, mode: "no-cors" }).catch(() => {});
        }
        if (queue.length) flush();
    };

    const track = (t, n = "", extra = {}) => {
        // 英語表示中でも、作品名などは日本語のまま記録する（i18n.js）
        const name = window.I18n ? window.I18n.toJa(String(n).trim()) : String(n);
        queue.push({ t, n: String(name).trim().slice(0, 80), ...extra });
        if (!timer) timer = setTimeout(flush, 1500);
    };

    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") flush();
    });

    /* ---------- ページを開いた ---------- */

    let referrer = "";
    try {
        if (document.referrer && new URL(document.referrer).hostname !== location.hostname) {
            referrer = document.referrer;
        }
        // 前に選んだデザインへ自動で移動してきたときは、移動する前のページが受け取った「来た元」を使う（js/design-switch.js）
        const handed = sessionStorage.getItem("pa-referrer");
        if (handed) {
            sessionStorage.removeItem("pa-referrer");
            if (!referrer && /^https?:\/\//.test(handed)) referrer = handed;
        }
        // URL に ?from=○○ が付いていたら、それを「来た元」として使う（例：名刺・展示の QR コードは ?from=qr）
        // 英数字・点・ハイフンだけを受け取り、使ったら URL から消す
        const params = new URLSearchParams(location.search);
        const from = params.get("from") || "";
        if (from) {
            if (!referrer && /^[a-z0-9.-]{1,100}$/i.test(from)) referrer = `https://${from}/`;
            params.delete("from");
            const rest = params.toString();
            history.replaceState(history.state, "", `${location.pathname}${rest ? `?${rest}` : ""}${location.hash}`);
        }
    } catch {
        referrer = referrer || "";
    }
    track("pageview", location.pathname, { r: referrer });

    /* ---------- 読まれたセクション（画面の4割以上を占めたら1回・自動で検出） ---------- */

    // ページ内のセクションを自動で見つける（トップ ＋ id の付いた <section>）。
    // セクションを追加・並べ替え・削除しても、ここや分析ツールを直す必要はない
    const headingOf = (element) => {
        const heading = element.querySelector(".section-title h2, h2, h1");
        return heading ? heading.textContent.replace(/\s+/g, " ").trim().slice(0, 40) : "";
    };

    const sections = Array.from(document.querySelectorAll(".hero, section[id]"))
        .filter((element) => !element.parentElement?.closest(".hero, section[id]"))
        .map((element, index) => {
            const isHero = element.matches(".hero");
            const name = (isHero ? "hero" : element.id).toLowerCase().replace(/[^a-z0-9_-]/g, "-").slice(0, 40);
            return [element, name, isHero ? "トップ" : headingOf(element) || name, index];
        });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                // 画面の4割以上を占める、または短いセクションなら6割以上が見えたら「読まれた」
                const visible = entry.intersectionRect.height;
                const enough = Math.min(window.innerHeight * 0.4, entry.boundingClientRect.height * 0.6);
                if (visible < enough) return;
                const { paSection: name, paLabel: label, paOrder: order } = entry.target.dataset;
                observer.unobserve(entry.target);
                if (remember(`section:${name}`)) track("section_view", name, { l: label, o: Number(order) });
            });
        }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) });

        sections.forEach(([element, name, label, order]) => {
            element.dataset.paSection = name;
            element.dataset.paLabel = label;
            element.dataset.paOrder = String(order);
            observer.observe(element);
        });
    }

    /* ---------- クリック ---------- */

    const textOf = (node) => (node ? node.textContent.replace(/\s+/g, " ").trim() : "");
    const PURPOSES = { recruit: "採用", game: "ゲーム制作", web: "Web制作" };

    // ブラウザの翻訳機能（Chrome の「このページを翻訳」など）を使うと、画面の文字が書き換わる
    // （例：Falien → 法利恩）。記録する名前は、ページを読み込んだときの元の文字にしておく
    const ORIGINAL_NAMES = [
        [".work-card", "h3"],
        [".play-card", "h3"],
        [".main-tab", "b"],
        [".tech-highlight", "h5"],
        // 新デザイン（next/）
        [".stage-tab", ".stage-tab-text b"],
        [".hl", ".hl-title"],
    ];
    ORIGINAL_NAMES.forEach(([selector, heading]) => {
        document.querySelectorAll(selector).forEach((element) => {
            if (!element.dataset.paName) element.dataset.paName = element.dataset.title || textOf(element.querySelector(heading));
        });
    });
    const nameOf = (element, heading) => element?.dataset.paName || element?.dataset.title || textOf(element?.querySelector(heading));

    document.addEventListener("click", (event) => {
        const target = event.target.closest("a, button");
        if (!target) return;

        // 作品カードの「詳細を見る」（note へ直接）も作品クリックとして数える
        const workCard = target.closest(".work-card");
        if (workCard && target.matches("a")) {
            // 作品はリンク名（id。例：3d-challenge-06）で数え、表示名（l）も送る。タイトルを変えても数字が続くように
            const id = workCard.dataset.workId || "";
            track("work_click", id || nameOf(workCard, "h3"), id ? { l: workCard.dataset.title || nameOf(workCard, "h3") } : {});
            return;
        }

        // 作品から「遊ぶ」ボタンを押した（作品の詳しい画面・Main Works）。どの作品が遊ばれたかを数える
        if (target.matches(".work-viewer-play, .featured-play, .play-main-card")) {
            track("play_click", `${target.dataset.title || "作品"}（作品から）`);
            return;
        }

        const playCard = target.closest(".play-card");
        if (playCard) {
            track("play_click", nameOf(playCard, "h3") || playCard.hostname);
            return;
        }

        if (target.matches(".movie-play")) {
            track("video_play", target.closest("[data-title]")?.dataset.title || "");
            return;
        }

        if (target.matches(".tech-photo, .timeline-photo, .photo, .tl-photo")) {
            const caption = target.dataset.caption || target.querySelector("img")?.alt || "";
            track("photo_open", caption.split("：")[0]);
            return;
        }

        const controls = target.getAttribute("aria-controls");
        if ((controls === "works-drawer" || controls === "quest-drawer") && target.getAttribute("aria-expanded") === "false") {
            track("ui_open", controls === "works-drawer" ? "Other Works" : "Timeline");
            return;
        }

        if (target.getAttribute("role") === "tab" && target.getAttribute("aria-selected") === "false") {
            track("ui_open", `Main Works: ${nameOf(target, "b") || textOf(target)}`);
            return;
        }

        // 新デザイン：技術の見どころの「くわしく読む」
        const newHighlight = target.closest(".hl");
        if (newHighlight && target.matches(".more-toggle") && target.getAttribute("aria-expanded") === "false") {
            const title = nameOf(newHighlight, ".hl-title").replace(/^(TECH HIGHLIGHT|POINT) \d+\s*/i, "");
            if (title) track("ui_open", `技術の見どころ: ${title}`);
            return;
        }

        // スマホの折りたたみ（続きを読む など）も同じ見た目のボタンを使うので、技術の見どころの中のボタンだけを数える
        const highlight = target.closest(".tech-highlight");
        if (highlight && target.matches(".tech-steps-toggle") && target.getAttribute("aria-expanded") === "false") {
            const title = nameOf(highlight, "h5");
            if (title) track("ui_open", `技術の見どころ: ${title}`);
            return;
        }

        if (target.matches(".mail-copy, [data-copy-mail]")) {
            track("contact_click", "メールアドレスをコピー");
            return;
        }

        // 目的別の窓口から送ったメールは、目的ごとに数える（表示言語に関係なく日本語の名前）
        if (target.matches("a[href^='mailto:']")) {
            const purpose = PURPOSES[target.dataset.mail];
            track("contact_click", purpose ? `メール（${purpose}）` : "メール");
            return;
        }

        // 目的別の入口（SELECT MODE）：どんな人が見に来ているか
        if (target.matches(".mode-card")) {
            const purpose = PURPOSES[target.dataset.mode];
            if (purpose && remember(`mode:${purpose}`)) track("ui_open", `目的: ${purpose}`);
            return;
        }

        if (target.matches("a[href]") && target.hostname && target.hostname !== location.hostname) {
            track("outbound_click", target.hostname.replace(/^www\./, ""));
        }
    }, true);

    // 隠し要素（隠しコマンド・キャラ図鑑コンプリート・つづきから）
    document.addEventListener("play:event", (event) => {
        const name = event.detail?.name || "";
        if (name && remember(`play:${name}`)) track("ui_open", name);
    });

    // 作品の詳細ポップアップを開いた（前後の作品へ移ったときも1作品ずつ数える）
    // リンク名（id）があれば id で数え、表示名（タイトル）も送る（タイトルを変えても同じ作品として数え続けるため）
    document.addEventListener("work-viewer:open", (event) => {
        const title = event.detail?.title || "";
        const id = /^[a-z0-9-]{1,60}$/.test(event.detail?.id || "") ? event.detail.id : "";
        if (!title && !id) return;
        if (remember(`work:${id || title}`)) track("work_click", id || title, id ? { l: title } : {});
    });
})();
