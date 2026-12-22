/* ========================================
   作品データ（Other Works の作品カード）

   ・ここに書いた作品が、ページを開いたときに自動で作品カードになる（js/works.js）
   ・上にあるほど新しい作品。新しい作品は、いちばん上に足す
   ・受賞の★RARE・TEAM×人数・STAGE番号・作品数の集計は、自動で付く
     （受賞作は、経歴（Timeline）の受賞の文に「作品名」があれば自動で RARE になる）

   項目（★は必須）
     ★title        作品名
     ★image        サムネイル画像（images/index/otherworks/ に置く。16:9 がおすすめ）
     ★alt          画像の説明（読み上げ用。例：「〇〇のタイトル画面」）
     ★genre        ジャンル（例：2Dアクションゲーム。「3D」を含むと 3D の絞り込みに入る）
     ★tech         使った技術。半角スペース区切り（例：Unity C# GitHub）
                   Unity・C++・DirectX を含むと、自動でその絞り込みとスキル集計に入る
     ★period       制作時期（例：2026/10、2026/04 ~ 05）
     ★member       制作人数（数字。2以上で TEAM の印が付く）
     ★role         担当（「未完成」を含むと WIP の印が付く）
     ★description  ひとこと説明
      link         詳細ページ（note の記事など）の URL。まだないときは省略できる（「詳細を見る」が出なくなる）
      play         ブラウザで遊べる場所の URL（unityroom・itch.io など）。書くと「▶ PLAYABLE」の印と「遊ぶ」ボタンが出て、絞り込みの「▶ 遊べる」に入る
      github       ソースコードを公開している GitHub のリポジトリの URL（https://github.com/ で始まるものだけ）
                   書くと、作品の詳しい画面と作品ページに「GitHub でコードを見る」ボタンが出る（リポジトリは公開（Public）にしておく）
      size         画像の幅と高さ [幅, 高さ]（省略すると 16:9 として扱う）
      preview      プレイ映像（videos/previews/ の8秒動画。省略すると映像なし）
      video        紹介動画（YouTube の URL か、サイトに置いた動画 videos/works/○○.mp4）。書くと、作品の詳しい画面と作品ページで「▶ 紹介動画を見る」から、サイトの中で再生できる
                   サイトに置く動画は 1280×720・数MB に縮める（README の「作品のプレビュー映像を足すとき」）
      challenge    3Dゲーム10本チャレンジの何本目か（数字）。タイトルが「3D CHALLENGE #○○」でない作品も、進捗バーの数に入る
      id           作品ごとのリンク（…/portfolio/#work=○○）の ○○ の部分（英小文字・数字・ハイフン）
                   省略すると英語のタイトル（なければタイトル）から自動で作る（例：HOOK SHIFT → hook-shift）
                   リンクを貼ったあとでタイトルを変えるときは、元の名前を id に書くとリンクが切れない
      point        技術のポイント（1〜2文）。作品の詳しい画面と作品ページに「TECH POINT」として出る
                   何を実装したか・何を工夫したか・何を学んだかを、採用担当やゲームを作る仲間に向けて書く
      learned      この作品で学んだこと（1〜3文）。書いた作品だけ、作品ページ（works/）に「LEARNED」の欄が出る
      code         コードの抜粋。書いた作品だけ、作品の詳しい画面と作品ページに「CODE」の欄が出る
                   { title: 見出し, text: 何をしているか・なぜそう書いたか（2〜3文）, file: ファイル名, snippet: `コード` }
                   コードは自分で書いて説明できる部分だけ。省略したところは「// …（省略）」と書く
      en           英語表示用（省略したところは日本語のまま表示される）
                   { title, alt, genre, role, description, point, codeTitle, codeText }
   ※ 書き方の詳しい手順は README の「作品を追加するとき」
======================================== */

