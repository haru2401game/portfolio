/* ========================================
   works.js：作品データ（data/works.js）から Other Works の作品カードを作る

   ・main.js より前に読み込む（main.js は、ここで作ったカードに絞り込み・バッジ・ポップアップなどを付ける）
   ・作品の英語（en）は window.I18N_WORKS に集めて、i18n.js が英語表示のときに使う
   ・作品の追加は data/works.js だけを書き換えればよい（README の「作品を追加するとき」）
======================================== */

(() => {
    const list = document.querySelector(".works-list");
    const works = Array.isArray(window.WORKS) ? window.WORKS : [];
    if (!list || !works.length) return;

    const REQUIRED = ["title", "image", "alt", "genre", "tech", "period", "member", "role", "description"];
    const english = (window.I18N_WORKS = window.I18N_WORKS || {});

    // 英語の対応を登録する（日本語 → 英語。英語が書かれていない項目は日本語のまま）
    const addEnglish = (ja, en) => {
        const key = String(ja ?? "").replace(/\s+/g, " ").trim();
        if (key && en) english[key] = String(en);
    };

    // リンクは http(s) か、このサイトの中のページだけにする（javascript: などを防ぐ）
    const safeLink = (url) => {
        const text = String(url || "").trim();
        return /^(https?:\/\/|\.?\/|[\w-]+\/)/i.test(text) && !/^javascript:/i.test(text) ? text : "";
    };

    const el = (tag, className, text) => {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (text !== undefined) element.textContent = String(text);
        return element;
    };

    // 作品ごとのリンク（…/portfolio/#work=hook-shift）に使う名前
    //   data/works.js に id があればそれを使い、なければ英語のタイトル（なければタイトル）から作る
    //   例：HOOK SHIFT → hook-shift、スノーぱくぱく（英語 Snow PakuPaku）→ snow-pakupaku
    //   ※ タイトルを変えるとリンクも変わるので、リンクを貼ったあとで変えるときは id: "元の名前" を書く
    const idOf = (work) => String(work.id || work.en?.title || work.title || "")
        .normalize("NFKC")
        .toLowerCase()
        .replace(/['’]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

    const fragment = document.createDocumentFragment();

    works.forEach((work, index) => {
        const missing = REQUIRED.filter((key) => work[key] === undefined || work[key] === "");
        if (missing.length) {
            console.warn(`data/works.js の ${index + 1} 番目の作品（${work.title || "名前なし"}）に、${missing.join("・")} がありません`);
        }

        const card = el("div", "work-card");
        card.dataset.workId = idOf(work);
        card.dataset.title = work.title || ""; // 分析や作品リンクで使う元の名前（ブラウザの翻訳で書き換わらない）
        if (Number(work.challenge) > 0) card.dataset.challenge = String(Number(work.challenge)); // 3Dゲーム10本チャレンジの何本目か（main.js の進捗バー）
        if (work.preview) card.dataset.preview = work.preview;
        // ブラウザで遊べる場所（https の URL だけ）。カードの印・詳しい画面の「遊ぶ」ボタン・絞り込みで使う（main.js）
        if (/^https:\/\//i.test(String(work.play || "").trim())) card.dataset.play = String(work.play).trim();
        // ソースコードの GitHub（https://github.com/ の URL だけ）。詳しい画面の「GitHub でコードを見る」ボタンで使う（main.js）
        if (/^https:\/\/github\.com\//i.test(String(work.github || "").trim())) card.dataset.github = String(work.github).trim();

        const [width, height] = Array.isArray(work.size) && work.size.length === 2 ? work.size : [1280, 720];
        const image = el("img");
        // 画面に近づいてから読み込む（閉じている作品一覧の画像を、最初に全部読み込まないように）
        if (window.lazyImage) window.lazyImage(image, work.image || "");
        else {
            image.loading = "lazy";
            image.src = work.image || "";
        }
        image.width = width;
        image.height = height;
        image.alt = work.alt || "";

        const content = el("div", "work-content");
        const members = Number(work.member) || 1;
        content.append(
            el("h3", "", work.title || ""),
            el("p", "work-genre", work.genre || ""),
            el("p", "work-tech", work.tech || ""),
            el("p", "work-period", work.period || ""),
            el("p", "work-member", `${members}人`),
            el("p", "work-role", work.role || ""),
            el("p", "work-description", work.description || ""),
            // 技術のポイント：カードには出さず（CSS で隠す）、作品の詳しい画面で「TECH POINT」として出す（main.js）
            el("p", "work-point", work.point || ""),
        );

        // 詳細ページ（note など）がまだない作品は「詳細を見る」を出さない
        const href = safeLink(work.link);
        if (href) {
            const link = el("a", "work-link", "詳細を見る");
            link.href = href;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            content.append(link);
        }

        card.append(image, content);
        fragment.append(card);

        const en = work.en || {};
        addEnglish(work.title, en.title);
        addEnglish(work.alt, en.alt);
        addEnglish(work.genre, en.genre);
        addEnglish(work.role, en.role);
        addEnglish(work.description, en.description);
        addEnglish(work.point, en.point);
        addEnglish(work.code?.title, en.codeTitle);
        addEnglish(work.code?.text, en.codeText);
        addEnglish(`${members}人`, members === 1 ? "Solo" : `${members} people`);
    });

    list.append(fragment);
})();
