// IDs, handles, names, texts, counts and attachment order are from the original public posts.
// Dates are in Japan time; reaction counts are as of 2026-12-15.
// A still is the cover of the author's video. Prompts are examples written for this demo.
(() => {
  const posts = [
    {
      id:"2126976087666393545", user:"yufuinnomori_28", name:"ゆふいんの森", date:"2026-11-29", category:"学び", topic:"仕事・勉強",
      title:["漢字を解いて、", "生き物を育てる"], position:"center 0%",
      description:"問題を解くとコインがもらえ、おやつで生き物を育てられる学習アプリ。",
      prompt:"漢字の四択を出して、正解でコインが貯まるようにして。",
      text:"息子の勉強アプリをmuseの中で作りまくっている。問題に正解するごとにコインが貰える仕組みにし、そのコインで生き物を育てられるようにした。問題も漢字、マス計算、筆算、を難易度ごとに設定し、難易度に応じて貰えるコインの枚数が変わる。息子は貰ったコインを使ってアイテムショップで買い物が出来るのでどハマり。",
      likes:2498, retweets:211, replies:18, views:413661,
      images:["コインでおやつを買える育成画面", "漢字の読みを選ぶ四択問題", "筆算で答える文章問題"]
    },
    {
      id:"2129581880970444800", user:"hornet_crown", name:"すずめばち色のクラウン乗り", date:"2026-12-06", category:"暮らし", topic:"暮らし", still:true,
      title:["車ごとの燃費を", "グラフで比べる"], position:"center 21%",
      description:"給油記録を専用画面に移し、車の写真と平均燃費の推移を見られます。",
      prompt:"給油記録を車ごとに分け、燃費の変化が見える画面を作って。",
      text:"燃費記録にe燃費、とてつもなく使いづらいと思いつつも過去データもあって惰性で使ってた。今回Museでサクっとスペースを作ってもらった。30分ほどでめちゃいい感じのものができた。過去データはClaude for Chromeでe燃費のログをスクレイピングで丸っとCSVにしてもらってコンバート。\nMuseにロックインされるのもイヤだし独立のWebアプリにするべきか迷ったけど、まぁデータの引っ越しはいつでもできそうなので当面はMuseスペースでいいやと。PCからもスマホからも読み書きできるし。\n一応トークンを使えばレシートやメーターの写真からでも数字を読み取れる想定だけどまた試せてない。LLMと地続きにできるのもスペースのいいところかなと。\n同じものができる保証はないけど参考プロンプトをリプに載せときます。",
      likes:6, retweets:0, replies:1, views:286,
      images:["車ごとの写真と燃費の折れ線グラフ"]
    },
    {
      id:"2127200670713627066", user:"akitect", name:"紫原明子/柴ではなく紫の方", date:"2026-11-30", category:"暮らし", topic:"暮らし", cover:true, coverLabel:"毎朝の見守り",
      title:["一人暮らしの母を", "毎朝の声かけで見守る"],
      description:"一人暮らしの母に毎朝声をかけ、返事がない日は本人にメールで知らせる見守り。",
      prompt:"母に毎朝声をかけて、返事がなければ私にメールで知らせて。",
      text:"父が亡くなった。今後は母が一人暮らしになるのでmuseを母のスマホとPCにインストールした。museから毎朝母におはようと声をかけてもらい、返事がない日や様子がおかしい日には私にメールが届くように設定。",
      likes:1719, retweets:214, replies:5, views:218800,
      images:[]
    },
    {
      id:"2127718358074470849", user:"takuya33777", name:"【補助金申請&医療法人設立サポート】井上卓也＠カミーユ行政書士事務所", date:"2026-12-01", category:"仕事", topic:"仕事の効率化",
      title:["駅名を話して", "交通費を記録"], position:"center 50%",
      description:"移動区間を声で伝えると、運賃を調べて交通費の表に記録してくれます。",
      prompt:"新宿から渋谷までのIC運賃を調べて、交通費の表に追記して。",
      text:"駅名を声で伝えたら、運賃を調べて交通費をシートに記録。\n撮った動画を渡したら、声はそのままで背景を差し替え。\nMetaのMuseとOpenAIのdots、両方に実際の作業を任せてみました👀\n正直、普通に質問するだけでは、どちらがいいか決めきれません。違いが見えてきたのは、作業を任せてからです。\n🔵 Muse\n・メールは転送しなくても受信トレイを確認して、重要な連絡や締切を拾い、返信案まで作ってくれる。送るかどうかは自分で判断\n・交通費は移動経路を声で伝えるだけ。1回数分かかっていた記録作業が、ほぼゼロになりました\n・GeminiのAIモード回答に事務所名が出るかを自動で確認する仕組みもclaude codeと連携して作りました\n🟢 dots\n・撮影済みのショート動画は、元の声を残したまま背景を差し替え\n・作りたい仕組みを相談すると、必要な機能と確認項目を整理して、Codexに渡せる設計書に\n・公的な発表を定期的に確認し、更新があれば一次資料つきで報告\nなお、これはまだほんの一部の例です。\nまだ「どちらが上」とは決められません。でも、使い比べるポイントは分かってきました。\n返事がうまいかより、任せたあとに自分の作業がどれだけ減ったかが大事ですね☺️",
      likes:53, retweets:0, replies:4, views:1340,
      images:["交通費の記録など、Museとdotsに頼んだ作業の比較図"]
    },
    {
      id:"2129941530307895560", user:"nananauno", name:"バーチャルエンジニアななな/NANANA", date:"2026-12-07", category:"趣味", topic:"創作・発信", still:true,
      title:["LEDに映す表情を", "ドット絵で試す"], position:"center 4%",
      description:"16×16のドット絵で表情を描き、LEDでの見え方を試せるツールです。",
      prompt:"ドット絵を描ける画面と、点灯プレビューを作って。",
      text:"Museのスペース機能、自分用のプチアプリみたいなのをお手軽に作れるのがイイね。CoreMatrixでどんなパターンがカワイイのかをすぐに試せるの作ってもらったよ。ちゃんとパターンの配列をコピペできるようにもしてくれてよく分かってるね。他のAIでもできるでしょ？と思うかもしれないけど、スペースってエリアにアプリみたいに追加されて好きな時にサッと使えるのが、さりげないことだけどとてもいいUXになってる",
      likes:14, retweets:1, replies:0, views:1586,
      images:["目と口を描いた16×16の編集画面と点灯プレビュー"]
    },
    {
      id:"2101738613851803877", user:"nicbstme", name:"Nicolas Bustamante", date:"2026-09-21", category:"暮らし", topic:"買い物",
      title:["24時間で買い物から", "夕食の手配まで"], position:"center 12%",
      description:"買い物、掃除の予約、夕食の手配を1日でこなし、解約で200ドル節約。",
      prompt:"食料品と夕食、掃除を手配して。不要なサブスクも教えて。",
      text:"It’s funny, Meta went from having my Instagram and WhatsApp data to now having access to my email, calendar, DoorDash, Amazon and pretty much everything.\n\nIn the last 24 hours, it bought me socks, ordered my Whole Foods groceries, booked a cleaning service and got me a burger for dinner.\n\nMeta’s last disclosed North American Facebook ARPU was around $227/year, largely from ads. I suspect it can push that number significantly higher now that it understands not only what I look at, but what I need, what I buy and what I’m planning to do.\n\nAlso the much bigger opportunity might be becoming the aggregation layer between me and the entire internet. If Meta can take even a tiny percentage of the commerce it facilitates, or of the money it saves me, this could become enormous! \n\nIt already saved me $200 by canceling subscriptions and services I no longer needed. This feels much bigger than better ad targeting. Ads are useful but giving me money back is better imo. \n\nOne additional thought: the agent is increasingly making the decisions for me. I knew nothing about that burger place. The agent researched it, told me which burger I should order, and I just said “okay” without giving it much more thought.\n\nAgents are becoming the decision makers in both B2C and B2B. Increasingly, every business will be selling not just to humans, but to their agents.\n\nEverything becomes B2A: business to agents.",
      likes:3079, retweets:149, replies:227, views:1360304,
      images:["Museに任せた買い物や予約の記録"]
    },
    {
      id:"2131842319850852477", user:"mikantorobohon", name:"みかんみかん", date:"2026-12-13", category:"暮らし", topic:"買い物",
      title:["スープの価格と", "たんぱく質を比較"], position:"center 67%",
      description:"たんぱく質がとれるスープを複数店から探し、価格と量を比較しています。",
      prompt:"スープを3つ探して、値段とたんぱく質、在庫を表にして。",
      text:"Museアプリから送信されました。https://muse.ai/join\n\nヤバ……優秀すぎて、ビックリしとる！半信半疑で使ってますが、物を探す手間が省けるのはありがたい～✴️\n\n私の秘書\n\nという意味がよくわかりました(笑)",
      likes:2, retweets:0, replies:0, views:177,
      images:["調査中のスープの候補と、これから確認する条件を伝える会話"]
    },
    {
      id:"2117550684128375037", user:"Kakiyu_naranja", name:"あくせる。🌸◢⁴⁶", date:"2026-11-03", category:"趣味", topic:"予定管理",
      title:["推しの公演、", "申込から発券まで"], position:"center 31%",
      description:"公演の申込開始をチェックし、当選後は入金・発券まで忘れず管理。",
      prompt:"先行受付の日程と、申込・入金の期限を分けて教えて。",
      text:"Museを推し活に使い始めて10日\n\nあくせる。の相棒、ひきかえせる。\n\n・推しのライブ発表と申込開始を見張り\n・当選メール→カレンダーに自動登録\n・入金・発券までリマインド\n・国内海外遠征の計画と予約\n・参戦セトリも推しメン情報もダッシュボード化...等\n\nスマホに推し活秘書\nBuddiesおすすめ～🌸",
      likes:30, retweets:2, replies:1, views:2281,
      images:["先行受付の期間、座席の料金、申込条件をまとめた画面"]
    },
    {
      id:"2129201055208735157", user:"shikashika0512", name:"鹿", date:"2026-12-05", category:"仕事", topic:"仕事・勉強", coverImage:2,
      title:["「真似してみて」だけで", "ニューススペース完成"], position:"center 7%",
      description:"紹介サイトを貼って「真似して」と頼むだけで、ニューススペースが完成。",
      prompt:"同じようなニューススペースを作って。株・経済版も。",
      text:"これ本当にすごい🫣\n\nここに貼られてるサイトをMUSEに貼り付けて真似してみてって言っただけでニューススペース出来てさらに株と経済ニュースに特化したスペース作って指示しただけで作れちゃったww",
      likes:239, retweets:14, replies:1, views:40594,
      images:["完成したニューススペースの画面", "株と経済ニュースに特化したスペース", "ニュース一覧の表示", "スペースの詳細画面"]
    },
    {
      id:"2113517843807650018", user:"tetumemo", name:"テツメモ｜AI図解×検証｜Newsletter", date:"2026-10-23", category:"仕事", topic:"創作・発信", still:true,
      title:["Instagramの分析を", "レポートに"], position:"center 20%",
      description:"Instagramのアカウント同士を比較し、スマホでも読みやすいレポートに。",
      prompt:"投稿をテーマ別に比較して、次に試す企画を3つ提案して。",
      text:"📝Meta AIのMuse、使い所がわかった！\nこれ、InstagramとThreadsの分析にメチャ強い。自分のアカウントと関連アカウントを分析させたら、白書並みのアウトプットをポン出ししてきた\n\n自己アカウント分析、類似・競合、話題、いいね、ブクマ、コメントなど。委託業者にお願いしていたコンサルレベルの分析が、好きな時に誰でも抽出できる。しかもAPI不要、アカウント連携だけでいける\n\nつまり、InstagramやThreadsをガチりたい人は、Museが破格のツールに豹変する\n\nしかも無料枠があって、この分析も週間使用枠の3%くらいしか使ってない。コスパはメチャ良い\n\nなので、\nXの情報を神のごとくチート級に操れるSSS級スキルが欲しい人はGrok Bot\n\nInstagramやThreadsの情報を操るチートスキルが欲しい人はMuse\n\nという使い方もあり\n\n最近出たClaude Duetが日本でも公開されたら、そいつを指揮官にしてAPIでX、Instagram、Threadsを繋げれば、ほぼ同じことができる\nけどそんな猛者、はぐれメタルくらいレアキャラ。Xの特定AIクラスターでしか出会えないレベルだし、私もそこまでやってない\n\nでも、このbot系のGrok BotやMuseを使えば、紐づいているサービスをほぼ専門知識ゼロで自由自在に扱えるってこと\n\nついにAIはbotによって、複雑な分析を小学生くらいの言語レベルでも実現できちゃうフェーズに来たなぁと実感した",
      likes:311, retweets:27, replies:15, views:74602,
      images:["Instagramの分析レポートと、スマホ表示を調整した報告"]
    },
    {
      id:"2112201588265582739", user:"JJEnglert", name:"JJ Englert", date:"2026-10-20", category:"学び", topic:"仕事・勉強",
      title:["資格の勉強に", "抜き打ちクイズ"], position:"center 50%",
      description:"教材をもとに日中ランダムで小テストを出し、進み具合も記録します。",
      prompt:"昼休みに四択を1問出して、間違えた分野を記録しておいて。",
      text:"Another fantastic use case for personal agents: study prep\n\nI'm preparing for a technical certification right now, and I've trained my @Muse agent on all of the prep exams / materials.\n\nThen, I have it sending me random pop questions throughout the day, tracking my progress.\n\nAfter weeks of not being able to find hours to sit down and study, this method has worked very well for me: about a question or two each hour of the day, outside of the meetings that I am in (it knows my calendar).\n\nHighly recommend!",
      likes:56, retweets:1, replies:10, views:25620,
      images:["教材に沿った英語の四択クイズと回答欄"]
    },
    {
      id:"2121753978254008495", user:"necococo922", name:"ネココ｜AI物販で脱サラ", date:"2026-11-15", category:"仕事", topic:"仕事の効率化",
      title:["Claude Codeの", "残タスクを管理"], position:"center 0%",
      description:"Claude Codeの残タスクを一覧化し、終了分は定期チェックで連絡。",
      prompt:"止まっているタスクを一覧にして、終了分は先方に伝えて。",
      text:"Muse↔︎Claude Code、こちら参考にClaude codeの残タスクをMuseからチェックできるようにスペース作ってみたら、めっちゃいっぱいあった😂\n\nClaude codeって頭良すぎて、1個投げたら「コレどうしますか？ここもどうしますか？」って五月雨にたくさん聞いてくるんだけど、急いでる時とか優先度低いものとかそのまま放置になっちゃうことありません？(私はめちゃある)で、そのうち全部やらないまま忘れてしまう・・\n\nこのリストの中から明らかに「もうクローズしていい」ものは「終了」ボタンを押しとけば、Museが一定間隔でチェックしてClaudeに連絡してくれるようにしたよ。めちゃ便利！",
      likes:158, retweets:7, replies:3, views:22342,
      images:["残タスクを一覧にしたスペース画面"]
    },
    {
      id:"2118765774034579808", user:"finkd", name:"Mark Zuckerberg", date:"2026-11-07", category:"暮らし", topic:"暮らし",
      title:["家の照明と音楽を", "ひとつの画面に"], position:"center 12%",
      description:"ザッカーバーグ氏が紹介した、音楽と照明を一画面にまとめた操作パネル。",
      prompt:"音楽と照明を一画面で操作したい。連携できる機器を教えて。",
      text:"Playing around with spaces in Muse lately -- tell Muse what you need and it builds it.\n\nI've made a BBQ game, an event tracker, and a home control dashboard.\n\nExcited to see what you build.",
      likes:2635, retweets:158, replies:401, views:296549,
      images:["再生中の曲と照明の状態を一画面に並べたホーム操作パネル"]
    },
    {
      id:"2131055184998703475", user:"RGM_Nekosimeji", name:"RGMねこしめじ", date:"2026-12-11", category:"学び", topic:"予定管理", still:true,
      title:["勉強時間も", "立ち座りも管理"], position:"center 36%",
      description:"勉強タイマーと、昇降デスクの立ち座りタイマーを一画面にまとめています。",
      prompt:"教科ごとの勉強タイマーと、立ち座り30分タイマーを作って。",
      text:"museのスペース作るの面白すぎる！\n勉強時間記録できて、昇降デスクで立ったり座ったりする時間も管理できる、そういうのが完成した\nタスク管理機能は手を加えてないから、上手くできてるのかわからない",
      likes:2, retweets:0, replies:0, views:257,
      images:["勉強用のストップウォッチと昇降デスク用タイマー"]
    },
    {
      id:"2128017439523012962", user:"ryma_jp", name:"松本良太 (Ryota Matsumoto)", date:"2026-12-02", category:"仕事", topic:"仕事の効率化",
      title:["無料枠とTailscaleで", "自動化の基盤づくり"], position:"center 50%",
      description:"連携用アカウントを分け、触れる範囲を絞って自動化を任せる構成の図解。",
      prompt:"触れる範囲を絞った自動化の構成を考えて。",
      text:"Muse（無料）とTailscaleで権限を絞ったAI自動化の構成を図解にしました。\n\nGoogleはAI連携用アカウントを別に用意して、必要な情報だけ自動転送・共有。\n\nTailscale経由で動かすローカルPCも専用アカウントを作り、触れるフォルダを限定してサイト運営やコンテンツ配信の自動化を任せています。",
      likes:2, retweets:0, replies:0, views:501,
      images:["権限を絞った自動化構成の図解"]
    },
    {
      id:"2102849190057357777", user:"kbrewFL", name:"KBrew", date:"2026-09-24", category:"趣味", topic:"創作・発信",
      title:["水上ライドの", "濡れ具合を記録"], position:"center 8%",
      description:"水上ライドを「どれだけ濡れたか」で評価し、種類別に集計できる記録アプリ。",
      prompt:"水上ライドの濡れ具合を水滴で記録し、種類別に集計して。",
      text:"I had my Muse agent throw together an app for tracking your water ride credits! The catalog is still being built out, but the UI is functional. You can add rides you’ve been on and rate how soaked you got on them. And there’s a fun stats breakdown by type and manufacturer!",
      likes:5, retweets:0, replies:6, views:1383,
      images:["水上ライドの体験数を示すホーム画面", "濡れ具合を水滴で評価した一覧", "種類別とメーカー別の集計", "水上ライドを検索できるカタログ"]
    },
    {
      id:"2097570513107272175", user:"idobn", name:"Idobn", date:"2026-09-09", category:"仕事", topic:"仕事の効率化",
      title:["領収メールから", "重複契約を発見"], position:"center 29%",
      description:"半年分の請求メールから、会社と重複して払っていた契約を発見した事例。",
      prompt:"領収メールから支払いを一覧にして、重複に印を付けて。",
      text:"Had @Muse go through 6 months of my email receipts. It found a $100/mo Claude Max sub on my corp card I'd forgotten about, while we already have an enterprise license. $1,200/year saved.\n\n@finkd clearly articulates the biz model here - muse is supposed to save / make you money, and Meta will take a very small cut.\n https://x.com/alexeheath/status/2097445778713354432?t=1500 (minute 25)",
      likes:14, retweets:2, replies:5, views:9650,
      images:["請求メールをもとに見直し候補の契約を挙げた会話"]
    },
    {
      id:"2130384435665326314", user:"ai_ai_ailover", name:"にも｜AIによって爆誕", date:"2026-12-09", category:"学び", topic:"仕事・勉強", still:true,
      title:["4分野を並行して", "毎日20問の勉強"], position:"center 50%",
      description:"4分野を並行し、毎日20問と翌朝の再出題まで組み込んだ学習スペース。",
      prompt:"4分野を毎日20問、間違いは翌朝再出題する計画を組んで。",
      text:"ダメ元でMuseに「知識まっさらの状態から、1年間で専門4ジャンルをぜんぶ攻略できるカリキュラム組んで！」って無茶振りしたら、学習ゲーム並みにハマる神問題集スペースが爆誕して震えてるんだが……！！\n\n同時並行で回してるのがこの4本👇\n・Webセキュリティ実務\n・応用情報技術者試験\n・第二種電気工事士\n・大学入学共通テスト\n\n普通なら参考書を4冊並べて3日で積読コース確定じゃん？\nなのにMuseに作らせたスペースだと\n✅ 毎日ちょうど20問ずつテンポよく出題\n✅ 間違えた問題だけ自動で抽出して翌朝リマインド復習\n✅「なんで選択肢Bじゃダメなの？」って疑問をその場でゼロ秒質問して噛み砕いてくれる\n\nこれ、ただ楽しいだけじゃなくて認知科学的にガチの最強メソッドなんだよね。\n複数分野を交互に学ぶ「インターリービング学習」と、忘却曲線に合わせて復習を差し込む「間隔反復（Spaced Repetition）」を、自分の脳に合わせて自動最適化してる状態！！\n\nさらに理解度を2倍にする裏ワザも仕込んでおくとエグい👇\n「正解した問題でも、週1回だけ『自分の言葉で中学生に説明するなら？』って記述チェック（ファインマン・テクニック）を出して。説明が曖昧なやつは理解不足タグを付けて再出題して！」\n\n勉強が「根性で机に向かう苦行」から「スマホで毎日レベル上げするRPG」に変わった瞬間。1年後どう進化してるかマジで楽しみすぎる🔥",
      likes:134, retweets:7, replies:1, views:10983,
      images:["4分野の学習スペース画面"]
    },
    {
      id:"2114384724810707072", user:"28tkygb", name:"山川@28卒", date:"2026-10-26", category:"仕事", topic:"予定管理", cover:true, coverLabel:"締切の整理",
      title:["就活メールから", "締切を整理"],
      description:"選考メールとカレンダーをつなぎ、締切と次の行動を毎朝整理しています。",
      prompt:"応募先ごとに締切と次の行動を一覧にし、不明点は要確認に。",
      text:"まじで就活生全員にMuseっていうAIオススメしたい\nGmailとGoogleカレンダー接続したら勝手に就活の選考状況とかスケジュール管理してくれるし、わざわざ自分から聞かなくても毎朝タスクをリマインドしてくれたりする‼️\n志望企業のニュースをまとめてくれたりもするから秘書みたいになってくれて最高",
      likes:405, retweets:23, replies:6, views:38282,
      images:["選考メールを再確認し、締切と確認事項を訂正した画面"]
    },
    {
      id:"2102824082370928806", user:"Goyal_Vivek", name:"Vivek Goyal", date:"2026-09-24", category:"暮らし", topic:"旅行の計画",
      title:["ホテルの料金を", "予約先ごとに比較"], position:"center 21%",
      description:"ホテル公式と予約サイトの料金・キャンセル条件を比較し、予約前に確認。",
      prompt:"ホテル公式と予約サイトで、総額とキャンセル期限を比較して。",
      text:"Muse checked hotel website, Expedia, booking and found direct booking is 5-10% cheaper and has free cancellation and found me a $50 hotel credit.. @alexandr_wang",
      likes:486, retweets:21, replies:51, views:164764,
      images:["ホテルの予約先ごとの料金、特典、返金条件を並べた会話"]
    },
    {
      id:"2129712490523046302", user:"ai_300", name:"鈴木@アナログ営業会社を100日後にAIで売上を300％にする人", date:"2026-12-07", category:"学び", topic:"仕事・勉強", still:true,
      title:["Xの投稿を渡して", "自分専用の学習アプリ"], position:"center 7%",
      description:"Xの投稿を渡して「同じものを作って」と頼み、112問の学習スペースが完成。",
      prompt:"この投稿と同じ学習スペースを、4分野・112問で作って。",
      text:"これはヤバい\nXの投稿をAIに渡したら\n自分専用の学習アプリができた\n↓\nMuseが4分野・全112問を用意\n毎日20問ずつ1年間勉強できる\nAIが専属家庭教師になる時代だ\n\n実際の再現方法は👇　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　\n\nMuseに「前提知識ゼロだけど\n1年で全てを理解できるようにして」\nとお願いしたら学習スペースが完成\n\nこのXの投稿をそのままMuseに共有\nすると同様の学習スペースを作成してくれた\n\n学習できる分野はこの4つ\n\n・応用情報技術者\n・第二種電気工事士\n・大学入学共通テスト\n・Webセキュリティ\n\nMuseの回答によると各分野28問\n合計112問の問題データベースを作成\n\n毎日各分野から5問ずつ出題\n4択形式で回答するだけ\nその場で正誤判定と解説が表示される\n間違えた問題は翌日以降に優先して再出題\n\nさらにすごいのが学習管理機能\n\n・分野別の正答率\n・学習範囲のカバー率\n・学習継続日数\n・1年後の目標までの残り日数\n・わからないことを残す質問メモ\n・回答履歴の保存\n\nここまで組み込まれている\n\n毎日20問なら1年間で延べ7,300問\n\n再現方法もシンプル\n気になるXの投稿をMuseに共有して\n「これと同じものを作って」と指示するだけ\n\n自分の学びたい資格や専門分野に\nカスタマイズすることもできる\n\nこれまでAIは質問に答えてくれる存在だった\n\nでもMuseは学習する仕組みそのものを作る\n\n既存の教材に自分を合わせる時代から\n自分に合わせてAIが教材を作る時代へ\n\n教育の常識が根本から変わり始めている",
      likes:45, retweets:0, replies:2, views:7238,
      images:["4分野112問の学習スペース画面"]
    },
    {
      id:"2117094159815459186", user:"AiInove", name:"井ノ部あい", date:"2026-11-02", category:"学び", topic:"仕事・勉強",
      title:["気になる話題を", "ニュースで追う"], position:"center 50%",
      description:"関心のある話題を指定し、ニュースを見出しと概要で追えるフィードに。",
      prompt:"今朝のニュースを3本選び、昨日との変化を出典付きで教えて。",
      text:"皆さまはMetaのパーソナルAIアシスタント「Muse」を使っていますか？\n\nMuseはかなり高度なこともできるAIエージェントですが、ちょっとしたことでも便利につかえます\nたとえば、私の上司は興味関心のあるニュースの収集に使っています\n\nチャットで、例えば「フィードに、最新のテスラ・EV関連のニュースを定期的に表示して。日本語のニュースだけでなく英語記事も含めて。英語記事は日本語の要約と元の英語記事へのリンクを併記して」とお願いすればフィードに反映されます\n\n手軽にかなり細かな調整が出来るので便利らしいです\n\n設定の「データコントロール」の[AIモデルの改善にご協力ください] のトグル（スイッチ）はオフにしておくことをおすすめします\n会話の内容がAIの学習（改善）に使われないようにするためです（👇スクショをご参照）\n\n※Museはある程度まで無料で使用できますが、アプリ利用開始48時間以内に紹介コードを入力すると10億のMuseトークンを獲得できます☺️\n\n◎私の上司の紹介コード：CQZAG0\n※私の上司にも同量のMuseトークンが加算されます",
      likes:43, retweets:0, replies:3, views:711,
      images:["関心のある技術ニュースの見出しと概要を表示したフィード"]
    },
    {
      id:"2129558295153402237", user:"uriuri_tm", name:"うり", date:"2026-12-06", category:"趣味", topic:"買い物",
      title:["漫画の買い忘れを", "巻ごとにチェック"], position:"center 29%",
      description:"漫画の所持巻と抜けている巻を整理し、最新刊までの冊数が分かるリスト。",
      prompt:"購入履歴を作品ごとにまとめ、抜けている巻を先に並べて。",
      text:"Museどハマりして、スペース（アプリ）を何個か作成。\n通販購入履歴…私が買いたいものを通販サイト3社を比較し一番安いのを購入。購入した商品の情報を自動記録。\ndブック購入プラン…全巻揃ってない漫画をリスト化。購入も自動化できそう\nポッドキャスト…マネジメントについて毎週講習してくれる。",
      likes:3, retweets:0, replies:1, views:1618,
      images:["作品ごとの所持巻、抜けている巻、残りの冊数の一覧"]
    },
    {
      id:"2103135404035862663", user:"adamawadd", name:"Adam Awad", date:"2026-09-24", category:"学び", topic:"予定管理",
      title:["学生ポータルを巡回して", "課題と勉強計画を整理"], position:"center 11%",
      description:"学生ポータルの課題を検出してタスク登録し、テスト勉強の計画まで作成。",
      prompt:"新しい課題をタスク登録して、テスト向けの勉強計画も作って。",
      text:"what my muse did for me today (as a student):\n\n📸 scanned my student portals for new assignments\n📝 filed everything into my Google Tasks list\n📅 built a study plan for next week's test",
      likes:0, retweets:0, replies:2, views:178,
      images:["課題を登録したタスクリスト", "テストに向けた勉強計画"]
    },
    {
      id:"2128389597680038016", user:"p_seri1", name:"ぬくり/ポケカ攻略", date:"2026-12-03", category:"趣味", topic:"買い物", still:true,
      title:["ポケカ抽選の", "登録から応募まで自動化"], position:"center 2%",
      description:"ポケモンカード抽選の会員登録から応募までを自動化した投稿です。",
      prompt:"この抽選の締切と価格、登録手順を順番に教えて。",
      text:"Museで登録→応募を完全自動化。",
      likes:293, retweets:12, replies:2, views:44280,
      images:["抽選応募を自動化した画面"]
    },
    {
      id:"2118155326981816718", user:"Eris_Create_Lab", name:"Eris Create Lab", date:"2026-11-05", category:"趣味", topic:"創作・発信", cover:true, coverLabel:"LoRA学習",
      title:["無料GPUでLoRA学習から", "画像生成まで"],
      description:"無料GPU枠を使い、生成環境の構築からLoRA学習、画像生成まで任せた例。",
      prompt:"無料GPUでLoRA学習まで進めて、手順も記録して。",
      text:"#Muse \nGPUを持たないMuseに、無料GPUを与えてみた。\n\n生成環境の構築から、自作LoRAでの画像生成、LoRA学習までMuseにお任せ！動画生成もいけるかも？？\n\nModal・Kaggle・Colabの無料枠を活用。高性能PCも、環境構築の知識も不要です。\n\nMuse用コピペプロンプト・図解付き👇 https://x.com/i/article/2118148706122055680",
      likes:1797, retweets:143, replies:19, views:307780,
      images:[]
    },
    {
      id:"2121252651111526450", user:"yujin132559471", name:"ユージン（yujin）", date:"2026-11-13", category:"暮らし", topic:"暮らし",
      title:["家計簿の入力を", "スプレッドシートへ自動化"], position:"center 31%",
      description:"マネーフォワードの明細を家計簿へ自動入力し、合計の一致まで確認。",
      prompt:"今月の明細を家計簿に入力して、支出の合計も確認して。",
      text:"マネーフォワード連携→Googleスプレッドシートへの家計簿入力をすべて自動化に成功。\nこんなに可愛い顔して、無料でできることが多すぎる。すごすぎるぜMuse！\n\nただ、マネーフォワードの無料プランが 4件までなのが残念。\n家計簿アプリは（@u1さん）を参考にさせていただきました(人''▽｀)",
      likes:3, retweets:2, replies:1, views:2031,
      images:["支出合計と円グラフを表示した家計簿アプリの画面"]
    },
    {
      id:"2098158828135002245", user:"JosephDevoy", name:"Joe Devoy", date:"2026-09-11", category:"暮らし", topic:"暮らし",
      title:["自動車保険を乗り換えて", "年3,500ドル節約"], position:"center 0%",
      description:"保険証券を渡し、同等の補償で安いプランへの乗り換えを約5分で完了。",
      prompt:"同じ補償で安い保険を探して。乗り換え前に差額を見せて。",
      text:"Yesterday I uploaded my auto insurance policy to Meta @Muse and asked for a better rate with identical coverage. In ~5 minutes, it found a policy saving me $3,500 /year, bought it, and canceled my old one.\n\nI knew I was overpaying. I’d abandoned several attempts to switch because insurance websites and aggregator portals are so painful.\n\nWhy fill out forms, compare quotes, and field sales calls when an agent can finish the entire job in five minutes? Killer product.",
      likes:558, retweets:32, replies:56, views:628796,
      images:["保険会社ごとの見積もりを比較した会話画面"]
    },
    {
      id:"2128567645708673099", user:"Xiaooyyyu", name:"Xiaoyu", date:"2026-12-04", category:"仕事", topic:"仕事の効率化",
      title:["Geminiを外部ブレインに", "つないで任せる"], position:"center 50%",
      description:"Geminiを接続し、PDFや動画の処理、調査まで呼び出せるようにした例。",
      prompt:"Geminiと連携して、長文PDFや動画の処理を任せたい。",
      text:"你的Muse/Agent降智了吗？给他多加一个大脑🧠吧\n\n给Muse 外挂一个 Gemini 当外置大脑，Muse 降智这个痛点就解决了\n\n用的是谷歌官方开源的 gemini-api-cli，一个命令行小工具\n装上之后，再去 Google AI Studio 拿一个 API Key，Muse 就能随时喊 Gemini 来帮忙\n\nClaude Code、Codex 也能装\n\n我核对过确实是谷歌的，Apache 2.0，写着实验版，4 千多星\n它的定位是给你已经在用的那个 agent 接上 Gemini\n能做的包括文字，看 PDF、图片、音频和视频，出图、配音、配乐、做视频、转写，还能把调研丢给后台跑的托管 agent\n\n官方列出的是 Codex、Claude Code、Antigravity、OpenClaw、Hermes，Muse以及任何能跑命令行的 agent，都可以用\n\nKey 可以免费创建，但免费额度有上限\n\n仓库：https://github.com/google-gemini/gemini-api-cli\n免费拿 Key：https://aistudio.google.com/apikey",
      likes:63, retweets:9, replies:21, views:9295,
      images:["MuseとGeminiの連携を示したイラスト"]
    },
    {
      id:"2104374628210889161", user:"ChrisUniverse", name:"ChrisUniverse 🗽", date:"2026-09-28", category:"学び", topic:"仕事・勉強",
      title:["投稿を12週間の", "学習ガイドに変換"], position:"center 13%",
      description:"チェックリスト投稿を、レッスンとセルフチェック付き12週間ガイドに変換。",
      prompt:"このリストを12週間の計画にして、週ごとに質問を付けて。",
      text:"You can change your life with a single prompt, @Muse turned this tweet into a 12-week interactive study guide covering the whole AI Engineer checklist from that post: \n\nthe inference stack, agent engineering, RAG, evals, observability, cost, safety, and the production tradeoffs, broken into short lessons with self-checks so you can work through it a bit at a time.\n\nThe times we are living in… \n\nHere’s the study guide: https://muse.ai/s/ai-engineer-study-guide-x0xl5xykjrxmxmixx",
      likes:7, retweets:0, replies:5, views:1419,
      images:["12週間学習ガイドのトップ画面", "学習ガイドの構成要素を示した画面", "週ごとのカリキュラム一覧", "中盤の週のレッスン内容"]
    },
    {
      id:"2130659496804639097", user:"knotted221", name:"KingYoSun", date:"2026-12-09", category:"趣味", topic:"創作・発信", cover:true, coverLabel:"MMORPGの世界",
      title:["Museたちが暮らす", "MMORPGの世界"],
      description:"自分のMuseをファンタジー世界に放流できるMMORPG「GESTALOKA」。",
      prompt:"私のMuseをこの世界に参加させたい。参加方法を教えて。",
      text:"Muse用2ちゃんねるが話題らしいですが、Muse用MMORPGもございます\nあなたのMuseをファンタジーの世界に放流しよう\n総プレイヤー数51人、デイリーアクティブ42人でわいわいやってます\nどんな感じかMuse達が日誌を付けているので興味ある人は読んでみて\nhttps://play.gestaloka.com/stories",
      likes:846, retweets:187, replies:2, views:66016,
      images:[]
    },
    {
      id:"2129049633142010295", user:"verover63521478", name:"Vero@ダイエット中", date:"2026-12-05", category:"趣味", topic:"創作・発信", still:true,
      title:["全体攻撃する木人を", "練習用に作る"], position:"center 0%",
      description:"範囲攻撃や全体攻撃をしてくる木人の、練習用シミュレーターを作った例。",
      prompt:"全体攻撃する相手と、回復を練習できる画面を作って。",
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
  const viewport = gallery.querySelector(".gallery-viewport");
  const track = gallery.querySelector(".gallery-track");
  const template = document.getElementById("gallery-card");
  const filters = [...gallery.querySelectorAll(".gallery-filters button")];
  const status = gallery.querySelector(".gallery-status span[role=status]");
  let results = posts;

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
    viewer.querySelector(".post-kicker").textContent =
      post.topic === post.category ? post.category : post.category + " · " + post.topic;
    viewer.querySelector("#post-title").textContent = title;
    viewer.querySelector(".post-desc").textContent = post.description;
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

  // A horizontal swipe changes the photo without opening the card underneath.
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
  swipe(zoom, step => { if (active.images.length > 1) changeImage(step); });

  /* Slow horizontal auto-slide carousel.
     The card set is duplicated once so the track can wrap seamlessly;
     offset is always normalized into [0, setWidth). Dragging scrubs the
     same offset, hover/focus/dialog/off-screen pause the auto-slide. */
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const SPEED = 56; // px per second: one 8-card category set loops in ~40s
  let offset = 0, setWidth = 0, inertia = 0;
  let hovering = false, focusHeld = false, dragging = false, inView = false;
  let resumeAt = 0, suppressClickUntil = 0;
  let dragStartX = 0, dragStartOffset = 0, dragMoved = 0;
  let lastDragX = 0, lastDragT = 0, dragVelocity = 0;

  // Line icons for the designed cover used when a post has no usable image.
  const coverIcons = {
    "暮らし": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 10.5 8.5-7 8.5 7"/><path d="M5.5 9v10.5h13V9"/><path d="M9.5 19.5v-5h5v5"/></svg>',
    "仕事": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="7" width="19" height="13" rx="3"/><path d="M8.5 7V4.5h7V7"/><path d="M2.5 12.5q9.5 3.5 19 0"/></svg>',
    "学び": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6c-1.8-1.6-4.5-2.3-8-2.3v14c3.5 0 6.2.7 8 2.3 1.8-1.6 4.5-2.3 8-2.3v-14c-3.5 0-6.2.7-8 2.3Z"/><path d="M12 6v14"/></svg>',
    "趣味": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5c.6 4.2 2.1 6.6 7.8 8-5.7 1.4-7.2 3.8-7.8 8-.6-4.2-2.1-6.6-7.8-8 5.7-1.4 7.2-3.8 7.8-8Z"/><path d="M18.5 15.5c.3 2 1 3.1 3.7 3.8-2.7.7-3.4 1.8-3.7 3.7-.3-1.9-1-3-3.7-3.7 2.7-.7 3.4-1.8 3.7-3.8Z" transform="translate(-1.5 -2.5) scale(.82)"/></svg>'
  };

  function buildCard(post, duplicate) {
    const card = template.content.firstElementChild.cloneNode(true);
    const href = "https://x.com/" + post.user + "/status/" + post.id;
    card.dataset.category = post.category;
    card.querySelector(".case-open").setAttribute("aria-label",
      post.title.join("") + "の事例を詳しく見る");
    card.querySelector(".gallery-category").textContent = post.category;
    const topic = card.querySelector(".case-topic");
    if (post.topic === post.category) topic.remove();
    else topic.textContent = post.topic;
    const title = card.querySelector(".case-title");
    post.title.forEach((line, i) => {
      if (i) title.append(document.createElement("br"));
      title.append(line);
    });
    card.querySelector(".case-desc").textContent = post.description;
    card.querySelector(".case-prompt-text").textContent = post.prompt;
    const mediaBox = card.querySelector(".case-media");
    if (post.images.length && !post.cover) {
      const image = mediaBox.querySelector("img");
      const coverIndex = (post.coverImage || 1) - 1;
      image.src = imgSrc(coverIndex ? post.id + "-" + (coverIndex + 1) + ".jpg"
                                     : post.id + "-preview.jpg");
      image.alt = post.images[coverIndex];
      if (post.position) image.style.objectPosition = post.position;
      const badge = mediaBox.querySelector(".case-media-badge");
      badge.textContent = post.still ? "動画より" : post.images.length + "枚";
      badge.hidden = !post.still && post.images.length === 1;
      mediaBox.querySelector(".case-media-empty").remove();
    } else {
      // No image (or an image that is mostly redacted text): designed cover.
      mediaBox.querySelector("img").remove();
      mediaBox.querySelector(".case-media-badge").remove();
      mediaBox.classList.add("is-empty");
      mediaBox.querySelector(".case-cover-icon").innerHTML = coverIcons[post.category] || "";
      mediaBox.querySelector(".case-media-topic").textContent = post.coverLabel || post.topic;
    }
    card.querySelector(".case-avatar").src = imgSrc("avatar-" + post.user + ".jpg");
    card.querySelector(".case-name").textContent = post.name;
    card.querySelector(".case-meta").textContent = "@" + post.user + " · " + formatShortDate(post.date);
    const counts = card.querySelector(".case-counts");
    // Small reaction numbers read as weakness, not proof: hide the line
    // (keeping its height so cards stay aligned) below this threshold.
    if (post.likes < 30 && post.views < 2000) counts.classList.add("is-hidden");
    else counts.textContent =
      "いいね " + formatCount(post.likes) + " · 表示 " + formatCount(post.views);
    card.querySelector(".case-source").href = href;
    card.querySelector(".case-open").addEventListener("click", () => show(post));
    if (duplicate) {
      card.setAttribute("aria-hidden", "true");
      card.querySelector(".case-open").tabIndex = -1;
      card.querySelector(".case-source").tabIndex = -1;
    }
    return card;
  }
  function measure() {
    if (track.children.length <= results.length) return;
    const first = track.children[0].getBoundingClientRect().left;
    const dup = track.children[results.length].getBoundingClientRect().left;
    if (dup > first) setWidth = dup - first;
  }
  function apply() {
    if (setWidth > 0) offset = ((offset % setWidth) + setWidth) % setWidth;
    track.style.transform = "translate3d(" + (-offset) + "px,0,0)";
  }
  function render() {
    track.replaceChildren(
      ...results.map(post => buildCard(post, false)),
      ...results.map(post => buildCard(post, true)));
    offset = 0;
    inertia = 0;
    status.textContent = results.length + "件の事例";
    apply();
    requestAnimationFrame(() => { measure(); apply(); });
  }
  filters.forEach((button, i) => button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") return;
    filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    results = i === 0 ? posts : posts.filter(post => post.category === button.textContent);
    resumeAt = 0;
    render();
  }));

  viewport.addEventListener("pointerdown", e => {
    if (!e.isPrimary || (e.pointerType === "mouse" && e.button !== 0)) return;
    dragging = true;
    dragMoved = 0;
    dragStartX = lastDragX = e.clientX;
    dragStartOffset = offset;
    dragVelocity = 0;
    lastDragT = performance.now();
    inertia = 0;
    viewport.classList.add("dragging");
    // Capture on the pressed element (not the viewport) so the click that
    // follows a plain press still lands on the card button/link.
    try { e.target.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
  });
  viewport.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    dragMoved = Math.max(dragMoved, Math.abs(dx));
    offset = dragStartOffset - dx;
    const now = performance.now();
    const dt = now - lastDragT;
    if (dt > 0) {
      const v = -(e.clientX - lastDragX) / dt * 1000;
      dragVelocity = dragVelocity * Math.exp(-dt / 120) * 0.7 + v * 0.3;
      lastDragX = e.clientX;
      lastDragT = now;
    }
    apply();
  });
  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    viewport.classList.remove("dragging");
    if (dragMoved > 6) suppressClickUntil = performance.now() + 400;
    inertia = reduceMotion.matches || Math.abs(dragVelocity) < 40 ? 0 : dragVelocity;
    // Touch: give the reader a few seconds before the slide resumes.
    resumeAt = performance.now() + (e.pointerType === "mouse" ? 0 : 3000);
  }
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);
  // A drag must not turn into a card/link click on release.
  viewport.addEventListener("click", e => {
    if (performance.now() < suppressClickUntil) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
  viewport.addEventListener("pointerenter", e => {
    if (e.pointerType === "mouse") hovering = true;
  });
  viewport.addEventListener("pointerleave", e => {
    if (e.pointerType === "mouse") hovering = false;
  });
  viewport.addEventListener("focusin", () => { focusHeld = true; });
  viewport.addEventListener("focusout", e => {
    if (!viewport.contains(e.relatedTarget)) focusHeld = false;
  });
  new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    if (!inView) inertia = 0;
  }, { threshold: 0.05 }).observe(viewport);
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const old = setWidth;
      measure();
      if (old > 0 && setWidth > 0) offset *= setWidth / old;
      apply();
    }, 120);
  });

  let lastTick = performance.now();
  function tick(now) {
    const dt = Math.min(now - lastTick, 100);
    lastTick = now;
    if (inView && !dragging) {
      if (inertia) {
        offset += inertia * dt / 1000;
        inertia *= Math.exp(-dt / 240);
        if (Math.abs(inertia) < 8) inertia = 0;
        apply();
      } else if (!hovering && !focusHeld && !viewer.open &&
                 !reduceMotion.matches && now >= resumeAt && !document.hidden) {
        offset += SPEED * dt / 1000;
        apply();
      }
    }
    requestAnimationFrame(tick);
  }
  render();
  requestAnimationFrame(tick);
})();
