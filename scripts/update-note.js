const Parser = require("rss-parser");
const fs = require("fs");
const axios = require("axios");
const cheerio = require("cheerio");

const parser = new Parser({ timeout: 20000 });

// note への通信は 20 秒で諦める（止まったまま GitHub Actions を何時間も待たせないため）
const http = axios.create({
    timeout: 20000,
    headers: { "User-Agent": "Mozilla/5.0 (compatible; portfolio-update-note; +https://haru2401game.github.io/portfolio/)" }
});

const CREATOR_API_URL = "https://note.com/api/v2/creators/ha_03ru_01";
const BLOG_JSON = "data/blog.json";

const RSS_URL = "https://note.com/ha_03ru_01/rss";
const PROFILE_URL = "https://note.com/ha_03ru_01";


// ======================================
// サムネイル取得
// ======================================

async function getThumbnail(url)
{
    try
    {
        const response = await http.get(url);

        const $ = cheerio.load(response.data);

        return $('meta[property="og:image"]').attr("content") || "";
    }
    catch
    {
        return "";
    }
}


// ======================================
// 記事数取得
// ・1. note の公開 API（noteCount）  2. プロフィールページの中の数字  の順に試す
// ・どちらも取れないときは 0 を返す（main で「前回の数＋新しい記事の数」にする）
// ・記事タイトルの「#番号」は日記の通し番号で、記事の総数ではないので使わない
// ======================================

async function getArticleCount()
{
    try
    {
        const response = await http.get(CREATOR_API_URL);
        const count = Number(response.data?.data?.noteCount);

        if (Number.isInteger(count) && count > 0)
        {
            return count;
        }
    }
    catch(error)
    {
        console.log("記事数（API）を取得できませんでした:", error.message);
    }

    try
    {
        const response = await http.get(PROFILE_URL);
        const html = String(response.data);
        const countMatch = html.match(/"(?:noteCount|articleCount)"\s*:\s*([0-9]+)/);

        if (countMatch && Number(countMatch[1]) > 0)
        {
            return Number(countMatch[1]);
        }
    }
    catch(error)
    {
        console.log("記事数（プロフィール）を取得できませんでした:", error.message);
    }

    return 0;
}


// ======================================
// 前回の blog.json を読む（無い・壊れているときは空）
// ======================================

function readPrevious()
{
    try
    {
        const data = JSON.parse(fs.readFileSync(BLOG_JSON, "utf8"));

        return {
            articleCount: Number(data.articleCount) || 0,
            articles: Array.isArray(data.articles) ? data.articles : []
        };
    }
    catch
    {
        return { articleCount: 0, articles: [] };
    }
}


// ======================================
// 日付整形
// ======================================

function formatDate(dateString)
{
    const date = new Date(dateString);

    if (Number.isNaN(date.getTime()))
    {
        return "";
    }

    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Tokyo",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(date);

    const dateParts = Object.fromEntries(
        parts.map((part) => [part.type, part.value])
    );

    return `${dateParts.year}.${dateParts.month}.${dateParts.day}`;
}


// ======================================
// HTML削除
// ======================================

function stripHtml(html)
{
    if(!html) return "";

    return html
        .replace(/<[^>]*>/g,"")
        .replace(/\s+/g," ")
        .trim();
}


// ======================================
// メイン
// ======================================

async function main()
{
    const feed = await parser.parseURL(RSS_URL);
    const feedItems = Array.isArray(feed.items) ? feed.items : [];

    // RSS が空のときは、表示中の記事を消さないように何も書き換えない
    if(feedItems.length === 0)
    {
        console.log("RSS に記事がありませんでした。blog.json はそのままにします。");
        return;
    }

    const previous = readPrevious();

    // 記事数：取れた数を使う。取れないときは「前回の数＋前回から増えた記事の数」（0 で上書きしない）
    let articleCount = await getArticleCount();

    if(articleCount === 0)
    {
        const knownUrls = new Set(previous.articles.map((article) => article.url));
        // RSS は新しい順なので、前回の記事が出てくるまでの件数が「増えた記事」
        const firstKnown = feedItems.findIndex((item) => knownUrls.has(item.link));
        const added = previous.articles.length === 0 || firstKnown === -1 ? 0 : firstKnown;

        articleCount = previous.articleCount + added;

        console.log(`記事数を取得できなかったので、前回の数（${previous.articleCount}）＋新しい記事（${added}）にします。`);
    }

    const articles = [];

    for(const item of feedItems.slice(0,3))
    {
        const thumbnail = await getThumbnail(item.link);

        articles.push({

            title:item.title,

            date:formatDate(item.pubDate),

            thumbnail:thumbnail,

            summary:
                stripHtml(item.contentSnippet || item.content)
                .substring(0,100) + "...",

            url:item.link

        });
    }

    if(!fs.existsSync("data"))
    {
        fs.mkdirSync("data");
    }

    fs.writeFileSync(

        BLOG_JSON,

        JSON.stringify({

            articleCount,

            articles

        },null,4),

        "utf8"

    );

    // Script copy of blog.json: lets index.html show the articles even when
    // it is opened directly from the folder (file://), where fetch() is blocked.
    fs.writeFileSync(

        "data/blog.js",

        "window.BLOG_DATA = " + JSON.stringify({

            articleCount,

            articles

        },null,4) + ";\n",

        "utf8"

    );

    console.log("================================");
    console.log("blog.json 更新完了");
    console.log("記事数:",articleCount);
    console.log("最新記事:",articles.length);
    console.log("================================");
}

main().catch((error) =>
{
    // 失敗したら GitHub Actions を失敗にする（メールで気づける）。blog.json は書き換えない
    console.error("note の記事を更新できませんでした:", error);
    process.exitCode = 1;
});
