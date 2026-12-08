/* ========================================
   version-assets.js：CSS・JS の読み込みに「バージョン番号」を付ける

   ブラウザは一度読んだファイルをしばらく覚えておく（キャッシュ）ので、
   push してもしばらく古いファイルのまま表示されることがある。
   ファイルの中身から作った番号（?v=xxxxxxxx）を付けておくと、
   中身が変わったときだけ番号が変わり、すぐ新しいファイルが読まれる。

   使い方（portfolio フォルダで）
     npm run assets          … 番号を最新にする（CSS・JS を直したら push の前に1回）
                               作品ごとのページ（scripts/work-pages.js）も一緒に作り直す
     node scripts/version-assets.js --check … 番号が古くないか確かめるだけ（自動テストが使う）

   ・ページに書いてある作品数・受賞数・note の記事数（JavaScript が動く前の表示と、SNS のカードの説明文）も、データにそろえる
   ・ページや作品・経歴のデータを変えたときは、検索エンジン向けの更新日（dateModified）も今の日時にする
   ※ data/blog.js は毎日自動で更新されるので、バージョン番号と自動テストの対象外（記事数は書きかえるだけ）
======================================== */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const check = process.argv.includes("--check");

// 改行コード（Windows の CRLF と GitHub の LF）の違いで番号が変わらないようにする
const hashOf = (file) => {
    const text = fs.readFileSync(path.join(ROOT, file)).toString("utf8").replace(/\r\n/g, "\n");
    return crypto.createHash("sha256").update(text).digest("hex").slice(0, 8);
};

const outdated = [];

const update = (file, pattern, makeReplacement) => {
    const full = path.join(ROOT, file);
    const before = fs.readFileSync(full, "utf8");
    const after = before.replace(pattern, makeReplacement);
    if (after !== before) {
        outdated.push(file);
        if (!check) fs.writeFileSync(full, after);
    }
};

// 1. i18n.js があとから読み込む英語の辞書
update("js/i18n.js", /"data\/i18n-en\.js(\?v=[0-9a-f]*)?";/, () => `"data/i18n-en.js?v=${hashOf("data/i18n-en.js")}";`);

// 2. index.html が読み込む CSS・JS（1 で i18n.js が変わっていても、ここで新しい番号になる）
const TARGET = /(src|href)="((?:js\/[\w-]+\.js)|(?:css\/[\w-]+\.css)|(?:data\/(?:works|timeline|notice)\.js))(\?v=[0-9a-f]*)?"/g;
for (const page of ["index.html", "404.html", "classic.html"]) {
    if (!fs.existsSync(path.join(ROOT, page))) continue;
    update(page, TARGET, (whole, attr, file) => (fs.existsSync(path.join(ROOT, file)) ? `${attr}="${file}?v=${hashOf(file)}"` : whole));
}

// 2-2. 404.html はどの深さの住所でも出るので、/portfolio/ から始まる住所で読み込んでいる
const ABS_TARGET = /(src|href)="\/portfolio\/((?:js\/[\w-]+\.js)|(?:css\/[\w-]+\.css))(\?v=[0-9a-f]*)?"/g;
if (fs.existsSync(path.join(ROOT, "404.html"))) {
    update("404.html", ABS_TARGET, (whole, attr, file) => (fs.existsSync(path.join(ROOT, file)) ? `${attr}="/portfolio/${file}?v=${hashOf(file)}"` : whole));
}

// 3. NEW モード（next/index.html）。住所は next/ から見た場所（../js/… は今のサイトと共通のファイル）
const NEXT_TARGET = /(src|href)="((?:\.\.\/)?(?:js\/[\w-]+\.js|css\/[\w-]+\.css|data\/(?:works|timeline|notice)\.js))(\?v=[0-9a-f]*)?"/g;
if (fs.existsSync(path.join(ROOT, "next/index.html"))) {
    update("next/index.html", NEXT_TARGET, (whole, attr, file) => {
        const real = path.join("next", file);
        return fs.existsSync(path.join(ROOT, real)) ? `${attr}="${file}?v=${hashOf(real)}"` : whole;
    });
}

