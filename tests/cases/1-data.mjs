/* ========================================
   1. データとファイルのチェック（ブラウザを使わない・すぐ終わる）
   作品を追加したあとは、まずここが通るか見るとよい
======================================== */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

export const title = "1. 作品データとファイル";

// data/xxx.js を読み込んで、window に入った中身を取り出す
const loadData = (siteDir, file) => {
    const window = {};
    const code = fs.readFileSync(path.join(siteDir, file), "utf8");
    vm.runInNewContext(code, { window, console: { warn() {}, log() {} } }, { filename: file });
    return window;
};

const REQUIRED = ["title", "image", "alt", "genre", "tech", "period", "member", "role", "description"]; // link（詳細ページ）はまだない作品もあるので必須にしない

const nameOf = (work, index) => `${index + 1}番目「${work?.title || "名前なし"}」`;
const isOutsideLink = (url) => /^https?:\/\//i.test(url);
// ファイルがあるか（大文字・小文字も区別する。Windows では区別されないが、公開先の GitHub Pages では区別されるため）
const exists = (siteDir, relative) => {
    const parts = decodeURI(relative.split(/[?#]/)[0]).split("/").filter(Boolean);
    let current = siteDir;
    for (const part of parts) {
        if (part === ".") continue;
        if (!fs.existsSync(current) || !fs.statSync(current).isDirectory() || !fs.readdirSync(current).includes(part)) return false;
        current = path.join(current, part);
    }
    return fs.existsSync(current);
};

export const tests = [
    {
        name: "data/works.js が正しく読み込める",
        async run({ siteDir, expect }) {
            let data;
            try {
                data = loadData(siteDir, "data/works.js");
            } catch (error) {
                expect(false, `data/works.js の書き方に間違いがあります（カンマや括弧の抜けが多いです）\n      ${error.message}`);
            }
            expect(Array.isArray(data.WORKS), "window.WORKS = [ ... ] の形になっていません");
            expect(data.WORKS.length > 0, "作品が1つもありません");
        },
    },
    {
        name: "すべての作品に必要な項目がそろっている",
        async run({ siteDir, expect, listUp }) {
            const works = loadData(siteDir, "data/works.js").WORKS;
            const problems = [];
            works.forEach((work, index) => {
                const missing = REQUIRED.filter((key) => work[key] === undefined || work[key] === null || String(work[key]).trim() === "");
                if (missing.length) problems.push(`${nameOf(work, index)}: ${missing.join("・")} がありません`);
                if (work.member !== undefined && !(Number.isInteger(work.member) && work.member >= 1)) {
                    problems.push(`${nameOf(work, index)}: member は 1 以上の数字にしてください（"" で囲まない）`);
                }
                if (work.size !== undefined && !(Array.isArray(work.size) && work.size.length === 2 && work.size.every((n) => Number(n) > 0))) {
                    problems.push(`${nameOf(work, index)}: size は [横, 縦] の形にしてください`);
                }
            });
            expect(!problems.length, `足りない・おかしい項目があります\n${listUp(problems)}`);
        },
    },
    {
        name: "作品の画像・プレイ動画のファイルがある",
        async run({ siteDir, expect, listUp }) {
            const works = loadData(siteDir, "data/works.js").WORKS;
            const missing = [];
            works.forEach((work, index) => {
                if (work.image && !exists(siteDir, work.image)) missing.push(`${nameOf(work, index)} の画像: ${work.image}`);
                if (work.preview && !exists(siteDir, work.preview)) missing.push(`${nameOf(work, index)} の動画: ${work.preview}`);
            });
            expect(!missing.length, `ファイルが見つかりません（名前や場所、大文字小文字を確認）\n${listUp(missing)}`);
        },
    },
    {
        name: "作品のリンクが正しい形になっている",
        async run({ siteDir, expect, listUp }) {
            const works = loadData(siteDir, "data/works.js").WORKS;
            const problems = [];
            works.forEach((work, index) => {
                const link = String(work.link || "").trim();
                if (!link) return;
                if (isOutsideLink(link)) {
                    if (/\s/.test(link)) problems.push(`${nameOf(work, index)}: URL に空白が入っています`);
                } else if (/^[a-z]+:/i.test(link)) {
                    problems.push(`${nameOf(work, index)}: http(s):// で始まる URL にしてください（${link.slice(0, 40)}）`);
                } else if (!exists(siteDir, link)) {
                    problems.push(`${nameOf(work, index)}: サイト内のファイルが見つかりません（${link}）`);
                }
            });
            // 遊べる場所（play）は https で始まる URL だけ（それ以外は「遊ぶ」ボタンが出ない）
            works.forEach((work, index) => {
                if (work.play !== undefined && !/^https:\/\/\S+$/i.test(String(work.play).trim())) problems.push(`${nameOf(work, index)}: play は https:// で始まる URL にしてください`);
            });
            expect(!problems.length, `リンクに問題があります\n${listUp(problems)}`);
        },
    },
    {
        name: "同じタイトルの作品が重なっていない",
        async run({ siteDir, expect, listUp }) {
            const works = loadData(siteDir, "data/works.js").WORKS;
            const seen = new Map();
            works.forEach((work, index) => seen.set(work.title, [...(seen.get(work.title) || []), index + 1]));
            const doubled = [...seen].filter(([, places]) => places.length > 1).map(([name, places]) => `「${name}」が ${places.join("番目と")}番目`);
            expect(!doubled.length, `同じタイトルが2回以上あります（コピーしたまま直し忘れ？）\n${listUp(doubled)}`);
        },
    },
    {
        name: "すべての作品に英語（en）がある",
        async run({ siteDir, expect, listUp }) {
            const works = loadData(siteDir, "data/works.js").WORKS;
            const problems = [];
            // タイトルは英語でも同じことが多いので、en.title は無くてもよい
            works.forEach((work, index) => {
                if (!work.en) problems.push(`${nameOf(work, index)}: en がありません`);
                else {
                    const missing = ["alt", "genre", "role", "description", ...(work.point ? ["point"] : [])].filter((key) => !String(work.en[key] || "").trim());
                    if (missing.length) problems.push(`${nameOf(work, index)}: en の ${missing.join("・")} がありません`);
                }
            });
            expect(!problems.length, `英語表示のとき日本語のまま出てしまいます\n${listUp(problems)}`);
        },
    },
    {
        name: "ページが読み込むサイト内のファイルが全部ある",
        async run({ siteDir, expect, listUp }) {
            const missing = [];
            for (const page of ["index.html", "404.html"]) {
                const html = fs.readFileSync(path.join(siteDir, page), "utf8").replace(/<!--[\s\S]*?-->/g, "");
                const found = [...html.matchAll(/\s(?:src|href|poster|data-preview|data-src)="([^"]+)"/g)].map((match) => match[1]);
                for (const url of new Set(found)) {
                    if (/^(https?:|mailto:|tel:|#|data:|javascript:)/i.test(url) || url.includes("${")) continue;
                    // 公開先は https://haru2401game.github.io/portfolio/ なので、/portfolio/ はサイトのフォルダと同じ
                    const local = url.replace(/^\/portfolio\//, "/").replace(/^\.?\//, "");
                    if (!local) continue;
                    if (!exists(siteDir, local.endsWith("/") ? local + "index.html" : local)) missing.push(`${page}: ${url}`);
                }
            }
            expect(!missing.length, `見つからないファイルがあります（リンク切れ）\n${listUp(missing)}`);
        },
    },
    {
        name: "英語の辞書（data/i18n-en.js）が読み込める",
        async run({ siteDir, expect }) {
            let data;
            try {
                data = loadData(siteDir, "data/i18n-en.js");
            } catch (error) {
                expect(false, `data/i18n-en.js の書き方に間違いがあります\n      ${error.message}`);
            }
            const dictionary = Object.values(data).find((value) => value && typeof value === "object" && value.texts);
            expect(dictionary && Object.keys(dictionary.texts).length > 100, "英語の辞書の中身が見つかりません");
        },
    },
    {
        name: "CSS・JS のバージョン番号が最新になっている",
        async run({ siteDir, expect }) {
            // 番号が古いと、push してもしばらく古いファイルが表示される（scripts/version-assets.js）
            try {
                execFileSync(process.execPath, [path.join(siteDir, "scripts", "version-assets.js"), "--check"], { encoding: "utf8" });
            } catch (error) {
                expect(false, `${String(error.stdout || error.message).trim().replace(/\n/g, "\n      ")}`);
            }
        },
    },
    {
        name: "作品ごとのページ（works/）が最新になっている",
        async run({ siteDir, expect }) {
            // 古いと、作品を足したのにリンクのカードが出ない・消した作品のページが残る（scripts/work-pages.js）
            try {
                execFileSync(process.execPath, [path.join(siteDir, "scripts", "work-pages.js"), "--check"], { encoding: "utf8" });
            } catch (error) {
                expect(false, `${String(error.stdout || error.message).trim().replace(/\n/g, "\n      ")}`);
            }
        },
    },
    {
        name: "検索エンジン向けの情報（構造化データ）が正しい",
        async run({ siteDir, expect, listUp }) {
            // index.html の <script type="application/ld+json">。書き方を間違えると、Google が読み飛ばしてしまう
            const html = fs.readFileSync(path.join(siteDir, "index.html"), "utf8");
            const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
            expect(blocks.length === 1, `構造化データが ${blocks.length} 個あります（1つにまとめてください）`);
            let data;
            try {
                data = JSON.parse(blocks[0][1]);
            } catch (error) {
                expect(false, `構造化データの書き方に間違いがあります（カンマや括弧、"" の抜けが多いです）\n      ${error.message}`);
            }
            const items = data["@graph"] || [];
            const byType = (type) => items.find((item) => item["@type"] === type);
            const problems = [];
            ["ProfilePage", "WebSite", "Person"].forEach((type) => {
                if (!byType(type)) problems.push(`${type} がありません`);
            });
            const ids = new Set(items.map((item) => item["@id"]));
            JSON.stringify(data).replace(/\{"@id":"([^"]+)"\}/g, (whole, id) => {
                if (!ids.has(id)) problems.push(`参照先 ${id} がありません`);
                return whole;
            });
            // 画像は、公開先の URL をサイトのフォルダに読み替えて、ファイルがあるか確かめる
            const SITE = "https://haru2401game.github.io/portfolio/";
            [byType("Person")?.image, byType("ProfilePage")?.primaryImageOfPage].filter(Boolean).forEach((url) => {
                if (!url.startsWith(SITE) || !exists(siteDir, url.slice(SITE.length))) problems.push(`画像が見つかりません（${url}）`);
            });
            const modified = byType("ProfilePage")?.dateModified;
            if (modified && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)$/.test(modified)) {
                problems.push(`dateModified は "2026-11-05T14:00:00+09:00" の形にしてください（いまは ${modified}）`);
            }
            // SNS（sameAs）は、ページの中にも同じリンクがあるか（片方だけ直し忘れを防ぐ）
            (byType("Person")?.sameAs || []).forEach((url) => {
                if (!html.includes(`href="${url}"`)) problems.push(`sameAs の ${url} が、ページの中のリンクにありません`);
            });
            expect(!problems.length, `構造化データに問題があります\n${listUp(problems)}`);
        },
    },
    {
        name: "経歴データ（data/timeline.js）が正しい",
        async run({ siteDir, expect, listUp }) {
            let data;
            try {
                data = loadData(siteDir, "data/timeline.js");
            } catch (error) {
                expect(false, `data/timeline.js の書き方に間違いがあります（カンマや括弧の抜けが多いです）\n      ${error.message}`);
            }
            const items = data.TIMELINE;
            expect(Array.isArray(items) && items.length > 0, "window.TIMELINE = [ ... ] の形になっていません");
            const problems = [];
            items.forEach((item, index) => {
                const name = `${index + 1}番目「${item?.title || "名前なし"}」`;
                const missing = ["date", "title", "text"].filter((key) => !item[key] || (Array.isArray(item[key]) && !item[key].length));
                if (missing.length) problems.push(`${name}: ${missing.join("・")} がありません`);
                if (item.date && !/^\d{4}\.\d{2}$/.test(item.date)) problems.push(`${name}: date は "2026.11" の形にしてください`);
                if (item.quest && !["award", "now"].includes(item.quest)) problems.push(`${name}: quest は "award" か "now" にしてください`);
                if (item.photo && !exists(siteDir, item.photo.image || "")) problems.push(`${name}: 写真が見つかりません（${item.photo.image}）`);
                if (item.challenge && item.quest !== "now") problems.push(`${name}: challenge は quest: "now" の経歴にだけ書けます`);
            });
            const now = items.filter((item) => item.quest === "now").length;
            if (now > 1) problems.push(`quest: "now"（いま挑戦中）が ${now} 個あります（1つだけにしてください）`);
            expect(!problems.length, `経歴データに問題があります\n${listUp(problems)}`);
        },
    },
];
