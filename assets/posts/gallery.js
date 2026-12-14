// IDs, handles and attachment order are from the original public posts. Dates are in Japan time.
// A still is the cover of the author's video. Prompts are examples written for this demo.
(() => {
  const posts = [
    {
      id:"2126976087666393545", user:"yufuinnomori_28", date:"2026-11-29", category:"学び", topic:"仕事・勉強",
      title:["漢字を解いて、","生き物を育てる"], position:"top",
      description:"子どもが漢字や計算の問題を解くと、難しさに応じてコインがもらえる学習アプリ。集めたコインでおやつを買い、生き物を育てられます。",
      prompt:"漢字の読みを四択で出して。正解したらコインが貯まって、ペットにおやつをあげられるようにして。",
      images:["コインでおやつを買える育成画面","漢字の読みを選ぶ四択問題","筆算で答える文章問題"]
    },
    {
      id:"2129581880970444800", user:"hornet_crown", date:"2026-12-06", category:"暮らし", topic:"暮らし", still:true,
      title:["車ごとの燃費を","グラフで比べる"], position:"center 35%",
      description:"以前のサービスから別のツールで取り出した給油記録を、Museで作った専用画面に移行。車の写真と一緒に、平均燃費と推移を見られます。",
      prompt:"この給油記録のCSVを車ごとに分けて、平均燃費と月ごとの変化が見える画面を作って。",
      images:["車ごとの写真と燃費の折れ線グラフ"]
    },
    {
      id:"2127718358074470849", user:"takuya33777", date:"2026-12-01", category:"仕事", topic:"仕事の効率化",
      title:["駅名を話して","交通費を記録"], position:"left center",
      description:"移動した区間を声で伝え、運賃の確認と表への記入をMuseに依頼。投稿の比較図では、左側にMuseで試した作業が載っています。",
      prompt:"今日の移動は新宿から渋谷まで。電車のIC運賃を調べて、日付、区間、金額の順で交通費の表に追記して。",
      images:["交通費の記録など、Museとdotsに頼んだ作業の比較図"]
    },
    {
      id:"2129941530307895560", user:"nananauno", date:"2026-12-07", category:"趣味", topic:"創作・発信", still:true,
      title:["LEDに映す表情を","ドット絵で試す"], position:"top",
      description:"16×16マスで表情を描き、LEDに映したときの見え方を試せるツールをMuseで作成。作ったパターンは配列としてコピーできます。",
      prompt:"16×16のドット絵を描ける画面を作って。横に小さなプレビューを置いて、点灯パターンもコピーできるようにして。",
      images:["目と口を描いた16×16の編集画面と点灯プレビュー"]
    },
    {
      id:"2131842319850852477", user:"mikantorobohon", date:"2026-12-13", category:"暮らし", topic:"買い物",
      title:["スープの価格と","たんぱく質を比較"], position:"center 22%",
      description:"たんぱく質がとれるスープを複数の店から探した例。投稿画像では、候補を先に知らせてから、在庫や価格、1食あたりのたんぱく質を確認しています。",
      prompt:"朝食用のスープを3つ探して、1食の値段とたんぱく質の量、在庫を表にして。注文はまだしないで。",
      images:["調査中のスープの候補と、これから確認する条件を伝える会話"]
    },
    {
      id:"2117550684128375037", user:"Kakiyu_naranja", date:"2026-11-03", category:"趣味", topic:"予定管理",
      title:["推しの公演、","申込から発券まで"], position:"center 18%",
      description:"公演の発表と申込開始をチェックし、当選メールが届いたらカレンダーに登録。入金や発券のタイミングも忘れないようにしています。",
      prompt:"この公演の公式サイトで先行受付の日程を調べて。申込期限と、当選した場合の入金期限を分けて教えて。",
      images:["先行受付の期間、座席の料金、申込条件をまとめた画面"]
    },
    {
      id:"2113517843807650018", user:"tetumemo", date:"2026-10-23", category:"仕事", topic:"創作・発信", still:true,
      title:["Instagramの分析を","レポートに"], position:"top",
      description:"自分のアカウントと関連アカウントを比較した投稿。分析内容に加えて、スマホで表がはみ出さないようにレポートのレイアウトも調整しています。",
      prompt:"自分のInstagram投稿をテーマ別に比較して、次に試す企画を3つ提案して。スマホで読みやすい幅にまとめて。",
      images:["Instagramの分析レポートと、スマホ表示を調整した報告"]
    },
    {
      id:"2112201588265582739", user:"JJEnglert", date:"2026-10-20", category:"学び", topic:"仕事・勉強",
      title:["資格の勉強に","抜き打ちクイズ"], position:"center",
      description:"資格試験の教材や練習問題をもとに、日中に不定期で小テストを出してもらう使い方。学習の進み具合も記録しています。",
      prompt:"この試験範囲から昼休みに四択問題を1問出して。答えたら解説して、間違えた分野を記録しておいて。",
      images:["教材に沿った英語の四択クイズと回答欄"]
    },
    {
      id:"2118765774034579808", user:"finkd", date:"2026-11-07", category:"暮らし", topic:"暮らし",
      title:["家の照明と音楽を","ひとつの画面に"], position:"center 11%",
      description:"マーク・ザッカーバーグ氏が紹介したMuseの「スペース」のひとつ。家で流している音楽と部屋の照明を、一画面にまとめた例です。",
      prompt:"リビングで使う音楽と照明の操作を一画面にまとめたい。今の機器で連携できるものを先に教えて。",
      images:["再生中の曲と照明の状態を一画面に並べたホーム操作パネル"]
    },
    {
      id:"2131055184998703475", user:"RGM_Nekosimeji", date:"2026-12-11", category:"学び", topic:"予定管理", still:true,
      title:["勉強時間も","立ち座りも管理"], position:"center 34%",
      description:"勉強時間を計るタイマーと、昇降デスクで立つ時間・座る時間を切り替えるタイマーをひとつの画面にまとめています。",
      prompt:"教科ごとに勉強時間を記録するタイマーを作って。同じ画面で、立つ時間と座る時間も30分ずつ計りたい。",
      images:["勉強用のストップウォッチと昇降デスク用タイマー"]
    },
    {
      id:"2102849190057357777", user:"kbrewFL", date:"2026-09-24", category:"趣味", topic:"創作・発信",
      title:["水上ライドの","濡れ具合を記録"], position:"top",
      description:"遊園地で乗った水上アトラクションを、どれだけ濡れたかで評価する記録アプリ。種類別やメーカー別の集計画面も用意しています。",
      prompt:"遊園地の水上ライドを記録したい。施設名と乗り物名、濡れ具合を水滴5つで入力して、種類別に集計できるようにして。",
      images:["水上ライドの体験数を示すホーム画面","濡れ具合を水滴で評価した一覧","種類別とメーカー別の集計","水上ライドを検索できるカタログ"]
    },
    {
      id:"2097570513107272175", user:"idobn", date:"2026-09-09", category:"仕事", topic:"仕事の効率化",
      title:["領収メールから","重複契約を発見"], position:"top",
      description:"半年分の請求・更新メールを確認し、会社で契約済みのサービスを個人でも払い続けていることに気づいた事例です。",
      prompt:"直近6か月の領収メールから毎月の支払いを一覧にして。重複していそうな契約には印を付けて、解約はせずに見せて。",
      images:["請求メールをもとに見直し候補の契約を挙げた会話"]
    },
    {
      id:"2114384724810707072", user:"28tkygb", date:"2026-10-26", category:"仕事", topic:"予定管理",
      title:["就活メールから","締切を整理"], position:"center 29%",
      description:"GmailとGoogleカレンダーをつなぎ、選考状況と毎朝のタスクを整理。画像では、再確認で見つかった日付の誤りや、本人が確認すべき点も示しています。",
      prompt:"応募先ごとに直近のメールを読み、提出期限と次の行動を一覧にして。メールだけでは分からないことは要確認にして。",
      images:["選考メールを再確認し、締切と確認事項を訂正した画面"]
    },
    {
      id:"2102824082370928806", user:"Goyal_Vivek", date:"2026-09-24", category:"暮らし", topic:"旅行の計画",
      title:["ホテルの料金を","予約先ごとに比較"], position:"center 24%",
      description:"同じホテルの公式サイトと予約サイトを調べ、料金とキャンセル条件を比較。最後に、どのプランを予約するかを本人に確認しています。",
      prompt:"同じ日程と部屋で、ホテル公式と予約サイト2社を比較して。税を含む総額、特典、無料キャンセルの期限を教えて。",
      images:["ホテルの予約先ごとの料金、特典、返金条件を並べた会話"]
    },
    {
      id:"2117094159815459186", user:"AiInove", date:"2026-11-02", category:"学び", topic:"仕事・勉強",
      title:["気になる話題を","ニュースで追う"], position:"center 68%",
      description:"投稿者が紹介した上司の使い方。関心のある話題を指定し、そのテーマのニュースを見出しと概要で追えるフィードにしています。",
      prompt:"電気自動車の新技術について、今朝のニュースを3本選んで。昨日までと何が変わったか、出典と一緒に教えて。",
      images:["関心のある技術ニュースの見出しと概要を表示したフィード"]
    },
    {
      id:"2129558295153402237", user:"uriuri_tm", date:"2026-12-06", category:"趣味", topic:"買い物",
      title:["漫画の買い忘れを","巻ごとにチェック"], position:"center 36%",
      description:"電子書籍の購入状況を作品ごとに整理。手元にある巻と抜けている巻を分け、最新刊まであと何冊かがすぐに分かるリストを作っています。",
      prompt:"この購入履歴を作品ごとにまとめて。途中で抜けている巻を先に、まだ買っていない最新刊を次に並べて。",
      images:["作品ごとの所持巻、抜けている巻、残りの冊数の一覧"]
    }
  ];

  const gallery = document.getElementById("x-gallery");
  const grid = gallery.querySelector(".gallery-grid");
  const template = document.getElementById("gallery-card");
  const filters = [...gallery.querySelectorAll(".gallery-filters button")];
  const pages = gallery.querySelector(".gallery-pages");
  const [prev, next] = pages.querySelectorAll("button");
  const pageSize = 4;
  let results = posts;
  let page = 0;

  function render() {
    const first = page * pageSize;
    const cards = results.slice(first, first + pageSize).map(post => {
      const card = template.content.firstElementChild.cloneNode(true);
      const image = card.querySelector("img");
      image.src = "assets/posts/" + post.id + "-preview.jpg";
      image.style.objectPosition = post.position;
      const media = card.querySelector(".gallery-media");
      media.textContent = post.still ? "動画より" : post.images.length + "枚";
      media.hidden = !post.still && post.images.length === 1;
      card.querySelector(".gallery-category").textContent = post.category;
      for (const phrase of post.title) {
        const line = document.createElement("span");
        line.textContent = phrase;
        card.querySelector("strong").append(line);
      }
      card.querySelector(".gallery-user span").textContent = "@" + post.user;
      card.addEventListener("click", () => show(post));
      return card;
    });
    grid.replaceChildren(...cards);
    const single = results.length <= pageSize;
    prev.hidden = next.hidden = single;
    pages.querySelector("span").textContent = single ? results.length + "件の投稿" :
      (first + 1) + "–" + (first + cards.length) + " / " + results.length + "件";
  }
  filters.forEach((button, i) => button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") return;
    filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    results = i === 0 ? posts : posts.filter(post => post.category === button.textContent);
    page = 0;
    render();
  }));
  function turn(direction) {
    const count = Math.ceil(results.length / pageSize);
    if (count <= 1) return;
    page = (page + direction + count) % count;
    render();
  }
  prev.addEventListener("click", () => turn(-1));
  next.addEventListener("click", () => turn(1));

  const viewer = document.getElementById("gallery-viewer");
  const scroll = viewer.querySelector(".post-scroll");
  const zoom = viewer.querySelector(".post-zoom");
  const photo = zoom.querySelector("img");
  const caption = viewer.querySelector("figcaption");
  const [back, forward] = caption.querySelectorAll("button");
  let active, index;
  function magnify(on) {
    viewer.classList.toggle("enlarged", on);
    zoom.setAttribute("aria-pressed", String(on));
    zoom.setAttribute("aria-label", on ? "画像を元の大きさに戻す" : "画像を拡大");
    scroll.scrollTop = 0;
  }
  function changeImage(step) {
    const count = active.images.length;
    index = (index + step + count) % count;
    photo.alt = active.images[index];
    photo.src = "assets/posts/" + active.id + "-" + (index + 1) + ".jpg";
    back.hidden = forward.hidden = count === 1;
    caption.querySelector("span").textContent = active.still ? "投稿動画のサムネイル" :
      count === 1 ? "投稿画像" : "投稿画像 " + (index + 1) + " / " + count;
    scroll.scrollTop = 0;
  }
  function show(post) {
    active = post;
    index = 0;
    const href = "https://x.com/" + post.user + "/status/" + post.id;
    viewer.querySelectorAll("a").forEach(link => link.href = href);
    viewer.querySelector(".post-source b").textContent = "@" + post.user;
    const date = viewer.querySelector("time");
    date.dateTime = post.date;
    date.textContent = post.date.replaceAll("-", ".");
    const title = post.title.join("");
    viewer.querySelector("#post-title").textContent = title;
    viewer.querySelector(".post-copy > p").textContent = post.description;
    viewer.querySelector(".xp-try p").textContent = post.prompt;
    const ask = viewer.querySelector("[data-consult]");
    ask.dataset.consult = post.topic;
    ask.dataset.draft = "「" + title + "」の事例を見ました。自分でも同じように使うにはどうすればいいですか？";
    magnify(false);
    changeImage(0);
    viewer.showModal();
  }
  back.addEventListener("click", () => changeImage(-1));
  forward.addEventListener("click", () => changeImage(1));
  zoom.addEventListener("click", () => magnify(!viewer.classList.contains("enlarged")));
  viewer.querySelector(".close-dialog").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener("keydown", e => {
    if (e.key === "Escape" && viewer.classList.contains("enlarged")) {
      e.preventDefault();
      magnify(false);
      return;
    }
    if (active.images.length <= 1 || !["ArrowLeft","ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    changeImage(e.key === "ArrowRight" ? 1 : -1);
  });
  viewer.addEventListener("cancel", e => {
    if (!viewer.classList.contains("enlarged")) return;
    e.preventDefault();
    magnify(false);
  });
  window.addEventListener("hashchange", () => { if (viewer.open) viewer.close(); });

  // A horizontal swipe changes the group or the photo without opening the card underneath.
  function swipe(element, advance) {
    let start, moved;
    element.addEventListener("pointerdown", e => {
      start = e.isPrimary && e.pointerType !== "mouse" ? e : null;
      moved = false;
    });
    element.addEventListener("pointercancel", () => { start = null; });
    element.addEventListener("pointerup", e => {
      if (!start || start.pointerId !== e.pointerId) return;
      const dx = e.clientX - start.clientX;
      const dy = e.clientY - start.clientY;
      start = null;
      if (Math.abs(dx) < 46 || Math.abs(dx) <= Math.abs(dy) * 1.5) return;
      moved = true;
      advance(dx < 0 ? 1 : -1);
    });
    element.addEventListener("click", e => {
      if (moved && e.detail) {
        e.stopPropagation();
        e.preventDefault();
      }
    }, true);
  }
  swipe(grid, turn);
  swipe(zoom, step => { if (active.images.length > 1) changeImage(step); });
  render();
})();
