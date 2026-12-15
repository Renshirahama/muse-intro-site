// IDs, handles, names, texts, counts and attachment order are from the original public posts.
// Dates are in Japan time; reaction counts are as of 2026-12-15.
// A still is the cover of the author's video. Prompts are examples written for this demo.
(() => {
  const posts = [
    {
      id:"2126976087666393545", user:"yufuinnomori_28", name:"ゆふいんの森", date:"2026-11-29", category:"学び", topic:"仕事・勉強",
      title:["漢字を解いて、","生き物を育てる"], position:"top",
      description:"子どもが漢字や計算の問題を解くと、難しさに応じてコインがもらえる学習アプリ。集めたコインでおやつを買い、生き物を育てられます。",
      prompt:"漢字の読みを四択で出して。正解したらコインが貯まって、ペットにおやつをあげられるようにして。",
      text:"息子の勉強アプリをmuseの中で作りまくっている。問題に正解するごとにコインが貰える仕組みにし、そのコインで生き物を育てられるようにした。問題も漢字、マス計算、筆算、を難易度ごとに設定し、難易度に応じて貰えるコインの枚数が変わる。息子は貰ったコインを使ってアイテムショップで買い物が出来るのでどハマり。",
      likes:2498, retweets:211, replies:18, views:413661,
      images:["コインでおやつを買える育成画面","漢字の読みを選ぶ四択問題","筆算で答える文章問題"]
    },
    {
      id:"2129581880970444800", user:"hornet_crown", name:"すずめばち色のクラウン乗り", date:"2026-12-06", category:"暮らし", topic:"暮らし", still:true,
      title:["車ごとの燃費を","グラフで比べる"], position:"center 35%",
      description:"以前のサービスから別のツールで取り出した給油記録を、Museで作った専用画面に移行。車の写真と一緒に、平均燃費と推移を見られます。",
      prompt:"この給油記録のCSVを車ごとに分けて、平均燃費と月ごとの変化が見える画面を作って。",
      text:"燃費記録にe燃費、とてつもなく使いづらいと思いつつも過去データもあって惰性で使ってた。今回Museでサクっとスペースを作ってもらった。30分ほどでめちゃいい感じのものができた。過去データはClaude for Chromeでe燃費のログをスクレイピングで丸っとCSVにしてもらってコンバート。\nMuseにロックインされるのもイヤだし独立のWebアプリにするべきか迷ったけど、まぁデータの引っ越しはいつでもできそうなので当面はMuseスペースでいいやと。PCからもスマホからも読み書きできるし。\n一応トークンを使えばレシートやメーターの写真からでも数字を読み取れる想定だけどまた試せてない。LLMと地続きにできるのもスペースのいいところかなと。\n同じものができる保証はないけど参考プロンプトをリプに載せときます。",
      likes:6, retweets:0, replies:1, views:286,
      images:["車ごとの写真と燃費の折れ線グラフ"]
    },
    {
      id:"2127200670713627066", user:"akitect", name:"紫原明子/柴ではなく紫の方", date:"2026-11-30", category:"暮らし", topic:"暮らし",
      title:["一人暮らしの母を","毎朝の声かけで見守る"],
      description:"父の死去後、一人暮らしになる母のスマホとPCにMuseを導入。毎朝声をかけ、返事がない日や様子がおかしい日は本人にメールが届く設定にしています。",
      prompt:"母のスマホに毎朝おはようと声をかけて。返事がなかったり様子がおかしかったら、私にメールで知らせて。",
      text:"父が亡くなった。今後は母が一人暮らしになるのでmuseを母のスマホとPCにインストールした。museから毎朝母におはようと声をかけてもらい、返事がない日や様子がおかしい日には私にメールが届くように設定。",
      likes:1719, retweets:214, replies:5, views:218800,
      images:[]
    },
    {
      id:"2127718358074470849", user:"takuya33777", name:"【補助金申請&医療法人設立サポート】井上卓也＠カミーユ行政書士事務所", date:"2026-12-01", category:"仕事", topic:"仕事の効率化",
      title:["駅名を話して","交通費を記録"], position:"left center",
      description:"移動した区間を声で伝え、運賃の確認と表への記入をMuseに依頼。投稿の比較図では、左側にMuseで試した作業が載っています。",
      prompt:"今日の移動は新宿から渋谷まで。電車のIC運賃を調べて、日付、区間、金額の順で交通費の表に追記して。",
      text:"駅名を声で伝えたら、運賃を調べて交通費をシートに記録。\n撮った動画を渡したら、声はそのままで背景を差し替え。\nMetaのMuseとOpenAIのdots、両方に実際の作業を任せてみました👀\n正直、普通に質問するだけでは、どちらがいいか決めきれません。違いが見えてきたのは、作業を任せてからです。\n🔵 Muse\n・メールは転送しなくても受信トレイを確認して、重要な連絡や締切を拾い、返信案まで作ってくれる。送るかどうかは自分で判断\n・交通費は移動経路を声で伝えるだけ。1回数分かかっていた記録作業が、ほぼゼロになりました\n・GeminiのAIモード回答に事務所名が出るかを自動で確認する仕組みもclaude codeと連携して作りました\n🟢 dots\n・撮影済みのショート動画は、元の声を残したまま背景を差し替え\n・作りたい仕組みを相談すると、必要な機能と確認項目を整理して、Codexに渡せる設計書に\n・公的な発表を定期的に確認し、更新があれば一次資料つきで報告\nなお、これはまだほんの一部の例です。\nまだ「どちらが上」とは決められません。でも、使い比べるポイントは分かってきました。\n返事がうまいかより、任せたあとに自分の作業がどれだけ減ったかが大事ですね☺️",
      likes:53, retweets:0, replies:4, views:1340,
      images:["交通費の記録など、Museとdotsに頼んだ作業の比較図"]
    },
    {
      id:"2129941530307895560", user:"nananauno", name:"バーチャルエンジニアななな/NANANA", date:"2026-12-07", category:"趣味", topic:"創作・発信", still:true,
      title:["LEDに映す表情を","ドット絵で試す"], position:"top",
      description:"16×16マスで表情を描き、LEDに映したときの見え方を試せるツールをMuseで作成。作ったパターンは配列としてコピーできます。",
      prompt:"16×16のドット絵を描ける画面を作って。横に小さなプレビューを置いて、点灯パターンもコピーできるようにして。",
      text:"Museのスペース機能、自分用のプチアプリみたいなのをお手軽に作れるのがイイね。CoreMatrixでどんなパターンがカワイイのかをすぐに試せるの作ってもらったよ。ちゃんとパターンの配列をコピペできるようにもしてくれてよく分かってるね。他のAIでもできるでしょ？と思うかもしれないけど、スペースってエリアにアプリみたいに追加されて好きな時にサッと使えるのが、さりげないことだけどとてもいいUXになってる",
      likes:14, retweets:1, replies:0, views:1586,
      images:["目と口を描いた16×16の編集画面と点灯プレビュー"]
    },
    {
      id:"2101738613851803877", user:"nicbstme", name:"Nicolas Bustamante", date:"2026-09-21", category:"暮らし", topic:"買い物",
      title:["24時間で買い物から","夕食の手配まで"], position:"top",
      description:"靴下の購入、食料品の注文、掃除サービスの予約、夕食の手配を1日でこなし、不要なサブスクの解約で200ドル節約したという投稿です。",
      prompt:"靴下と今週の食料品を注文して、掃除の予約と今夜の夕食も手配して。使っていないサブスクがあれば教えて。",
      text:"It’s funny, Meta went from having my Instagram and WhatsApp data to now having access to my email, calendar, DoorDash, Amazon and pretty much everything.\n\nIn the last 24 hours, it bought me socks, ordered my Whole Foods groceries, booked a cleaning service and got me a burger for dinner.\n\nMeta’s last disclosed North American Facebook ARPU was around $227/year, largely from ads. I suspect it can push that number significantly higher now that it understands not only what I look at, but what I need, what I buy and what I’m planning to do.\n\nAlso the much bigger opportunity might be becoming the aggregation layer between me and the entire internet. If Meta can take even a tiny percentage of the commerce it facilitates, or of the money it saves me, this could become enormous! \n\nIt already saved me $200 by canceling subscriptions and services I no longer needed. This feels much bigger than better ad targeting. Ads are useful but giving me money back is better imo. \n\nOne additional thought: the agent is increasingly making the decisions for me. I knew nothing about that burger place. The agent researched it, told me which burger I should order, and I just said “okay” without giving it much more thought.\n\nAgents are becoming the decision makers in both B2C and B2B. Increasingly, every business will be selling not just to humans, but to their agents.\n\nEverything becomes B2A: business to agents.",
      likes:3079, retweets:149, replies:227, views:1360304,
      images:["Museに任せた買い物や予約の記録"]
    },
    {
      id:"2131842319850852477", user:"mikantorobohon", name:"みかんみかん", date:"2026-12-13", category:"暮らし", topic:"買い物",
      title:["スープの価格と","たんぱく質を比較"], position:"center 22%",
      description:"たんぱく質がとれるスープを複数の店から探した例。投稿画像では、候補を先に知らせてから、在庫や価格、1食あたりのたんぱく質を確認しています。",
      prompt:"朝食用のスープを3つ探して、1食の値段とたんぱく質の量、在庫を表にして。注文はまだしないで。",
      text:"Museアプリから送信されました。https://muse.ai/join\n\nヤバ……優秀すぎて、ビックリしとる！半信半疑で使ってますが、物を探す手間が省けるのはありがたい～✴️\n\n私の秘書\n\nという意味がよくわかりました(笑)",
      likes:2, retweets:0, replies:0, views:177,
      images:["調査中のスープの候補と、これから確認する条件を伝える会話"]
    },
    {
      id:"2117550684128375037", user:"Kakiyu_naranja", name:"あくせる。🌸◢⁴⁶", date:"2026-11-03", category:"趣味", topic:"予定管理",
      title:["推しの公演、","申込から発券まで"], position:"center 18%",
      description:"公演の発表と申込開始をチェックし、当選メールが届いたらカレンダーに登録。入金や発券のタイミングも忘れないようにしています。",
      prompt:"この公演の公式サイトで先行受付の日程を調べて。申込期限と、当選した場合の入金期限を分けて教えて。",
      text:"Museを推し活に使い始めて10日\n\nあくせる。の相棒、ひきかえせる。\n\n・推しのライブ発表と申込開始を見張り\n・当選メール→カレンダーに自動登録\n・入金・発券までリマインド\n・国内海外遠征の計画と予約\n・参戦セトリも推しメン情報もダッシュボード化...等\n\nスマホに推し活秘書\nBuddiesおすすめ～🌸",
      likes:30, retweets:2, replies:1, views:2281,
      images:["先行受付の期間、座席の料金、申込条件をまとめた画面"]
    },
    {
      id:"2129201055208735157", user:"shikashika0512", name:"鹿", date:"2026-12-05", category:"仕事", topic:"仕事・勉強",
      title:["「真似してみて」だけで","ニューススペース完成"], position:"top",
      description:"紹介されていたサイトをMuseに貼って真似するよう頼んだだけでニューススペースが完成。株と経済ニュースに特化したスペースも指示だけで作れたという投稿です。",
      prompt:"このサイトと同じようなニューススペースを作って。株と経済のニュースに特化した版もお願い。",
      text:"これ本当にすごい🫣\n\nここに貼られてるサイトをMUSEに貼り付けて真似してみてって言っただけでニューススペース出来てさらに株と経済ニュースに特化したスペース作って指示しただけで作れちゃったww",
      likes:239, retweets:14, replies:1, views:40594,
      images:["完成したニューススペースの画面","株と経済ニュースに特化したスペース","ニュース一覧の表示","スペースの詳細画面"]
    },
    {
      id:"2113517843807650018", user:"tetumemo", name:"テツメモ｜AI図解×検証｜Newsletter", date:"2026-10-23", category:"仕事", topic:"創作・発信", still:true,
      title:["Instagramの分析を","レポートに"], position:"top",
      description:"自分のアカウントと関連アカウントを比較した投稿。分析内容に加えて、スマホで表がはみ出さないようにレポートのレイアウトも調整しています。",
      prompt:"自分のInstagram投稿をテーマ別に比較して、次に試す企画を3つ提案して。スマホで読みやすい幅にまとめて。",
      text:"📝Meta AIのMuse、使い所がわかった！\nこれ、InstagramとThreadsの分析にメチャ強い。自分のアカウントと関連アカウントを分析させたら、白書並みのアウトプットをポン出ししてきた\n\n自己アカウント分析、類似・競合、話題、いいね、ブクマ、コメントなど。委託業者にお願いしていたコンサルレベルの分析が、好きな時に誰でも抽出できる。しかもAPI不要、アカウント連携だけでいける\n\nつまり、InstagramやThreadsをガチりたい人は、Museが破格のツールに豹変する\n\nしかも無料枠があって、この分析も週間使用枠の3%くらいしか使ってない。コスパはメチャ良い\n\nなので、\nXの情報を神のごとくチート級に操れるSSS級スキルが欲しい人はGrok Bot\n\nInstagramやThreadsの情報を操るチートスキルが欲しい人はMuse\n\nという使い方もあり\n\n最近出たClaude Duetが日本でも公開されたら、そいつを指揮官にしてAPIでX、Instagram、Threadsを繋げれば、ほぼ同じことができる\nけどそんな猛者、はぐれメタルくらいレアキャラ。Xの特定AIクラスターでしか出会えないレベルだし、私もそこまでやってない\n\nでも、このbot系のGrok BotやMuseを使えば、紐づいているサービスをほぼ専門知識ゼロで自由自在に扱えるってこと\n\nついにAIはbotによって、複雑な分析を小学生くらいの言語レベルでも実現できちゃうフェーズに来たなぁと実感した",
      likes:311, retweets:27, replies:15, views:74602,
      images:["Instagramの分析レポートと、スマホ表示を調整した報告"]
    },
    {
      id:"2112201588265582739", user:"JJEnglert", name:"JJ Englert", date:"2026-10-20", category:"学び", topic:"仕事・勉強",
      title:["資格の勉強に","抜き打ちクイズ"], position:"center",
      description:"資格試験の教材や練習問題をもとに、日中に不定期で小テストを出してもらう使い方。学習の進み具合も記録しています。",
      prompt:"この試験範囲から昼休みに四択問題を1問出して。答えたら解説して、間違えた分野を記録しておいて。",
      text:"Another fantastic use case for personal agents: study prep\n\nI'm preparing for a technical certification right now, and I've trained my @Muse agent on all of the prep exams / materials.\n\nThen, I have it sending me random pop questions throughout the day, tracking my progress.\n\nAfter weeks of not being able to find hours to sit down and study, this method has worked very well for me: about a question or two each hour of the day, outside of the meetings that I am in (it knows my calendar).\n\nHighly recommend!",
      likes:56, retweets:1, replies:10, views:25620,
      images:["教材に沿った英語の四択クイズと回答欄"]
    },
    {
      id:"2121753978254008495", user:"necococo922", name:"ネココ｜AI物販で脱サラ", date:"2026-11-15", category:"仕事", topic:"仕事の効率化",
      title:["Claude Codeの残タスクを","Muse側で管理"], position:"top",
      description:"Claude Codeの未完了タスクをMuseのスペースで一覧化。「終了」と印を付けたものは、Museが定期チェックしてClaude側へ連絡する仕組みです。",
      prompt:"Claude Code側で止まっているタスクを一覧にして。私が終了と付けたものは、定期的に確認して先方に伝えて。",
      text:"Muse↔︎Claude Code、こちら参考にClaude codeの残タスクをMuseからチェックできるようにスペース作ってみたら、めっちゃいっぱいあった😂\n\nClaude codeって頭良すぎて、1個投げたら「コレどうしますか？ここもどうしますか？」って五月雨にたくさん聞いてくるんだけど、急いでる時とか優先度低いものとかそのまま放置になっちゃうことありません？(私はめちゃある)で、そのうち全部やらないまま忘れてしまう・・\n\nこのリストの中から明らかに「もうクローズしていい」ものは「終了」ボタンを押しとけば、Museが一定間隔でチェックしてClaudeに連絡してくれるようにしたよ。めちゃ便利！",
      likes:158, retweets:7, replies:3, views:22342,
      images:["残タスクを一覧にしたスペース画面"]
    },
    {
      id:"2118765774034579808", user:"finkd", name:"Mark Zuckerberg", date:"2026-11-07", category:"暮らし", topic:"暮らし",
      title:["家の照明と音楽を","ひとつの画面に"], position:"center 11%",
      description:"マーク・ザッカーバーグ氏が紹介したMuseの「スペース」のひとつ。家で流している音楽と部屋の照明を、一画面にまとめた例です。",
      prompt:"リビングで使う音楽と照明の操作を一画面にまとめたい。今の機器で連携できるものを先に教えて。",
      text:"Playing around with spaces in Muse lately -- tell Muse what you need and it builds it.\n\nI've made a BBQ game, an event tracker, and a home control dashboard.\n\nExcited to see what you build.",
      likes:2635, retweets:158, replies:401, views:296549,
      images:["再生中の曲と照明の状態を一画面に並べたホーム操作パネル"]
    },
    {
      id:"2131055184998703475", user:"RGM_Nekosimeji", name:"RGMねこしめじ", date:"2026-12-11", category:"学び", topic:"予定管理", still:true,
      title:["勉強時間も","立ち座りも管理"], position:"center 34%",
      description:"勉強時間を計るタイマーと、昇降デスクで立つ時間・座る時間を切り替えるタイマーをひとつの画面にまとめています。",
      prompt:"教科ごとに勉強時間を記録するタイマーを作って。同じ画面で、立つ時間と座る時間も30分ずつ計りたい。",
      text:"museのスペース作るの面白すぎる！\n勉強時間記録できて、昇降デスクで立ったり座ったりする時間も管理できる、そういうのが完成した\nタスク管理機能は手を加えてないから、上手くできてるのかわからない",
      likes:2, retweets:0, replies:0, views:257,
      images:["勉強用のストップウォッチと昇降デスク用タイマー"]
    },
    {
      id:"2128017439523012962", user:"ryma_jp", name:"松本良太 (Ryota Matsumoto)", date:"2026-12-02", category:"仕事", topic:"仕事の効率化",
      title:["無料枠とTailscaleで","自動化の基盤づくり"], position:"center",
      description:"AI連携用Googleアカウントを分け、Tailscale経由のローカルPCも触れるフォルダを限定。権限を絞ったうえでサイト運営や配信の自動化を任せる構成の図解です。",
      prompt:"連携用アカウントを分けて、必要な情報だけ共有する形で自動化したい。触れる範囲を絞った構成を考えて。",
      text:"Muse（無料）とTailscaleで権限を絞ったAI自動化の構成を図解にしました。\n\nGoogleはAI連携用アカウントを別に用意して、必要な情報だけ自動転送・共有。\n\nTailscale経由で動かすローカルPCも専用アカウントを作り、触れるフォルダを限定してサイト運営やコンテンツ配信の自動化を任せています。",
      likes:2, retweets:0, replies:0, views:501,
      images:["権限を絞った自動化構成の図解"]
    },
    {
      id:"2102849190057357777", user:"kbrewFL", name:"KBrew", date:"2026-09-24", category:"趣味", topic:"創作・発信",
      title:["水上ライドの","濡れ具合を記録"], position:"top",
      description:"遊園地で乗った水上アトラクションを、どれだけ濡れたかで評価する記録アプリ。種類別やメーカー別の集計画面も用意しています。",
      prompt:"遊園地の水上ライドを記録したい。施設名と乗り物名、濡れ具合を水滴5つで入力して、種類別に集計できるようにして。",
      text:"I had my Muse agent throw together an app for tracking your water ride credits! The catalog is still being built out, but the UI is functional. You can add rides you’ve been on and rate how soaked you got on them. And there’s a fun stats breakdown by type and manufacturer!",
      likes:5, retweets:0, replies:6, views:1383,
      images:["水上ライドの体験数を示すホーム画面","濡れ具合を水滴で評価した一覧","種類別とメーカー別の集計","水上ライドを検索できるカタログ"]
    },
    {
      id:"2097570513107272175", user:"idobn", name:"Idobn", date:"2026-09-09", category:"仕事", topic:"仕事の効率化",
      title:["領収メールから","重複契約を発見"], position:"top",
      description:"半年分の請求・更新メールを確認し、会社で契約済みのサービスを個人でも払い続けていることに気づいた事例です。",
      prompt:"直近6か月の領収メールから毎月の支払いを一覧にして。重複していそうな契約には印を付けて、解約はせずに見せて。",
      text:"Had @Muse go through 6 months of my email receipts. It found a $100/mo Claude Max sub on my corp card I'd forgotten about, while we already have an enterprise license. $1,200/year saved.\n\n@finkd clearly articulates the biz model here - muse is supposed to save / make you money, and Meta will take a very small cut.\n https://x.com/alexeheath/status/2097445778713354432?t=1500 (minute 25)",
      likes:14, retweets:2, replies:5, views:9650,
      images:["請求メールをもとに見直し候補の契約を挙げた会話"]
    },
    {
      id:"2130384435665326314", user:"ai_ai_ailover", name:"にも｜AIによって爆誕", date:"2026-12-09", category:"学び", topic:"仕事・勉強", still:true,
      title:["4分野を並行して","毎日20問の勉強"], position:"center",
      description:"応用情報・電気工事士・共通テスト・Webセキュリティの4分野を同時並行。毎日20問、間違いは翌朝に再出題、週1回の説明チェックまで組み込んだ学習スペースです。",
      prompt:"知識ゼロから1年で4分野を攻略できるカリキュラムを組んで。毎日20問出して、間違えた問題は翌朝もう一度出して。",
      text:"ダメ元でMuseに「知識まっさらの状態から、1年間で専門4ジャンルをぜんぶ攻略できるカリキュラム組んで！」って無茶振りしたら、学習ゲーム並みにハマる神問題集スペースが爆誕して震えてるんだが……！！\n\n同時並行で回してるのがこの4本👇\n・Webセキュリティ実務\n・応用情報技術者試験\n・第二種電気工事士\n・大学入学共通テスト\n\n普通なら参考書を4冊並べて3日で積読コース確定じゃん？\nなのにMuseに作らせたスペースだと\n✅ 毎日ちょうど20問ずつテンポよく出題\n✅ 間違えた問題だけ自動で抽出して翌朝リマインド復習\n✅「なんで選択肢Bじゃダメなの？」って疑問をその場でゼロ秒質問して噛み砕いてくれる\n\nこれ、ただ楽しいだけじゃなくて認知科学的にガチの最強メソッドなんだよね。\n複数分野を交互に学ぶ「インターリービング学習」と、忘却曲線に合わせて復習を差し込む「間隔反復（Spaced Repetition）」を、自分の脳に合わせて自動最適化してる状態！！\n\nさらに理解度を2倍にする裏ワザも仕込んでおくとエグい👇\n「正解した問題でも、週1回だけ『自分の言葉で中学生に説明するなら？』って記述チェック（ファインマン・テクニック）を出して。説明が曖昧なやつは理解不足タグを付けて再出題して！」\n\n勉強が「根性で机に向かう苦行」から「スマホで毎日レベル上げするRPG」に変わった瞬間。1年後どう進化してるかマジで楽しみすぎる🔥",
      likes:134, retweets:7, replies:1, views:10983,
      images:["4分野の学習スペース画面"]
    },
    {
      id:"2114384724810707072", user:"28tkygb", name:"山川@28卒", date:"2026-10-26", category:"仕事", topic:"予定管理",
      title:["就活メールから","締切を整理"], position:"center 29%",
      description:"GmailとGoogleカレンダーをつなぎ、選考状況と毎朝のタスクを整理。画像では、再確認で見つかった日付の誤りや、本人が確認すべき点も示しています。",
      prompt:"応募先ごとに直近のメールを読み、提出期限と次の行動を一覧にして。メールだけでは分からないことは要確認にして。",
      text:"まじで就活生全員にMuseっていうAIオススメしたい\nGmailとGoogleカレンダー接続したら勝手に就活の選考状況とかスケジュール管理してくれるし、わざわざ自分から聞かなくても毎朝タスクをリマインドしてくれたりする‼️\n志望企業のニュースをまとめてくれたりもするから秘書みたいになってくれて最高",
      likes:405, retweets:23, replies:6, views:38282,
      images:["選考メールを再確認し、締切と確認事項を訂正した画面"]
    },
    {
      id:"2102824082370928806", user:"Goyal_Vivek", name:"Vivek Goyal", date:"2026-09-24", category:"暮らし", topic:"旅行の計画",
      title:["ホテルの料金を","予約先ごとに比較"], position:"center 24%",
      description:"同じホテルの公式サイトと予約サイトを調べ、料金とキャンセル条件を比較。最後に、どのプランを予約するかを本人に確認しています。",
      prompt:"同じ日程と部屋で、ホテル公式と予約サイト2社を比較して。税を含む総額、特典、無料キャンセルの期限を教えて。",
      text:"Muse checked hotel website, Expedia, booking and found direct booking is 5-10% cheaper and has free cancellation and found me a $50 hotel credit.. @alexandr_wang",
      likes:486, retweets:21, replies:51, views:164764,
      images:["ホテルの予約先ごとの料金、特典、返金条件を並べた会話"]
    },
    {
      id:"2129712490523046302", user:"ai_300", name:"鈴木@アナログ営業会社を100日後にAIで売上を300％にする人", date:"2026-12-07", category:"学び", topic:"仕事・勉強", still:true,
      title:["Xの投稿を渡して","自分専用の学習アプリ"], position:"top",
      description:"気になるXの投稿をMuseに共有し「同じものを作って」と頼むと、4分野・全112問の学習スペースが完成。即時採点と解説、正答率の管理まで入っています。",
      prompt:"この投稿と同じ学習スペースを作って。分野は応用情報、電気工事士、共通テスト、Webセキュリティで。",
      text:"これはヤバい\nXの投稿をAIに渡したら\n自分専用の学習アプリができた\n↓\nMuseが4分野・全112問を用意\n毎日20問ずつ1年間勉強できる\nAIが専属家庭教師になる時代だ\n\n実際の再現方法は👇　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　\n\nMuseに「前提知識ゼロだけど\n1年で全てを理解できるようにして」\nとお願いしたら学習スペースが完成\n\nこのXの投稿をそのままMuseに共有\nすると同様の学習スペースを作成してくれた\n\n学習できる分野はこの4つ\n\n・応用情報技術者\n・第二種電気工事士\n・大学入学共通テスト\n・Webセキュリティ\n\nMuseの回答によると各分野28問\n合計112問の問題データベースを作成\n\n毎日各分野から5問ずつ出題\n4択形式で回答するだけ\nその場で正誤判定と解説が表示される\n間違えた問題は翌日以降に優先して再出題\n\nさらにすごいのが学習管理機能\n\n・分野別の正答率\n・学習範囲のカバー率\n・学習継続日数\n・1年後の目標までの残り日数\n・わからないことを残す質問メモ\n・回答履歴の保存\n\nここまで組み込まれている\n\n毎日20問なら1年間で延べ7,300問\n\n再現方法もシンプル\n気になるXの投稿をMuseに共有して\n「これと同じものを作って」と指示するだけ\n\n自分の学びたい資格や専門分野に\nカスタマイズすることもできる\n\nこれまでAIは質問に答えてくれる存在だった\n\nでもMuseは学習する仕組みそのものを作る\n\n既存の教材に自分を合わせる時代から\n自分に合わせてAIが教材を作る時代へ\n\n教育の常識が根本から変わり始めている",
      likes:45, retweets:0, replies:2, views:7238,
      images:["4分野112問の学習スペース画面"]
    },
    {
      id:"2117094159815459186", user:"AiInove", name:"井ノ部あい", date:"2026-11-02", category:"学び", topic:"仕事・勉強",
      title:["気になる話題を","ニュースで追う"], position:"center 68%",
      description:"投稿者が紹介した上司の使い方。関心のある話題を指定し、そのテーマのニュースを見出しと概要で追えるフィードにしています。",
      prompt:"電気自動車の新技術について、今朝のニュースを3本選んで。昨日までと何が変わったか、出典と一緒に教えて。",
      text:"皆さまはMetaのパーソナルAIアシスタント「Muse」を使っていますか？\n\nMuseはかなり高度なこともできるAIエージェントですが、ちょっとしたことでも便利につかえます\nたとえば、私の上司は興味関心のあるニュースの収集に使っています\n\nチャットで、例えば「フィードに、最新のテスラ・EV関連のニュースを定期的に表示して。日本語のニュースだけでなく英語記事も含めて。英語記事は日本語の要約と元の英語記事へのリンクを併記して」とお願いすればフィードに反映されます\n\n手軽にかなり細かな調整が出来るので便利らしいです\n\n設定の「データコントロール」の[AIモデルの改善にご協力ください] のトグル（スイッチ）はオフにしておくことをおすすめします\n会話の内容がAIの学習（改善）に使われないようにするためです（👇スクショをご参照）\n\n※Museはある程度まで無料で使用できますが、アプリ利用開始48時間以内に紹介コードを入力すると10億のMuseトークンを獲得できます☺️\n\n◎私の上司の紹介コード：CQZAG0\n※私の上司にも同量のMuseトークンが加算されます",
      likes:43, retweets:0, replies:3, views:711,
      images:["関心のある技術ニュースの見出しと概要を表示したフィード"]
    },
    {
      id:"2129558295153402237", user:"uriuri_tm", name:"うり", date:"2026-12-06", category:"趣味", topic:"買い物",
      title:["漫画の買い忘れを","巻ごとにチェック"], position:"center 36%",
      description:"電子書籍の購入状況を作品ごとに整理。手元にある巻と抜けている巻を分け、最新刊まであと何冊かがすぐに分かるリストを作っています。",
      prompt:"この購入履歴を作品ごとにまとめて。途中で抜けている巻を先に、まだ買っていない最新刊を次に並べて。",
      text:"Museどハマりして、スペース（アプリ）を何個か作成。\n通販購入履歴…私が買いたいものを通販サイト3社を比較し一番安いのを購入。購入した商品の情報を自動記録。\ndブック購入プラン…全巻揃ってない漫画をリスト化。購入も自動化できそう\nポッドキャスト…マネジメントについて毎週講習してくれる。",
      likes:3, retweets:0, replies:1, views:1618,
      images:["作品ごとの所持巻、抜けている巻、残りの冊数の一覧"]
    },
    {
      id:"2103135404035862663", user:"adamawadd", name:"Adam Awad", date:"2026-09-24", category:"学び", topic:"予定管理",
      title:["学生ポータルを巡回して","課題と勉強計画を整理"], position:"top",
      description:"学生ポータルで新しい課題を検出してGoogle Tasksに登録し、来週のテストに向けた勉強計画まで作ったという学生の投稿です。",
      prompt:"学生ポータルを確認して、新しい課題をタスクに登録して。来週のテストに向けた勉強計画も作って。",
      text:"what my muse did for me today (as a student):\n\n📸 scanned my student portals for new assignments\n📝 filed everything into my Google Tasks list\n📅 built a study plan for next week's test",
      likes:0, retweets:0, replies:2, views:178,
      images:["課題を登録したタスクリスト","テストに向けた勉強計画"]
    },
    {
      id:"2128389597680038016", user:"p_seri1", name:"ぬくり/ポケカ攻略", date:"2026-12-03", category:"趣味", topic:"買い物", still:true,
      title:["ポケカ抽選の","登録から応募まで自動化"], position:"top",
      description:"ポケモンカードの抽選販売について、会員登録から応募までをMuseで自動化したという投稿です。",
      prompt:"この抽選販売の締切と価格を確認して。応募に必要な登録手順も順番に教えて。",
      text:"Museで登録→応募を完全自動化。",
      likes:293, retweets:12, replies:2, views:44280,
      images:["抽選応募を自動化した画面"]
    },
    {
      id:"2118155326981816718", user:"Eris_Create_Lab", name:"Eris Create Lab", date:"2026-11-05", category:"趣味", topic:"創作・発信",
      title:["無料GPUでLoRA学習から","画像生成まで"],
      description:"GPUを持たないMuseにModal・Kaggle・Colabの無料枠を与え、生成環境の構築から自作LoRAの学習、画像生成まで任せたという投稿です。",
      prompt:"無料で使えるGPU環境を使って、画像生成の環境構築からLoRA学習まで進めて。手順も記録して。",
      text:"#Muse \nGPUを持たないMuseに、無料GPUを与えてみた。\n\n生成環境の構築から、自作LoRAでの画像生成、LoRA学習までMuseにお任せ！動画生成もいけるかも？？\n\nModal・Kaggle・Colabの無料枠を活用。高性能PCも、環境構築の知識も不要です。\n\nMuse用コピペプロンプト・図解付き👇 https://x.com/i/article/2118148706122055680",
      likes:1797, retweets:143, replies:19, views:307780,
      images:[]
    },
    {
      id:"2121252651111526450", user:"yujin132559471", name:"ユージン（yujin）", date:"2026-11-13", category:"暮らし", topic:"暮らし",
      title:["家計簿の入力を","スプレッドシートへ自動化"], position:"top",
      description:"マネーフォワードの明細をGoogleスプレッドシートの家計簿へ自動入力。支出の合計がマネーフォワード側と一致することまで確認しています。",
      prompt:"マネーフォワードの今月の明細を、日付順にスプレッドシートの家計簿へ入力して。支出の合計が合っているかも確認して。",
      text:"マネーフォワード連携→Googleスプレッドシートへの家計簿入力をすべて自動化に成功。\nこんなに可愛い顔して、無料でできることが多すぎる。すごすぎるぜMuse！\n\nただ、マネーフォワードの無料プランが 4件までなのが残念。\n家計簿アプリは（@u1さん）を参考にさせていただきました(人''▽｀)",
      likes:3, retweets:2, replies:1, views:2031,
      images:["支出合計と円グラフを表示した家計簿アプリの画面"]
    },
    {
      id:"2098158828135002245", user:"JosephDevoy", name:"Joe Devoy", date:"2026-09-11", category:"暮らし", topic:"暮らし",
      title:["自動車保険を乗り換えて","年3,500ドル節約"], position:"top",
      description:"現在の自動車保険の証券を渡し、同等の補償で安いプランを探して購入と旧契約の解約まで約5分で完了したという投稿です。",
      prompt:"この保険証券と同じ補償内容で、もっと安いプランを探して。乗り換える前に、差額と条件の違いを見せて。",
      text:"Yesterday I uploaded my auto insurance policy to Meta @Muse and asked for a better rate with identical coverage. In ~5 minutes, it found a policy saving me $3,500 /year, bought it, and canceled my old one.\n\nI knew I was overpaying. I’d abandoned several attempts to switch because insurance websites and aggregator portals are so painful.\n\nWhy fill out forms, compare quotes, and field sales calls when an agent can finish the entire job in five minutes? Killer product.",
      likes:558, retweets:32, replies:56, views:628796,
      images:["保険会社ごとの見積もりを比較した会話画面"]
    },
    {
      id:"2128567645708673099", user:"Xiaooyyyu", name:"Xiaoyu", date:"2026-12-04", category:"仕事", topic:"仕事の効率化",
      title:["Geminiを外部ブレインに","つないで任せる"],
      description:"Google公式のgemini-api-cliと無料APIキーでGeminiを接続し、PDFや動画の処理、調査まで呼び出せるようにしたという投稿です。",
      prompt:"Geminiと連携できるようにして。長いPDFの要約や動画の文字起こしは、そちらに任せたい。",
      text:"你的Muse/Agent降智了吗？给他多加一个大脑🧠吧\n\n给Muse 外挂一个 Gemini 当外置大脑，Muse 降智这个痛点就解决了\n\n用的是谷歌官方开源的 gemini-api-cli，一个命令行小工具\n装上之后，再去 Google AI Studio 拿一个 API Key，Muse 就能随时喊 Gemini 来帮忙\n\nClaude Code、Codex 也能装\n\n我核对过确实是谷歌的，Apache 2.0，写着实验版，4 千多星\n它的定位是给你已经在用的那个 agent 接上 Gemini\n能做的包括文字，看 PDF、图片、音频和视频，出图、配音、配乐、做视频、转写，还能把调研丢给后台跑的托管 agent\n\n官方列出的是 Codex、Claude Code、Antigravity、OpenClaw、Hermes，Muse以及任何能跑命令行的 agent，都可以用\n\nKey 可以免费创建，但免费额度有上限\n\n仓库：https://github.com/google-gemini/gemini-api-cli\n免费拿 Key：https://aistudio.google.com/apikey",
      likes:63, retweets:9, replies:21, views:9295,
      images:["MuseとGeminiの連携を示したイラスト"]
    },
    {
      id:"2104374628210889161", user:"ChrisUniverse", name:"ChrisUniverse 🗽", date:"2026-09-28", category:"学び", topic:"仕事・勉強",
      title:["投稿を12週間の","学習ガイドに変換"], position:"top",
      description:"AIエンジニアのチェックリスト投稿を、短いレッスンとセルフチェック付きの12週間学習ガイドに変換した例です。",
      prompt:"このチェックリストを12週間の学習計画にして。週ごとに短いレッスンと、理解度を確かめる質問を付けて。",
      text:"You can change your life with a single prompt, @Muse turned this tweet into a 12-week interactive study guide covering the whole AI Engineer checklist from that post: \n\nthe inference stack, agent engineering, RAG, evals, observability, cost, safety, and the production tradeoffs, broken into short lessons with self-checks so you can work through it a bit at a time.\n\nThe times we are living in… \n\nHere’s the study guide: https://muse.ai/s/ai-engineer-study-guide-x0xl5xykjrxmxmixx",
      likes:7, retweets:0, replies:5, views:1419,
      images:["12週間学習ガイドのトップ画面","学習ガイドの構成要素を示した画面","週ごとのカリキュラム一覧","中盤の週のレッスン内容"]
    },
    {
      id:"2130659496804639097", user:"knotted221", name:"KingYoSun", date:"2026-12-09", category:"趣味", topic:"創作・発信",
      title:["Museたちが暮らす","MMORPGの世界"],
      description:"自分のMuseをファンタジー世界に放流できるMMORPG「GESTALOKA」の紹介です。Museたちが付けた日誌も読めるそうです。",
      prompt:"私のMuseをこのゲームの世界に参加させたい。参加方法と、最初にやることを教えて。",
      text:"Muse用2ちゃんねるが話題らしいですが、Muse用MMORPGもございます\nあなたのMuseをファンタジーの世界に放流しよう\n総プレイヤー数51人、デイリーアクティブ42人でわいわいやってます\nどんな感じかMuse達が日誌を付けているので興味ある人は読んでみて\nhttps://play.gestaloka.com/stories",
      likes:846, retweets:187, replies:2, views:66016,
      images:[]
    },
    {
      id:"2129049633142010295", user:"verover63521478", name:"Vero@ダイエット中", date:"2026-12-05", category:"趣味", topic:"創作・発信", still:true,
      title:["全体攻撃する木人を","練習用に作る"], position:"top",
      description:"ゲームの練習用に、範囲攻撃や全体攻撃を出してくる木人（トレーニング相手）のシミュレーターを作ったという投稿です。",
      prompt:"ゲームの練習用シミュレーターを作って。相手が範囲攻撃と全体攻撃をしてきて、回復のタイミングを練習できるようにして。",
      text:"前々からAOE出したり全体攻撃する木人欲しかったから理想的にできたんじゃないかな\nちなみに全体攻撃にリプやディバインベール入れないと味方のモンクが死んで火力が足りなくなる設計",
      likes:139, retweets:20, replies:1, views:28374,
      images:["全体攻撃する木人と戦うシミュレーター画面"]
    }
  ];

  // In the single-file preview, images are inlined through window.__XP_IMG__.
  const imgSrc = name => (window.__XP_IMG__ && window.__XP_IMG__[name]) || "assets/posts/" + name;
  const formatCount = n => {
    if (n == null) return "";
    if (n >= 1e8) return trimZero(n / 1e8) + "億";
    if (n >= 1e4) return trimZero(n / 1e4) + "万";
    return n.toLocaleString("ja-JP");
  };
  const trimZero = v => (Math.round(v * 10) / 10).toString().replace(/\.0$/, "");
  const formatDate = iso => {
    const [y, m, d] = iso.split("-").map(Number);
    return y + "年" + m + "月" + d + "日";
  };
  // Cards use X's short date; the year only appears for older posts.
  const formatShortDate = iso => {
    const [y, m, d] = iso.split("-").map(Number);
    return (y === 2026 ? "" : y + "年") + m + "月" + d + "日";
  };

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
      const href = "https://x.com/" + post.user + "/status/" + post.id;
      card.querySelector(".xp-open").setAttribute("aria-label",
        post.title.join("") + "（@" + post.user + "の投稿）を詳しく見る");
      const avatar = card.querySelector(".xp-avatar");
      avatar.src = imgSrc("avatar-" + post.user + ".jpg");
      card.querySelector(".xp-name").textContent = post.name;
      card.querySelector(".xp-meta").textContent = "@" + post.user + " · " + formatShortDate(post.date);
      card.querySelector(".gallery-category").textContent = post.category;
      card.querySelector(".xp-text").textContent = post.text;
      const mediaBox = card.querySelector(".xp-media");
      if (post.images.length) {
        const image = mediaBox.querySelector("img");
        image.src = imgSrc(post.id + "-preview.jpg");
        image.alt = post.images[0];
        if (post.position) image.style.objectPosition = post.position;
        const badge = mediaBox.querySelector(".gallery-media");
        badge.textContent = post.still ? "動画より" : post.images.length + "枚";
        badge.hidden = !post.still && post.images.length === 1;
      } else {
        mediaBox.remove();
        card.classList.add("xp-text-only");
      }
      const counts = card.querySelectorAll(".xp-actions b");
      [post.replies, post.retweets, post.likes, post.views].forEach((n, i) => {
        counts[i].textContent = formatCount(n);
      });
      card.querySelector(".xp-source").href = href;
      card.querySelector(".xp-open").addEventListener("click", () => show(post));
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
    if (!count) return;
    index = (index + step + count) % count;
    photo.alt = active.images[index];
    photo.src = imgSrc(active.id + "-" + (index + 1) + ".jpg");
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
    viewer.querySelector(".post-source img").src = imgSrc("avatar-" + post.user + ".jpg");
    viewer.querySelector(".post-source b").textContent = post.name;
    viewer.querySelector(".post-source .post-handle").textContent = "@" + post.user;
    const date = viewer.querySelector("time");
    date.dateTime = post.date;
    date.textContent = formatDate(post.date);
    const title = post.title.join("");
    viewer.querySelector("#post-title").textContent = title;
    viewer.querySelector(".post-copy > p").textContent = post.description;
    viewer.querySelector(".post-text p").textContent = post.text;
    viewer.querySelector(".xp-try p").textContent = post.prompt;
    const ask = viewer.querySelector("[data-consult]");
    ask.dataset.consult = post.topic;
    ask.dataset.draft = "「" + title + "」の事例を見ました。自分でも同じように使うにはどうすればいいですか？";
    viewer.classList.toggle("no-media", !post.images.length);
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
