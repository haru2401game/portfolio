/* ========================================
   settings-store.js：設定（localStorage の pa-settings）の読み書きをまとめた共通の部品
   ・クラシック・NEW モード・作品ごとのページ・404 の、どのページでも <head> のいちばん最初に読み込む
   ・ほかのファイルは localStorage を直接さわらず、window.paSettings を使う
       paSettings.read()            … 保存されている設定をそのまま返す（無い・壊れているときは {}）
       paSettings.update({ … })      … 渡した項目だけ書きかえて保存する（ほかの項目は消さない）。保存できたら true
       paSettings.normalize(saved, motionWhenUnset)
                                     … 画面で使う形（motion・volume・muted・sfx・lang）にそろえる
   ・保存している項目
       motion: "default" | "lite" | "none"（アニメーション）  volume: 0〜100  muted: true | false
       sfx: "on" | "off"（効果音）  lang: "ja" | "en"  design: "classic" | "new"（表示モード）  bgm: "on" | "off"
======================================== */

(() => {
    const KEY = "pa-settings";
    const MOTIONS = ["default", "lite", "none"];
    const DEFAULT_VOLUME = 70;

    const read = () => {
        try {
            const saved = JSON.parse(localStorage.getItem(KEY));
            return saved && typeof saved === "object" ? saved : {};
        } catch {
            return {};
        }
    };

    const update = (patch) => {
        try {
            localStorage.setItem(KEY, JSON.stringify({ ...read(), ...patch }));
            return true;
        } catch {
            return false; // 保存できなくても、そのページのあいだは効く
        }
    };

    const normalize = (saved = read(), motionWhenUnset = "default") => {
        const volume = Number(saved.volume);
        return {
            motion: MOTIONS.includes(saved.motion) ? saved.motion : motionWhenUnset,
            volume: saved.volume !== null && Number.isFinite(volume) ? Math.min(100, Math.max(0, Math.round(volume))) : DEFAULT_VOLUME,
            muted: saved.muted === true,
            // 効果音は、急に音が鳴らないように最初は OFF
            sfx: saved.sfx === "on" ? "on" : "off",
            lang: saved.lang === "en" ? "en" : "ja",
        };
    };

    window.paSettings = Object.freeze({ KEY, MOTIONS, DEFAULT_VOLUME, read, update, normalize });
})();