window.WORKS = [
    {
        title: "メダルを入れるな！",
        image: "images/index/otherworks/MedalIrenna.webp",
        size: [1280, 670],
        alt: "メダルを持った5本の腕が、腕時計に向かって迫るイラスト",
        genre: "3Dスコアアタック",
        tech: "Unity C# GitHub",
        period: "2026/12",
        member: 1,
        role: "企画（実装は生成AI Claude）",
        description: "メダルを入れようと迫る腕から逃げるゲーム",
        link: "https://note.com/ha_03ru_01/n/nce36e73a1544",
        play: "https://unityroom.com/games/medalirenna",
        preview: "videos/previews/dont-insert-the-medal.mp4",
        video: "videos/works/dont-insert-the-medal.mp4",
        point: "企画と判断を担当し、コードは生成AI（Claude）が書く分担で制作。試作を遊んで感度を約1.8倍に上げ、敵は1種類1体まで・当たり判定は見た目より小さめ・形でも見分けられる敵など、遊びながら仕様を決めた。",
        en: {
            title: "Don't Insert the Medal!",
            alt: "Illustration of five arms holding medals closing in on a wristwatch",
            genre: "3D score attack",
            role: "Planning (implemented by generative AI, Claude)",
            description: "Escape the arms closing in to insert a medal",
            point: "I handled planning and decisions while generative AI (Claude) wrote the code. After playtesting the prototype I raised the sensitivity about 1.8x, and decided the rules while playing: at most one of each enemy type, hitboxes smaller than they look, and enemies you can tell apart by shape alone.",
        },
    },
    {
        title: "RUN UNBOUND GUN",
        image: "images/index/otherworks/RunUnboundGun.webp",
        size: [1280, 716],
        alt: "RUN UNBOUND GUNのタイトル画面",
        genre: "3Dアクションシューティング・FPS",
        tech: "Unity C# GitHub",
        period: "2026/11 ~ 12",
        member: 6,
        role: "プログラマー ／ タイトル・リザルトシーン ポーズ画面・設定画面",
        description: "撃て、走れ、生き残れ。",
        link: "https://note.com/ha_03ru_01/n/n7b3ca2edbfc5",
        point: "タイトル・リザルト・ポーズ・設定画面を担当。タイトルはキーボード・マウス・コントローラーのどれでも操作でき、設定画面のマウス感度と音量は保存されるようにした。初めて挑戦したキーコンフィグも実装し、リザルトは負けた直後にすぐ再挑戦できる作りにした。",
        learned: "初めてリーダーではなく1メンバーとして参加し、不満をためずに、譲れないことは早めに本音で話し合う大切さを実感した。",
        preview: "videos/previews/run-unbound-gun.mp4",
        video: "videos/works/run-unbound-gun.mp4",
        en: {
            alt: "RUN UNBOUND GUN title screen",
            genre: "3D action shooter / FPS",
            role: "Programmer / Title & result scenes, pause & settings screens",
            description: "Shoot. Run. Survive.",
            point: "Built the title, result, pause and settings screens. The title screen works with keyboard, mouse or controller, and mouse sensitivity and volume are saved from the settings screen. I also implemented key config for the first time, and made the result screen let you retry right after losing.",
        },
    },
    {
        title: "EMBER FALL",
        id: "3d-challenge-06",   // タイトルを変える前の作品リンク（…#work=3d-challenge-06・works/3d-challenge-06/）を切らないため
        challenge: 6,            // 3Dゲーム10本チャレンジの何本目か（進捗バーの数に入る）
        image: "images/index/otherworks/3DGame6.webp",
        alt: "3Dゲーム6本目「EMBER FALL」のタイトル画面",
        genre: "3DアクションRPG",
        tech: "Unity C# GitHub",
        period: "2026/10 ~ 11",
        member: 1,
        role: "企画・プログラム",
        description: "3Dゲーム制作10本制作チャレンジ 6作目「EMBER FALL」",
        point: "雑魚とボスでクラスを分け、IDamageable インターフェースでつないだ。ボスのAIは状態ごとに処理を分け、攻撃の進み具合を Animator の再生位置ではなく経過時間で計算することで、連続攻撃が一瞬で終わる不具合を解決した。",
        learned: "レベル上げの楽しさが足りなかった。次は、雑魚敵とも駆け引きが生まれる仕組みや、プレイヤーの操作しだいで効率よく稼げる仕組みを入れたい。",
        github: "https://github.com/haru2401game/EMBER-FALL",
        link: "https://note.com/ha_03ru_01/n/ne182fb52c96a",
        play: "https://unityroom.com/games/emberfall",
        preview: "videos/previews/emberfall.mp4",
        video: "videos/works/emberfall.mp4",
        size: [1280, 720],
        code: {
            title: "雑魚とボスを、1つのインターフェースで扱う",
            text: "プレイヤーの武器は、相手が雑魚かボスかを区別せず、IDamageable だけを通してダメージを与えます。新しい種類の敵や壊せるオブジェクトを足すときは、このインターフェースを実装するだけで済みます。1回の攻撃で同じ相手に何度も当たらないように HashSet で記録し、インターフェース型では Unity の破棄済みの判定が働かない点も確認しています。",
            file: "IDamageable.cs ／ PlayerWeaponHitbox.cs（抜粋）",
            snippet: `// IDamageable.cs：ダメージを受けられるものの共通インターフェース
public interface IDamageable
{
    /// <summary>すでに死亡（破壊）しているか。</summary>
    bool IsDead { get; }

    /// <summary>ダメージを受ける。</summary>
    void TakeDamage(int damage);
}

public class EnemyHealth : MonoBehaviour, IDamageable { /* …（省略） */ }
public class BossHealth : MonoBehaviour, IDamageable { /* …（省略） */ }

// PlayerWeaponHitbox.cs：プレイヤーの武器の当たり判定
// 1回の攻撃で、すでにダメージを与えた相手を記録する
private readonly HashSet<IDamageable> hitTargets =
    new HashSet<IDamageable>();

private void OnTriggerStay(Collider other)
{
    // …（攻撃中か・自分自身か の確認は省略）

    // 敵の子オブジェクトに接触しても、親にある
    // ダメージを受けられるコンポーネント（雑魚・ボスなど）を取得する
    IDamageable target =
        other.GetComponentInParent<IDamageable>();

    if (!IsValidTarget(target))
    {
        return;
    }

    // 同じ攻撃で同じ相手に複数回ダメージを与えない
    if (!hitTargets.Add(target))
    {
        return;
    }

    // …（省略）
    // 実際のダメージ計算はPlayerCombatに任せる
    playerCombat.ApplyDamage(target);
}

/// <summary>
/// ダメージを与えられる相手か確認する。
/// インターフェース型の変数では Unity の「破棄済みオブジェクトは null と等しい」
/// という判定が働かないため、MonoBehaviour として破棄済みかどうかも確認する。
/// </summary>
private static bool IsValidTarget(IDamageable target)
{
    if (target == null)
    {
        return false;
    }

    if (target is Object unityObject && unityObject == null)
    {
        return false;
    }

    return !target.IsDead;
}`,
        },
        en: {
            alt: "Title screen of 3D game #6, EMBER FALL",
            genre: "3D action RPG",
            role: "Design & programming",
            description: "3D Game Challenge (10 games) — game 6, EMBER FALL",
            point: "Split regular enemies and the boss into separate classes connected through an IDamageable interface. The boss AI handles each state separately, and attack progress is calculated from elapsed time instead of the Animator's playback position, which fixed a bug where combo attacks ended instantly.",
            codeTitle: "Handling regular enemies and the boss through one interface",
            codeText: "The player's weapon deals damage only through IDamageable, without caring whether the target is a regular enemy or the boss. Adding a new kind of enemy or a breakable object only requires implementing this interface. A HashSet records who has already been hit so one swing never hits the same target twice, and the code also checks for destroyed Unity objects, since Unity's \"destroyed equals null\" check doesn't work through an interface-typed variable.",
        },
    },
    {
        title: "ECHO RECORD",
        id: "3d-challenge-05",   // タイトルを変える前の作品リンクを切らないため
        challenge: 5,
        image: "images/index/otherworks/3DGame5.webp",
        alt: "3Dゲーム5本目「ECHO RECORD」のタイトル画面",
        genre: "3Dアクションパズルゲーム",
        tech: "Unity C# GitHub",
        period: "2026/10",
        member: 1,
        role: "企画・プログラム",
        description: "3Dゲーム制作10本制作チャレンジ 5作目「ECHO RECORD」",
        preview: "videos/previews/3d-challenge-05.mp4",
        video: "videos/works/3d-challenge-05.mp4",
        point: "2D作品「RETURN RECORD」の「過去の自分を再生する」仕組みを3Dに発展。時間・位置・回転・アニメーションの状態を記録し、分身が過去の動きをなぞって再生する。",
        learned: "1ステージしかなく、核となる「3秒前の自分の分身」をゲームとして使いきれなかった。次は、分身を使わないと進めないギミックと複数のステージを作り、分身でできることを段階的に学べる構成にしたい。",
        link: "https://note.com/ha_03ru_01/n/n4856ae56b137",
        size: [698, 389],
        en: {
            alt: "Title screen of 3D game #5, ECHO RECORD",
            genre: "3D action puzzle game",
            role: "Design & programming",
            description: "3D Game Challenge (10 games) — game 5, ECHO RECORD",
            point: "Expanded the \"replay your past self\" system from my 2D game RETURN RECORD into 3D. Time, position, rotation and animation state are recorded, and a clone replays your past movements.",
        },
    },
    {
        title: "NIGHT WARD",
        id: "3d-challenge-04",   // タイトルを変える前の作品リンクを切らないため
        challenge: 4,
        image: "images/index/otherworks/3DGame4.webp",
        alt: "3Dゲーム4本目「NIGHT WARD」のタイトル画面",
        genre: "3Dホラー風探索ゲーム",
        tech: "Unity C# GitHub",
        period: "2026/10",
        member: 1,
        role: "企画・プログラム",
        description: "3Dゲーム制作10本制作チャレンジ 4作目「NIGHT WARD」",
        preview: "videos/previews/3d-challenge-04.mp4",
        video: "videos/works/3d-challenge-04.mp4",
        point: "一人称視点の移動とマウスでの視点操作を実装。画面全体に暗い色を重ねる演出で、マップを作り直さずに夜の病院の不気味さを出した。",
        link: "https://note.com/ha_03ru_01/n/naa18b31fa392",
        size: [699, 390],
        en: {
            alt: "Title screen of 3D game #4, NIGHT WARD",
            genre: "3D horror-style exploration game",
            role: "Design & programming",
            description: "3D Game Challenge (10 games) — game 4, NIGHT WARD",
            point: "Implemented first-person movement and mouse look. A dark overlay across the whole screen creates the eerie night-hospital mood without rebuilding the map.",
        },
    },
    {
        title: "SIGHTLINE",
        id: "3d-challenge-03",   // タイトルを変える前の作品リンクを切らないため
        challenge: 3,
        image: "images/index/otherworks/3DGame3.webp",
        alt: "3Dゲーム3本目「SIGHTLINE」のタイトル画面",
        genre: "3Dアクションシューティング",
        tech: "Unity C# GitHub",
        period: "2026/10",
        member: 1,
        role: "企画・プログラム",
        description: "3Dゲーム制作10本制作チャレンジ 3作目「SIGHTLINE」",
        preview: "videos/previews/3d-challenge-03.mp4",
        video: "videos/works/3d-challenge-03.mp4",
        point: "三人称カメラと、画面中央の照準から Raycast を飛ばす射撃判定を実装。敵の頭上の体力バーを常にカメラへ向け、撃破数を GameManager で管理してクリアとゲームオーバーにつないだ。",
        link: "https://note.com/ha_03ru_01/n/nb949db0e85d2",
        size: [707, 395],
        en: {
            alt: "Title screen of 3D game #3, SIGHTLINE",
            genre: "3D action shooter",
            role: "Design & programming",
            description: "3D Game Challenge (10 games) — game 3, SIGHTLINE",
            point: "Implemented a third-person camera and raycast shooting from the screen-center reticle. Enemy health bars always face the camera, and a GameManager tracks kills to trigger the clear and game-over screens.",
        },
    },
    {
        title: "SLIDE GATE",
        id: "3d-challenge-02",   // タイトルを変える前の作品リンクを切らないため
        challenge: 2,
        image: "images/index/otherworks/3DGame2.webp",
        alt: "3Dゲーム2本目「SLIDE GATE」のタイトル画面",
        genre: "3Dアクション",
        tech: "Unity C# GitHub",
        period: "2026/10",
        member: 1,
        role: "企画・プログラム",
        description: "3Dゲーム制作10本制作チャレンジ 2作目「SLIDE GATE」",
        preview: "videos/previews/3d-challenge-02.mp4",
        video: "videos/works/3d-challenge-02.mp4",
        point: "スライド中は見た目だけでなく当たり判定の高さと中心位置も変え、天井の低いゲートをくぐれるようにした。落下時に戻るチェックポイントも実装。",
        link: "https://note.com/ha_03ru_01/n/nae25602d44ca",
        size: [704, 394],
        en: {
            alt: "Title screen of 3D game #2, SLIDE GATE",
            genre: "3D action",
            role: "Design & programming",
            description: "3D Game Challenge (10 games) — game 2, SLIDE GATE",
            point: "While sliding, the collider height and center change along with the visuals, so you can pass under low gates. Also implemented checkpoints that respawn you after a fall.",
        },
    },
    {
        title: "FIRST STRIKE",
        id: "3d-challenge-01",   // タイトルを変える前の作品リンクを切らないため
        challenge: 1,
        image: "images/index/otherworks/3DGame1.webp",
        alt: "3Dゲーム1本目「FIRST STRIKE」のタイトル画面",
        genre: "3Dアクション",
        tech: "Unity C# GitHub",
        period: "2026/10",
        member: 1,
        role: "企画・プログラム",
        description: "3Dゲーム制作10本制作チャレンジ 1作目「FIRST STRIKE」",
        preview: "videos/previews/3d-challenge-01.mp4",
        video: "videos/works/3d-challenge-01.mp4",
        point: "3D制作チャレンジの1作目。プレイヤー操作・追従カメラ・攻撃エフェクト・近づくと追ってくる敵AI・撃破によるクリア判定を実装した。",
        link: "https://note.com/ha_03ru_01/n/n63dea3e2ef11",
        size: [1280, 660],
        en: {
            alt: "Title screen of 3D game #1, FIRST STRIKE",
            genre: "3D action",
            role: "Design & programming",
            description: "3D Game Challenge (10 games) — game 1, FIRST STRIKE",
            point: "The first entry in my 3D challenge: player control, a follow camera, attack effects, enemy AI that chases you when close, and a clear condition when all enemies are defeated.",
        },
    },
    {
        title: "スノーぱくぱく",
        image: "images/index/otherworks/snowpakupaku.webp",
        alt: "スノーぱくぱくのタイトル画面",
        genre: "2Dリズムゲーム",
        tech: "Unity C# GitHub",
        period: "2026/07",
        member: 3,
        role: "プログラマー ／ ゲームプログラム全て",
        description: "リズムに合わせて雪だるまが投げてくるものをぱくぱくしよう！",
        point: "譜面データを ScriptableObject で管理し、後から調整しやすい設計に。ノーツの到着タイミングを計算して Perfect / Good / Miss の判定幅を調整した。",
        link: "https://note.com/ha_03ru_01/n/n7bfc5f61a7a6?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/snowpakupaku",
        preview: "videos/previews/snow-pakupaku.mp4",
        en: {
            title: "Snow PakuPaku",
            alt: "Snow PakuPaku title screen",
            genre: "2D rhythm game",
            role: "Programmer / All game programming",
            description: "Chomp whatever the snowman throws at you — in time with the rhythm!",
            point: "Chart data is managed with ScriptableObjects so it is easy to tune later. Note arrival timing is calculated to fine-tune the Perfect / Good / Miss windows.",
        },
    },
    {
        title: "HOOK SHIFT",
        image: "images/index/otherworks/HookShift.webp",
        alt: "HookShiftのタイトル画面",
        genre: "3Dワイヤーアクションゲーム",
        tech: "DirectXTK C++ GitHub",
        period: "2026/07",
        member: 1,
        role: "企画・プログラム",
        description: "ワイヤーアクションを駆使してステージを攻略する3Dアクションゲーム",
        point: "シード値から床・壁・障害物を配置してステージを自動生成する仕組みを実装。同じシード値なら同じステージになり、手作業でのステージデータ作りが不要になった。",
        github: "https://github.com/haru2401game/HOOK-SHIFT",
        learned: "Over Fish で反省した共通化を活かし、床・壁・プレイヤーを GameObject という1つの親クラスから作った。エンジンを使わずに重力や当たり判定を自分で組んだことで、ふだんエンジンが裏でしている処理の仕組みを理解できた。",
        code: {
            title: "重力と当たり判定を、1軸ずつ確かめて動かす",
            text: "PhysicsManager は、重力をかけたあと、動いた先でぶつかるかを X・Z・Y の1軸ずつ確かめてから位置を進めます。壁に当たった軸だけが止まるので、壁に沿って滑るように動けます。Y 軸でぶつかったら縦の速度を 0 にして着地とし、着地した瞬間だけ OnGroundCollision を呼んでいます。",
            file: "PhysicsManager.cpp（抜粋）",
            snippet: `// PhysicsManager.cpp：重力と当たり判定（抜粋）
void PhysicsManager::Update(ObjectManager& objectManager, ColliderManager& colliderManager, float deltaTime)
{
    for (auto& obj : objectManager.GetObjects())
    {
        GameObject* object = obj.get();
        RigidBody& body = object->GetRigidBody();

        if (body.IsStatic())
        {
            continue;
        }

        UpdateGravity(body, deltaTime);
        UpdateMovement(object, colliderManager, deltaTime);
    }
}

void PhysicsManager::UpdateMovement(GameObject* object, ColliderManager& colliderManager, float deltaTime)
{
    Vector3 current = object->GetPosition();
    Vector3 next = object->GetNextPosition(deltaTime);
    next += object->GetRigidBody().GetVelocity() * deltaTime;

    MoveX(object, colliderManager, current, next);
    MoveZ(object, colliderManager, current, next);
    MoveY(object, colliderManager, current, next);

    object->MoveTo(current);
}

void PhysicsManager::MoveX(GameObject* object, ColliderManager& colliderManager, Vector3& current, const Vector3& next)
{
    Collider col = object->GetCollider();
    Vector3 test = current;
    test.x = next.x;
    col.SetCenter(test);

    if (!colliderManager.CheckCollision(col))
    {
        current.x = next.x;
    }
}

// …（省略：MoveZ も同じ形）

void PhysicsManager::MoveY(GameObject* object, ColliderManager& colliderManager, Vector3& current, const Vector3& next)
{
    Collider col = object->GetCollider();
    Vector3 test = current;
    test.y = next.y;
    col.SetCenter(test);

    RigidBody& body = object->GetRigidBody();

    if (!colliderManager.CheckCollision(col))
    {
        current.y = next.y;
        body.SetGround(false);
    }
    else
    {
        bool wasGround = body.IsGround();

        Vector3 velocity = body.GetVelocity();
        velocity.y = 0.0f;
        body.SetVelocity(velocity);
        body.SetGround(true);

        if (!wasGround)
        {
            object->OnGroundCollision(current.y);
        }
    }
}`,
        },
        link: "https://note.com/ha_03ru_01/n/nc707a412117b?magazine_key=md93091202e8f",
        size: [1280, 659],
        preview: "videos/previews/hook-shift.mp4",
        en: {
            alt: "HookShift title screen",
            genre: "3D grappling-hook action game",
            role: "Design & programming",
            description: "A 3D action game where you clear stages with grappling-hook moves",
            point: "Implemented seed-based stage generation that places floors, walls and obstacles. The same seed always gives the same stage, so stage data no longer has to be built by hand.",
            codeTitle: "Moving one axis at a time with gravity and collision",
            codeText: "After applying gravity, PhysicsManager checks whether the object would hit something on the X, Z and Y axes one at a time before moving it. Only the axis that hits a wall stops, so objects slide along walls. A hit on the Y axis zeroes the vertical speed and counts as landing, and OnGroundCollision is called only at the moment of landing.",
        },
    },
    {
        title: "ただの村人ですが、魔王倒します。",
        image: "images/index/otherworks/maou.webp",
        alt: "ただの村人ですが、魔王倒します。のタイトル画面",
        genre: "2Dアクション × バカゲー",
        tech: "Unity C# GitHub",
        period: "2026/07",
        member: 4,
        role: "リードプログラマー ／ プログラム全般 統合作業",
        description: "あなたはただの村人です。勇者がいないので魔王討伐に向かうことになった。魔王によって町中危険だが、魔王を倒さなければならないのだ。",
        point: "4人チームで、GitHub でバージョン管理をしながら、プログラム全般とプロジェクトの統合を担当した。",
        link: "https://note.com/ha_03ru_01/n/n8e6cd286cfa8?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/bakarpg",
        size: [1280, 719],
        preview: "videos/previews/murabito.mp4",
        en: {
            title: "Just a Villager, but I'll Beat the Demon King.",
            alt: "Title screen of “Just a Villager, but I'll Beat the Demon King.”",
            genre: "2D action × silly game",
            role: "Lead programmer / General programming, integration",
            description: "You are just a villager. With no hero around, it's up to you to defeat the Demon King. The whole town is dangerous now — but the Demon King must fall.",
            point: "On a 4-person team, I handled most of the programming and project integration, using GitHub for version control.",
        },
    },
    {
        title: "ConneType",
        image: "images/index/otherworks/ConneType.webp",
        alt: "ConneTypeのタイトル画面",
        genre: "2Dタイピングゲーム",
        tech: "Unity C# GitHub",
        period: "2026/06",
        member: 4,
        role: "リードプログラマー ／ タイピングシステム プロジェクト統合",
        description: "制限時間内に出てきた文字をタイピングし続けて打ち切れ！",
        point: "ゲームの中心になるゲームシーンを担当。初めて Unity に触る後輩がいたため unitypackage で各シーンを統合し、1週間で大きな問題なくまとめた。",
        github: "https://github.com/haru2401game/ConneType-Project",
        learned: "初めて後輩たちとチームを組み、リーダーを務めた。Unity に初めて触る後輩もいたので、メンバーごとにフォルダを分け、各自が作ったシーンを unitypackage で受け取って統合するやり方にしたことで、1週間で大きな問題なくまとめられた。",
        code: {
            title: "特設ページの URL を、1文字ずつ打たせる",
            text: "答えは、クリアした人だけが入れる特設ページの URL です。その文字を並べ替えて出題し、ゲームの状態がプレイ中のときだけ入力を受け付けます。正しい文字なら次へ進み、違えば効果音と画面の点滅で知らせ、最後まで打つとクリアの状態に切り替えます。",
            file: "TypingManager.cs（抜粋）",
            snippet: `// TypingManager.cs：タイピングの判定（抜粋）
private void Start()
{
    answerWord = answerWord.ToLower();
    answerChars = answerWord.ToCharArray();

    ShuffleAnswer();

    currentIndex = 0;
    // …（省略：表示の準備）
}

private void Update()
{
    // …（省略：今の文字の拡大縮小・ミスの点滅）

    if (StateManager.Instance.State != StateManager.GameState.Playing)
        return;

    if (currentIndex >= answerChars.Length)
        return;

    if (Input.inputString.Length > 0)
    {
        char inputChar = char.ToLower(Input.inputString[0]);

        if (inputChar == answerChars[currentIndex])
        {
            audioSource.PlayOneShot(successSE);

            currentIndex++;
            UpdateDisplay();

            if (currentIndex >= answerChars.Length)
            {
                progressText.text =
                    "CONNECTION\\nESTABLISHED";

                StateManager.Instance.ChangeState(StateManager.GameState.GameClear);
            }
        }
        else
        {
            audioSource.PlayOneShot(missSE);

            flashAlpha = 0.3f;
            // …（省略：画面を赤く点滅させる）
        }
    }
}

private void ShuffleAnswer()
{
    for (int i = 0; i < answerChars.Length; i++)
    {
        int randomIndex = Random.Range(i, answerChars.Length);

        char temp = answerChars[i];
        answerChars[i] = answerChars[randomIndex];
        answerChars[randomIndex] = temp;
    }
}`,
        },
        link: "https://note.com/ha_03ru_01/n/n47b5ed59d663?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/connetype",
        preview: "videos/previews/connetype.mp4",
        en: {
            alt: "ConneType title screen",
            genre: "2D typing game",
            role: "Lead programmer / Typing system, project integration",
            description: "Keep typing every word that appears before time runs out!",
            point: "I built the core game scene. Because a teammate was new to Unity, we merged each scene with unitypackages and finished in one week without major issues.",
            codeTitle: "Typing out the secret page's URL, one character at a time",
            codeText: "The answer is the URL of a secret page that only players who clear the game can visit. Its characters are shuffled and shown one by one, and input is accepted only while the game is in the Playing state. A correct key moves on to the next character, a wrong one plays a sound and flashes the screen, and typing the last character switches the game to the clear state.",
        },
    },
    {
        title: "NULL",
        image: "images/index/otherworks/NULL.webp",
        alt: "NULLのタイトル画面",
        genre: "2D観測型シミュレーションゲーム",
        tech: "Unity C# GitHub",
        period: "2026/05",
        member: 1,
        role: "企画・プログラム(未完成)",
        description: "世界の管理人となりコンソール（コマンド）を用いて世界に干渉していく",
        point: "住人8人の会話をデータ化してランダムに流す仕組み（ENTITY LOG）を実装し、同じ文が続かないように制御。管理クラスが増えて設計が破綻し未完成に終わり、設計の大切さを学んだ作品。",
        link: "https://note.com/ha_03ru_01/n/n58070ab2bba9?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/null_world",
        en: {
            alt: "NULL title screen",
            genre: "2D observation simulation game",
            role: "Design & programming (unfinished)",
            description: "Become the world's administrator and shape it through a command console",
            point: "Implemented ENTITY LOG, which plays data-driven conversations from 8 residents at random without repeating lines. Manager classes multiplied until the design broke down and the game was left unfinished, which taught me the importance of architecture.",
        },
    },
    {
        title: "DATONATOR",
        image: "images/index/otherworks/DATONATOR.webp",
        alt: "DATONATORのタイトル画面",
        genre: "2D爽快アクションゲーム",
        tech: "Unity C# GitHub",
        period: "2026/05",
        member: 1,
        role: "企画・プログラム(未完成)",
        description: "爆弾を連鎖させ、大量爆破で高得点を狙う爽快2Dアクションゲーム。",
        point: "2日・1人で、タイトルからゲーム、リザルトまでのゲームループと、unityroom の API を使ったスコアランキングを実装した。",
        learned: "数日で作ったため完成度は高くないが、爆弾が連鎖するギミックは面白いと評価してもらえた。",
        link: "https://note.com/ha_03ru_01/n/n6a656458dd0b?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/datonator",
        size: [734, 410],
        preview: "videos/previews/datonator.mp4",
        en: {
            alt: "DATONATOR title screen",
            genre: "2D action game",
            role: "Design & programming (unfinished)",
            description: "A satisfying 2D action game — chain bombs into huge explosions for a high score.",
            point: "Built solo in 2 days: a full title-to-game-to-result loop and a score ranking using the unityroom API.",
        },
    },
    {
        title: "PARRY FIELD",
        image: "images/index/otherworks/PARRYFIELD.webp",
        alt: "PARRY FIELDのタイトル画面",
        genre: "2D弾幕アクションゲーム",
        tech: "Unity C# GitHub",
        period: "2026/04 ~ 05",
        member: 1,
        role: "企画・プログラム(未完成)",
        description: "弾幕を支配し、敵を殲滅せよ。",
        point: "敵の弾を長押しで捕まえ、離すと跳ね返すパリィを実装。跳ね返した弾は近くの敵を追尾させ、必ず当たるようにした。",
        learned: "未完成で、ゲームのゴールがなく、ずっと同じことの繰り返しになった。次は、ストーリーで遊ぶ理由を作り、弾をはじいて敵を倒すだけでなく、壁を壊す・ギミックを動かすなど、1つの操作で複数の目的をこなせるようにしたい。",
        link: "https://note.com/ha_03ru_01/n/nc176f2e49dfd?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/parryfield",
        en: {
            alt: "PARRY FIELD title screen",
            genre: "2D bullet-hell action game",
            role: "Design & programming (unfinished)",
            description: "Master the barrage and wipe out the enemy.",
            point: "Implemented a parry that catches enemy bullets while you hold the button and fires them back on release. Returned bullets home in on the nearest enemy so they always hit.",
        },
    },
    {
        title: "Cube Runner",
        image: "images/index/otherworks/CubeRunner.webp",
        alt: "Cube Runnerのタイトル画面",
        genre: "3Dランゲーム",
        tech: "DirectXTK C++ GitHub",
        period: "2026/05",
        member: 1,
        role: "企画・プログラム",
        description: "障害物を避けてハイスコアを目指せ！",
        point: "C++ と DirectXTK で、モデルを外部データに頼らずに生成。3Dオブジェクトの描画・移動・衝突判定とシーン遷移を実装し、設計の見直しに重点を置いた。",
        github: "https://github.com/haru2401game/Cube-Runner",
        link: "https://note.com/ha_03ru_01/n/n15dd2477b00c?magazine_key=md93091202e8f",
        size: [771, 429],
        en: {
            alt: "Cube Runner title screen",
            genre: "3D runner",
            role: "Design & programming",
            description: "Dodge obstacles and go for a high score!",
            point: "Built with C++ and DirectXTK, generating models in code instead of loading external files. Implemented 3D rendering, movement, collision and scene transitions, with a focus on reworking the architecture.",
        },
    },
    {
        title: "DirectX Pong Game",
        image: "images/index/otherworks/DirectXPongGame.webp",
        alt: "DirectX Pong Gameのタイトル画面",
        genre: "2Dアクションゲーム",
        tech: "DirectXTK C++ GitHub",
        period: "2026/04 ~ 05",
        member: 1,
        role: "企画・プログラム",
        description: "PongGameをDirectXTKで制作",
        point: "DirectX に慣れるため、以前作った Pong を作り直した。継承とコンポーネント指向を取り入れ、設計を意識して書いた。",
        link: "https://note.com/ha_03ru_01/n/n6456f9312d12?magazine_key=md93091202e8f",
        en: {
            alt: "DirectX Pong Game title screen",
            genre: "2D action game",
            role: "Design & programming",
            description: "Pong built with DirectXTK",
            point: "Rebuilt my earlier Pong game to get used to DirectX, applying inheritance and a component-based design.",
        },
    },
    {
        title: "Pocket Garden",
        image: "images/index/otherworks/PocketGarden.webp",
        alt: "Pocket Gardenのタイトル画面",
        genre: "2D放置ゲーム",
        tech: "Unity C# GitHub",
        period: "2026/04",
        member: 1,
        role: "企画・プログラム(未完成)",
        description: "あなたのガーデンを華やかにしていこう！",
        point: "初めてのスマホ対応。画面の大きさや比率の違いで UI が小さく見える問題を、実機で何度も確かめながら操作しやすいレイアウトに直した。",
        link: "https://note.com/ha_03ru_01/n/n80febf736af3?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/pocketgarden",
        size: [445, 262],
        en: {
            alt: "Pocket Garden title screen",
            genre: "2D idle game",
            role: "Design & programming (unfinished)",
            description: "Make your garden bloom!",
            point: "My first smartphone game. UI looked too small on different screen sizes and ratios, so I kept testing on real devices and reworked the layout until it was easy to use.",
        },
    },
    {
        title: "Flip Maze",
        image: "images/index/otherworks/FlipMaze.webp",
        alt: "Flip Mazeのタイトル画面",
        genre: "3Dアクションゲーム",
        tech: "Unity C# GitHub",
        period: "2026/03 ~ 04",
        member: 1,
        role: "企画・プログラム",
        description: "「おもて」と「うら」の世界を切り替えてゴールを目指せ！",
        point: "初めての3Dゲーム。Unity 1週間ゲームジャムに出した作品を、ブラッシュアップして完成させた。",
        link: "https://note.com/ha_03ru_01/n/nff3f1333e39e?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/flipmaze",
        size: [892, 494],
        preview: "videos/previews/flip-maze.mp4",
        en: {
            alt: "Flip Maze title screen",
            genre: "3D action game",
            role: "Design & programming",
            description: "Flip between the front and back worlds to reach the goal!",
            point: "My first 3D game, originally made for the Unity 1-week game jam and then polished into a finished release.",
        },
    },
    {
        title: "FIGURE SEQUENCE",
        image: "images/index/otherworks/FIGURESEQUENCE.webp",
        alt: "FIGURE SEQUENCEのタイトル画面",
        genre: "3Dコマンドゲーム",
        tech: "Unity C#",
        period: "2026/02",
        member: 3,
        role: "プログラマー ／ 企画・プログラム",
        description: "表示されたコマンドを素早く入力して高得点を狙おう！",
        point: "専門学校とゲーム企業の合同ゲームジャムで制作した、初めての3Dプロジェクト。Animator でオブジェクトのアニメーションを管理する方法を学び、UI 制作が好きになったきっかけの作品。",
        link: "https://note.com/ha_03ru_01/n/n7b288af74c72?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/figure_sequence",
        en: {
            alt: "FIGURE SEQUENCE title screen",
            genre: "3D command-input game",
            role: "Programmer / Design & programming",
            description: "Enter the commands on screen as fast as you can for a high score!",
            point: "My first 3D project, made at a joint game jam between schools and game companies. I learned to manage object animation with the Animator, and it is where I fell in love with UI work.",
        },
    },
    {
        title: "POTION BERSERKER",
        image: "images/index/otherworks/PotionBerserker.webp",
        alt: "POTION BERSERKERのタイトル画面",
        genre: "2Dローグライクアクションゲーム",
        tech: "Unity C#",
        period: "2025/12",
        member: 3,
        role: "リードプログラマー ／ メインシステム プロジェクト統合",
        description: "自分だけの薬を研究せよ。",
        point: "3人チームで約1か月、メインシステムとプロジェクトの統合を担当。チーム制作のトラブルを経験し、余裕を持ったスケジュールの大切さを学んだ。",
        learned: "攻撃ボタンを連打するだけで敵をなぎ倒せてしまった。次は、クールダウンと複数の技を入れて、1つの技だけでは済まない、プレイヤーが考えて戦うゲームデザインにしたい。",
        link: "https://note.com/ha_03ru_01/n/n4d445c76c48d?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/potionberserker",
        size: [899, 498],
        preview: "videos/previews/potion-berserker.mp4",
        en: {
            alt: "POTION BERSERKER title screen",
            genre: "2D roguelike action game",
            role: "Lead programmer / Core systems, project integration",
            description: "Research a potion all your own.",
            point: "On a 3-person team over about a month, I handled the core systems and project integration. Team setbacks taught me the value of a schedule with breathing room.",
        },
    },
    {
        title: "RETURN RECORD",
        image: "images/index/otherworks/ReturnRecord.webp",
        alt: "RETURN RECORDのタイトル画面",
        genre: "2Dパズルアクションゲーム",
        tech: "C++",
        period: "2025/11 ~ 12",
        member: 1,
        role: "企画・プログラム・スプライトデザイン",
        description: "時計塔の全てのコアを起動し、最深部のメインクロックを起動せよ。",
        point: "C++ で、前作で断念したステージギミックを実装。前作はすべてのコードを main.cpp に書いていたが、今作はオブジェクト指向で設計した。",
        link: "https://note.com/ha_03ru_01/n/n34b32cee13f3?magazine_key=md93091202e8f",
        size: [893, 501],
        preview: "videos/previews/return-record.mp4",
        en: {
            alt: "RETURN RECORD title screen",
            genre: "2D puzzle action game",
            role: "Design, programming & sprite art",
            description: "Activate every core in the clock tower and start the main clock at its depths.",
            point: "In C++, I implemented the stage gimmicks I had given up on in my previous game. Instead of putting all the code in main.cpp, I designed it with object-oriented principles.",
        },
    },
    {
        title: "Click Hero",
        image: "images/index/otherworks/ClickHero.webp",
        alt: "Click Heroのタイトル画面",
        genre: "2Dクリッカーゲーム",
        tech: "Unity C#",
        period: "2025/11",
        member: 1,
        role: "企画・プログラム・スプライトデザイン",
        description: "連打で敵を倒せ！稼いだGoldでステータスやその他諸々を強化しよう！",
        point: "初めて unityroom のランキング機能を実装した作品。企画・プログラム・スプライトを1人で担当した。",
        learned: "ゲームが完成していなくても公開して遊んでもらい、もらった意見をもとに改善していくことの大切さを学んだ。",
        link: "https://note.com/ha_03ru_01/n/neaa4a2950aa8?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/clickhero",
        size: [898, 506],
        preview: "videos/previews/click-hero.mp4",
        en: {
            alt: "Click Hero title screen",
            genre: "2D clicker game",
            role: "Design, programming & sprite art",
            description: "Mash to defeat enemies! Spend the gold you earn to power up your stats and more!",
            point: "My first game with a unityroom online ranking. I did the design, programming and sprites myself.",
        },
    },
    {
        title: "にゃんかジャンプしたなってきた！",
        image: "images/index/otherworks/nyanjump.webp",
        alt: "にゃんかジャンプしたなってきた！のタイトル画面",
        genre: "2Dアクションゲーム",
        tech: "Unity C#",
        period: "2025/10",
        member: 1,
        role: "企画・プログラム",
        description: "猫を操作してゴールまで辿り着こう！",
        point: "授業課題として1人・約7日で制作。タイトルからクリアまでのゲームループを完成させた。",
        link: "https://note.com/ha_03ru_01/n/n50c07166d03d?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/nyanjump",
        en: {
            title: "I'm Feline Like Jumping!",
            alt: "Title screen of “I'm Feline Like Jumping!”",
            genre: "2D action game",
            role: "Design & programming",
            description: "Guide the cat all the way to the goal!",
            point: "A class assignment made solo in about 7 days, with a complete game loop from title to goal.",
        },
    },
    {
        title: "ぺんさんどパズル",
        image: "images/index/otherworks/penpuzzle.webp",
        alt: "ぺんさんどパズルのタイトル画面",
        genre: "2Dパズルゲーム",
        tech: "Unity C#",
        period: "2025/10",
        member: 1,
        role: "企画・プログラム",
        description: "ある日、ぺんぎんの「ぺんさんど」がばらばらになっちゃった！？体のパーツをもとに戻してあげよう！",
        point: "前日に思いついたアイデアを、1人・1日で遊べる形にした作品。",
        link: "https://note.com/ha_03ru_01/n/n742d34cb5a6d?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/penpuzzle",
        en: {
            title: "Pensand Puzzle",
            alt: "Pensand Puzzle title screen",
            genre: "2D puzzle game",
            role: "Design & programming",
            description: "One day, Pensand the penguin fell to pieces!? Put his body parts back together!",
            point: "An idea I had the day before, turned into a playable game solo in a single day.",
        },
    },
    {
        title: "Over Fish",
        image: "images/index/otherworks/OverFish.webp",
        alt: "Over Fishのタイトル画面",
        genre: "2Dタワーディフェンスアクションゲーム",
        tech: "C++",
        period: "2025/08 ~ 09",
        member: 1,
        role: "企画・プログラム・スプライトデザイン",
        description: "魚たちが人間に復讐！？迫りくる魚たちを捌き地上を守る！一人の海パン小僧の物語です。",
        point: "4日で作る予定だったゲームを約2か月かけて改修し、学内コンペと企業向けプレゼンで発表して企業賞を受賞した。",
        github: "https://github.com/haru2401game/Over-Fish",
        learned: "初めてオブジェクト指向を取り入れ、魚・罠・切り身などをクラスに分けて作った。ただ、Fish と RedFish はほぼ同じ中身を2回書いてしまったので、共通の親クラスにまとめればよかったと感じている。",
        code: {
            title: "魚の管理をマネージャーにまとめ、使い回す",
            text: "FishManager がゲームの開始時に魚を必要な数だけまとめて作り、画像と効果音も1回だけ読み込んで、それぞれの魚に渡します。魚を出すときは新しく作らず、使われていない魚を探して出現させ直すので、プレイ中にメモリの確保と解放をくり返しません。魚の側は自分の動きと演出だけを受け持ち、倒した数の集計や切り身の出現はマネージャーに任せています。",
            file: "FishManager.cpp（抜粋）",
            snippet: `// FishManager.cpp：魚をまとめて管理するクラス（抜粋）
void FishManager::Initialize(int FishCount, Player* pPlayer, EventManager* pEventManager)
{
    // …（省略：魚の画像・効果音は、ここで1回だけ読み込む）

    // 管理する魚の数
    m_FishCount = FishCount;
    m_RedFishCount = FishCount;

    // メモリ解放と再確保
    if (m_pFish) delete[] m_pFish;
    if (m_pRedFish) delete[] m_pRedFish;
    // …（省略）

    m_pFish = new Fish[FishCount];
    m_pRedFish = new RedFish[FishCount];

    // プレイヤーポインタ・画像・効果音を登録
    for (int i = 0; i < m_FishCount; i++)
    {
        m_pFish[i].SetPlayer(m_pPlayer);
        m_pFish[i].SetImage(m_ghFishImages);
        m_pFish[i].SetHitSound(m_seHit);
    }
    // …（省略：赤魚・罠・切り身も同じように登録）
}

// 魚を出現させる：使われていない魚を探して、出現させ直す
void FishManager::SpawnFish()
{
    for (int i = 0; i < m_FishCount; i++)
    {
        if (!m_pFish[i].IsActive())
        {
            m_pFish[i].SetManager(this);
            m_pFish[i].Spawn();
            return;
        }
    }
}`,
        },
        link: "https://note.com/ha_03ru_01/n/n747c82964bb2?magazine_key=md93091202e8f",
        size: [899, 501],
        preview: "videos/previews/over-fish.mp4",
        en: {
            alt: "Over Fish title screen",
            genre: "2D tower-defense action game",
            role: "Design, programming & sprite art",
            description: "The fish are taking revenge on humans!? Fillet the oncoming fish and defend the land — the story of one boy in swim trunks.",
            point: "A game planned as a 4-day project that I kept improving for about 2 months, then presented at a school competition and to companies, winning a company award.",
            codeTitle: "One manager owns the fish and reuses them",
            codeText: "At the start of the game, FishManager creates all the fish it needs at once, loads their images and sound effect a single time, and hands them to each fish. Spawning a fish never creates a new one: it finds a fish that isn't in use and brings it back, so memory isn't allocated and freed over and over during play. Each fish only handles its own movement and effects, and leaves counting defeated enemies and dropping fish fillets to the manager.",
        },
    },
    {
        title: "Aqua Leap",
        image: "images/index/otherworks/AquaLeap.webp",
        alt: "Aqua Leapのタイトル画面",
        genre: "2D横スクロールアクションゲーム",
        tech: "Unity C#",
        period: "2025/08",
        member: 4,
        role: "プログラマー（チームで1人） ／ ゲーム部分のプログラムすべて",
        description: "危険な海を泳いでより深い海を目指せ！",
        point: "ゲームジャム（テーマ「うみ」）で、4人チームの唯一のプログラマーとしてゲーム部分を1人で実装した。",
        link: "https://note.com/ha_03ru_01/n/n63a8a306dfa0?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/aqualeap",
        en: {
            alt: "Aqua Leap title screen",
            genre: "2D side-scrolling action game",
            role: "Sole programmer / All gameplay programming",
            description: "Swim through dangerous waters and dive ever deeper!",
            point: "Made at a game jam with the theme \"sea\". As the only programmer on a 4-person team, I implemented the whole game myself.",
        },
    },
    {
        title: "ペンオーバーキル",
        image: "images/index/otherworks/penoverkill.webp",
        alt: "ペンオーバーキルのタイトル画面",
        genre: "2D連打ゲーム",
        tech: "Unity C#",
        period: "2025/08",
        member: 1,
        role: "企画・プログラム",
        description: "連打でエネルギーをためて遠くまで走り抜けろ！",
        point: "Unity 1週間ゲームジャムで1人・約5日で制作。連打でためたエネルギーで走り、距離と討伐数をリザルトで表示する。",
        link: "https://note.com/ha_03ru_01/n/n7dbf4a5e937c?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/penoverkill",
        en: {
            title: "Pen Overkill",
            alt: "Pen Overkill title screen",
            genre: "2D button-mashing game",
            role: "Design & programming",
            description: "Mash to build up energy and run as far as you can!",
            point: "Made solo in about 5 days for the Unity 1-week game jam. Mash to charge energy and run, with distance and defeats shown on the results screen.",
        },
    },
    {
        title: "Deep Dungeon",
        image: "images/index/otherworks/DeepDungeon.webp",
        alt: "Deep Dungeonのタイトル画面",
        genre: "2Dローグライクアクションゲーム",
        tech: "Unity C#",
        period: "2025/07",
        member: 1,
        role: "企画・プログラム・スプライトデザイン",
        description: "敵を倒し、稼ぎ、強くなるローグライク。",
        point: "1人で約1か月、プログラムに加えてゲーム内の絵もすべて自分で描いた2Dアクションローグライク。",
        link: "https://note.com/ha_03ru_01/n/nfeb962afd5e9?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/deepdungeon",
        size: [906, 504],
        preview: "videos/previews/deep-dungeon.mp4",
        en: {
            alt: "Deep Dungeon title screen",
            genre: "2D roguelike action game",
            role: "Design, programming & sprite art",
            description: "A roguelike: defeat enemies, earn, get stronger.",
            point: "A 2D action roguelike I made solo over about a month, drawing all of the in-game art as well as programming it.",
        },
    },
    {
        title: "コウテイぺんぎん",
        image: "images/index/otherworks/Koutei.webp",
        alt: "コウテイぺんぎんのタイトル画面",
        genre: "2Dアクションゲーム",
        tech: "Unity C#",
        period: "2025/07",
        member: 4,
        role: "リードプログラマー ／ メインシステム プロジェクト統合",
        description: "このゲームの主人公は、『ぺんさんど』という名前のペンギンです。 ぺんさんどの目標は、“皇帝ペンギン様に褒められること”。 それ以外、何もいりません。",
        point: "4人チームで、メインシステムとプロジェクトの統合を担当。ゲームジャムの期間後も制作を続け、遊べる形に仕上げた。",
        link: "https://note.com/ha_03ru_01/n/n13d809da18bd?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/penkoutei",
        size: [908, 509],
        preview: "videos/previews/koutei.mp4",
        en: {
            title: "Emperor Penguin",
            alt: "Emperor Penguin title screen",
            genre: "2D action game",
            role: "Lead programmer / Core systems, project integration",
            description: "The hero of this game is a penguin named Pensand. Pensand's only goal is “to be praised by the Emperor Penguin.” Nothing else matters.",
            point: "On a 4-person team, I handled the core systems and project integration, and kept working after the game jam to get it to a playable state.",
        },
    },
    {
        title: "がんばれ！天使ちゃん",
        image: "images/index/otherworks/Angel.webp",
        alt: "がんばれ！天使ちゃんのタイトル画面",
        genre: "2Dマルチエンド型アドベンチャーゲーム",
        tech: "Unity C#",
        period: "2025/04 ~ 06",
        member: 6,
        role: "プログラマー ／ ミニゲーム「避けて！天使ちゃん」システム ホームシーンシステム プロジェクト統合",
        description: "このゲームは、見習い天使の「クレア」が相棒の「ぺんさんど」とともに大天使を目指していくゲームとなっています。",
        point: "タイトル・ストーリー・ミニゲーム選択・エンディングのシステムと、ミニゲーム「避けて！天使ちゃん」を担当。書き方の違うメンバーのミニゲームを一つずつ読み解いて改修し、1本のゲームに統合した。",
        learned: "ミニゲームごとに稼げるポイントに差が出てしまった。次は、難しいゲームは高得点を狙える、簡単なゲームは点が伸びにくいなど、難易度と得点のバランスからレベルデザインを見直したい。",
        link: "https://note.com/ha_03ru_01/n/n94d8500da7e4?magazine_key=md93091202e8f",
        play: "https://unityroom.com/games/ganbareangel",
        preview: "videos/previews/angel.mp4",
        en: {
            title: "Go for It, Little Angel!",
            alt: "Title screen of “Go for It, Little Angel!”",
            genre: "2D multi-ending adventure game",
            role: "Programmer / “Dodge It, Little Angel!” mini-game system, home scene system, project integration",
            description: "In this game, Claire, an apprentice angel, works toward becoming an archangel together with her partner Pensand.",
            point: "I built the title, story, minigame select and ending systems plus the \"Dodge, Little Angel!\" minigame, then read through and reworked each teammate's minigame to integrate them into one game.",
        },
    },
    {
        title: "Machine Translation",
        image: "images/index/otherworks/MachineTranslation.webp",
        alt: "Machine Translationのタイトル画面",
        genre: "2Dパズルゲーム",
        tech: "Unity C#",
        period: "2025/06",
        member: 7,
        role: "プログラマー ／ 単語が付いた歯車が回るシステム（プレイシーンの基盤）・発表資料",
        description: "歯車を回して、正しい文章を完成させよう！ 歯車にバラバラに付いた英単語を、歯車を回して並べ、文章を完成させるパズルゲーム。",
        point: "プレイシーンの基盤になる、単語が付いた歯車が回るシステムを担当。初めて作るタイプのゲームで、歯車の回転に合わせて単語を正しく動かす仕組みを考えるのに時間をかけた。アメリカの大学生を含む7人のチームで、3日間で制作した。",
        link: "https://note.com/ha_03ru_01/n/n7550ad0bd9cc",
        video: "https://youtu.be/d73dORMvTZk",
        size: [1280, 720],
        en: {
            alt: "Machine Translation title screen",
            genre: "2D puzzle game",
            role: "Programmer / Rotating word-gear system (the core of the play scene) & presentation slides",
            description: "Turn the gears to complete the sentence! English words are scattered across gears — rotate the gears to line them up and finish each sentence.",
            point: "I built the rotating word-gear system that the play scene is built on. It was a type of game I had never made before, so I spent time working out how to make the words move correctly as each gear rotates. Made in 3 days by a team of 7, including university students from the US.",
        },
    },
    {
        title: "HOOKING BOX",
        image: "images/index/otherworks/HookingBox.webp",
        alt: "HOOKING BOXのタイトル画面",
        genre: "2Dワイヤーアクションゲーム",
        tech: "C++",
        period: "2025/05 ~ 06",
        member: 1,
        role: "企画・プログラム",
        description: "四角い世界を主人公が駆け回る！ジャンプやワイヤーなどを駆使してゴールを目指そう。",
        point: "2Dアクションに、マウス操作のワイヤーを組み合わせて実装。参考にできるコードがない中、生成AIも使いながら、コードを理解して不具合を直した。",
        github: "https://github.com/haru2401game/HOOKING-BOX",
        link: "https://note.com/ha_03ru_01/n/n36e279aba87e?magazine_key=md93091202e8f",
        size: [1280, 709],
        preview: "videos/previews/hooking-box.mp4",
        en: {
            alt: "HOOKING BOX title screen",
            genre: "2D grappling-hook action game",
            role: "Design & programming",
            description: "Race around a square world! Use jumps and your grappling hook to reach the goal.",
            point: "Combined 2D action with a mouse-controlled grappling wire. With no reference code to follow, I used generative AI as a helper but fixed the bugs by understanding the code myself.",
        },
    },
    {
        title: "Dxlib Pong Game",
        image: "images/index/otherworks/DxlibPongGame.webp",
        alt: "Dxlib Pong Gameのタイトル画面",
        genre: "2Dアクションゲーム",
        tech: "C++",
        period: "2025/05",
        member: 1,
        role: "企画・プログラム",
        description: "PongGameをC++で制作",
        point: "授業の課題に、AI対戦と2人対戦のモード選択を自分で追加。速度が上がる「ブーストショット」と、乱数で数秒後に消える偽物の玉を出す「フェイクショット」を実装した。",
        link: "https://note.com/ha_03ru_01/n/n612f7d9ff7b3?magazine_key=md93091202e8f",
        size: [1280, 725],
        en: {
            alt: "Dxlib Pong Game title screen",
            genre: "2D action game",
            role: "Design & programming",
            description: "Pong built with C++",
            point: "On top of the class assignment, I added a choice between playing against AI or another player, plus a speed-up \"boost shot\" and a \"fake shot\" that spawns decoy balls which vanish after a random few seconds.",
        },
    },
    {
        title: "〇×ゲーム",
        image: "images/index/otherworks/tic-tac-toe.webp",
        alt: "〇×ゲームのタイトル画面",
        genre: "2Dゲーム",
        tech: "C++",
        period: "2025/04",
        member: 1,
        role: "企画・プログラム",
        description: "自分の駒を3つ一直線に並べたら勝利",
        point: "C++ で、3×3の二次元配列で盤面を管理し、縦・横・斜めの勝利と引き分けを判定した。",
        link: "https://note.com/ha_03ru_01/n/n0cef8a71d489?magazine_key=md93091202e8f",
        size: [1280, 720],
        en: {
            title: "Tic-Tac-Toe",
            alt: "Tic-Tac-Toe title screen",
            genre: "2D game",
            role: "Design & programming",
            description: "Get three of your marks in a row to win",
            point: "In C++, the board is a 3x3 two-dimensional array, with checks for row, column and diagonal wins and for draws.",
        },
    },
    {
        title: "AIM MASTER",
        image: "images/index/otherworks/AIMMASTER.webp",
        alt: "AIM MASTERのタイトル画面",
        genre: "2Dゲーム",
        tech: "C++",
        period: "2025/04",
        member: 1,
        role: "企画・プログラム",
        description: "ランダムに出現する的を射抜け！",
        point: "C++ の関数とマウス入力を学びながら作った、最初期の作品。エラー文の読み解きには生成AIも活用した。",
        github: "https://github.com/haru2401game/AIM-MASTER",
        link: "https://note.com/ha_03ru_01/n/n756536be75a8?magazine_key=md93091202e8f",
        size: [1280, 717],
        en: {
            alt: "AIM MASTER title screen",
            genre: "2D game",
            role: "Design & programming",
            description: "Hit the targets that pop up at random!",
            point: "One of my very first games, made while learning C++ functions and mouse input. I used generative AI to help me understand error messages.",
        },
    },
];