// 4. ページに書いてある数字（JavaScript が動く前の表示・SNS のカードの説明文）を、データにそろえる
//    ・作品数：data/works.js の作品＋代表作2本（作品を足したら、ここも自動でそろう。自動テストも確かめる）
//    ・受賞数：data/timeline.js の quest: "award" の数（自動テストも確かめる）
//    ・note の記事数：data/blog.js（毎日自動で更新されるので、ここでは書きかえるだけで、自動テストでは確かめない）
//    ※ ページを開いたあとは、どちらも JavaScript が同じデータから数字を入れ直す
const vm = require("vm");
const loadWindow = (file) => {
    const window = {};
    try {
        vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), "utf8"), { window });
    } catch {
        /* 読めないときは、数字をそろえない */
    }
    return window;
};
const works = loadWindow("data/works.js").WORKS;
const blog = loadWindow("data/blog.js").BLOG_DATA;
const workTotal = Array.isArray(works) ? works.length + 2 : 0;
// 受賞数：経歴（data/timeline.js）で quest: "award" の出来事の数（ページを開いたあとに JavaScript が数えるのと同じ）
const timeline = loadWindow("data/timeline.js").TIMELINE;
const awardTotal = Array.isArray(timeline) ? timeline.filter((item) => item.quest === "award").length : 0;
const blogCount = Number(blog?.articleCount) || 0;
for (const page of ["index.html", "next/index.html"]) {
    if (!fs.existsSync(path.join(ROOT, page))) continue;
    if (workTotal) {
        update(page, /(data-summary-stat="gameCount">|data-count="works">)\d+(<)/g, (whole, head, tail) => `${head}${workTotal}${tail}`);
        update(page, /(など|のポートフォリオ。|・)\d+(作品)/g, (whole, head, tail) => `${head}${workTotal}${tail}`);
    }
    if (awardTotal) {
        update(page, /(data-summary-stat="awardCount">|data-count="awards">)\d+(<)/g, (whole, head, tail) => `${head}${awardTotal}${tail}`);
    }
    if (blogCount && !check) {
        const full = path.join(ROOT, page);
        const before = fs.readFileSync(full, "utf8");
        const after = before.replace(/(data-summary-stat="blogCount">|data-count="blog">)\d+(<)/g, (whole, head, tail) => `${head}${blogCount}${tail}`);
        if (after !== before) {
            fs.writeFileSync(full, after);
            outdated.push(`${page}（note の記事数）`);
        }
    }
}

// 5. 中身を変えたときは、検索エンジン向けの更新日（構造化データの dateModified）を今の日時にする
//    ・index.html・next/index.html・data/works.js・data/timeline.js・data/profile.json を、最後のコミット（git の HEAD）と比べる
//    ・バージョン番号・読み込むファイル（script・stylesheet）の行・note の記事数・dateModified 自体の違いは、中身の変更として数えない
//    ・sitemap.xml のトップの lastmod は、scripts/work-pages.js がこの日付から作る
//    ※ 自動テスト（--check）では書きかえない。git が使えないときも何もしない
if (!check) {
    const { execFileSync } = require("child_process");
    const CONTENT = ["index.html", "next/index.html", "data/works.js", "data/timeline.js", "data/profile.json"];
    const normalize = (text) => text
        .replace(/\r\n/g, "\n")
        .replace(/\?v=[0-9a-f]+/g, "")
        .replace(/^[ \t]*<(?:script src|link rel="stylesheet")[^\n]*\n/gm, "")
        .replace(/"dateModified": "[^"]*"/g, "")
        .replace(/(data-summary-stat="blogCount">|data-count="blog">)\d+/g, "$1");
    const changed = CONTENT.filter((file) => {
        if (!fs.existsSync(path.join(ROOT, file))) return false;
        try {
            const committed = execFileSync("git", ["show", `HEAD:${file}`], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
            return normalize(committed) !== normalize(fs.readFileSync(path.join(ROOT, file), "utf8"));
        } catch {
            return false;
        }
    });
    if (changed.length) {
        // 日本時間の "2026-12-08T14:00:00+09:00" の形（日付だけだと Google に注意される）
        const now = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 19);
        const stamp = `${now}+09:00`;
        for (const page of ["index.html", "next/index.html"]) {
            if (!fs.existsSync(path.join(ROOT, page))) continue;
            const full = path.join(ROOT, page);
            const before = fs.readFileSync(full, "utf8");
            const after = before.replace(/"dateModified": "[^"]*"/, `"dateModified": "${stamp}"`);
            if (after !== before) {
                fs.writeFileSync(full, after);
                outdated.push(`${page}（更新日 ${stamp.slice(0, 10)}）`);
            }
        }
    }
}

if (check) {
    if (outdated.length) {
        console.log(`バージョン番号が古いファイルがあります: ${outdated.join(", ")}`);
        console.log("portfolio フォルダで  npm run assets  を実行してください");
        process.exit(1);
    }
    console.log("バージョン番号は最新です");
} else {
    console.log(outdated.length ? `バージョン番号を更新しました: ${outdated.join(", ")}` : "バージョン番号は最新です（変更なし）");
}
