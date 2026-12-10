// 「はじめての年賀状」ワークシート 第2版（知識ゼロから書けるように・実寸見本つき）
// アプリ本体のIIFEの中に差し込んで使う（X・EASY・PARTNERS・DATES・ETO・CONFIG・rb・esc・plain などを利用）
// window.__WS_LANG = "" | "en" | "zh" | "vi" | "ne" | "my" | "bn"、window.__WS_KEY = true で解答例
(function(){
const LG = window.__WS_LANG || "", KEY = !!window.__WS_KEY;
const T = (ja,en,zh,vi,ne,my,bn) => ({ja,en,zh,vi,ne,my,bn});
const tr = (o, cls) => LG && o && o[LG] ? `<span class="tr${cls?" "+cls:""}" lang="${LG}">${esc(o[LG])}</span>` : "";
const J = (o, cls) => `<span class="ja">${rb(o.ja)}</span>${tr(o, cls)}`;
const DIG = {ne:"०१२३४५६७८९", my:"၀၁၂၃၄၅၆၇၈၉", bn:"০১২৩৪৫৬৭৮৯"};
const ld = (s, l) => DIG[l] ? String(s).replace(/\d/g, d => DIG[l][d]) : String(s);
const ans = t => KEY ? `<span class="ans">${t}</span>` : "";

const Y = cardYear(), P = CONFIG.posts[Y] || {}, E = etoOf(Y);
const by = new Date((P.by || `${Y-1}-12-25`) + "T00:00:00"), st = new Date((P.start || `${Y-1}-12-15`) + "T00:00:00");
const BY = by.getDate(), ST = st.getDate();
const NPAGE = 12;
const SN = SAMPLE_NAME, SNR = SAMPLE_NAME_RUBY, SA = SAMPLE_ADDR;
const find = (arr, id) => arr.find(x => x.id === id);
const D1 = find(DATES, "d1");
const DATE_PLAIN = plain(EASY.date);           // れいわ九年　元たん
const X1 = find(EASY.end, "x1"), X2 = find(EASY.end, "x2");
const E1 = find(EASY.mid, "e1"), E2 = find(EASY.mid, "e2"), E3 = find(EASY.mid, "e3");
const G1 = GASHI.find(g => g.id === "g1");

// 「＿＿」に入る ことばの訳
const CH = {
  "にほんごのべんきょう":T("","studying Japanese","学日语","việc học tiếng Nhật","जापानी भाषाको पढाइ","ဂျပန်စာ လေ့လာခြင်း","জাপানি ভাষা শেখা"),
  "かんじ":T("","kanji","汉字","chữ Hán (kanji)","कान्जी","ခန်းဂျိ","কানজি"),
  "ひらがなとカタカナ":T("","hiragana and katakana","平假名和片假名","hiragana và katakana","हिरागाना र काताकाना","ဟီရာဂါနနှင့် ခါတာခါန","হিরাগানা ও কাতাকানা"),
  "しごと":T("","work","工作","công việc","काम","အလုပ်","কাজ"),
  "りょうり":T("","cooking","做饭","nấu ăn","खाना पकाउने काम","ဟင်းချက်ခြင်း","রান্না"),
  "スポーツ":T("","sports","运动","thể thao","खेलकुद","အားကစား","খেলাধুলা"),
  "にほんのたべもの":T("","Japanese food","日本的食物","món ăn Nhật","जापानी खाना","ဂျပန်အစားအစာ","জাপানি খাবার"),
  "がっこう":T("","school","学校","trường học","विद्यालय","ကျောင်း","স্কুল"),
  "にほんご":T("","Japanese (language)","日语","tiếng Nhật","जापानी भाषा","ဂျပန်စာ","জাপানি ভাষা"),
  "うた":T("","songs","歌","bài hát","गीत","သီချင်း","গান")
};
const MODEL_WORD = "かんじ";
const fillM = (m, w) => { const o = {}; for(const k in m) o[k] = String(m[k]||"").replace(/_{2,}|＿+/g, (CH[w]&&CH[w][k]) || w); return o; };

const etoTrs = T("",
  `${Y} is the Year of the ${E.en}.`, `${Y}年是${E.zh}年。`, `Năm ${Y} là năm ${E.vi} (con ${E.vV}).`,
  `सन् ${ld(Y,"ne")} ${E.ne}को वर्ष हो।`, `${ld(Y,"my")} ခုနှစ်သည် ${E.my}နှစ် ဖြစ်သည်။`, `${ld(Y,"bn")} সাল ${E.bn}-এর বছর।`);

const S = {
  title:T("はじめての {年賀状|ねんがじょう}　ワークシート","My First Nengajō — Worksheet","我的第一张年贺状——学习单","Nengajō đầu tiên — Phiếu học tập","मेरो पहिलो नेन्गाजो — कार्यपाना","ပထမဆုံး နင်ဂါဂျော — လုပ်ငန်းစာရွက်","আমার প্রথম নেনগাজো — ওয়ার্কশিট"),
  kumi:T("{組|くみ}"), name:T("{名前|なまえ}"),
  // p1
  p1:T("① {年賀状|ねんがじょう}って なに？","① What is a nengajō?","① 什么是年贺状？","① Nengajō là gì?","① नेन्गाजो भनेको के हो?","① နင်ဂါဂျောဆိုတာ ဘာလဲ။","① নেনগাজো কী?"),
  f1:T("{年賀状|ねんがじょう}は、1{月|がつ}1{日|ついたち}に とどく あいさつの はがきです。","A nengajō is a greeting postcard that arrives on January 1.","年贺状是在1月1日送达的问候明信片。","Nengajō là bưu thiếp chúc mừng đến vào ngày 1 tháng 1.","नेन्गाजो जनवरी १ मा पुग्ने शुभकामना पोस्टकार्ड हो।","နင်ဂါဂျောသည် ဇန်နဝါရီ ၁ ရက်နေ့တွင် ရောက်သော နှုတ်ခွန်းဆက် ပို့စကတ်ဖြစ်သည်။","নেনগাজো হলো ১ জানুয়ারিতে পৌঁছানো শুভেচ্ছা পোস্টকার্ড।"),
  f2:T("{先生|せんせい}や ともだちに「ありがとう」と「ことしも よろしく」を つたえます。","You tell your teacher or friends “thank you” and “I hope we keep getting along this year.”","向老师和朋友表达“谢谢”和“今年也请多关照”。","Gửi lời “cảm ơn” và “năm nay cũng mong được giúp đỡ” đến thầy cô, bạn bè.","शिक्षक र साथीलाई “धन्यवाद” र “यो वर्ष पनि साथ दिनुहोला” भनिन्छ।","ဆရာနှင့် သူငယ်ချင်းကို “ကျေးဇူးတင်ပါတယ်” နှင့် “ဒီနှစ်လည်း ကူညီပါ” ဟု ပြောသည်။","শিক্ষক ও বন্ধুদের “ধন্যবাদ” আর “এ বছরও পাশে থাকবেন” জানানো হয়।"),
  f3:T(`12{月|がつ}${BY}{日|にち}までに ポストに {入|い}れると、1{月|がつ}1{日|ついたち}に とどきます。`,
    `If you put it in a postbox by December ${BY}, it arrives on January 1.`,`12月${BY}日前投进邮筒，就会在1月1日送到。`,`Nếu bỏ vào hòm thư trước ngày ${BY}/12, thiệp sẽ đến vào ngày 1/1.`,
    `डिसेम्बर ${ld(BY,"ne")} भित्र हुलाक बाकसमा हाले जनवरी १ मा पुग्छ।`,`ဒီဇင်ဘာ ${ld(BY,"my")} ရက်အထိ စာတိုက်ပုံးထဲ ထည့်လျှင် ဇန်နဝါရီ ၁ ရက်တွင် ရောက်မည်။`,`${ld(BY,"bn")} ডিসেম্বরের মধ্যে ডাকবাক্সে ফেললে ১ জানুয়ারিতে পৌঁছায়।`),
  f4:Object.assign(etoTrs, {ja:`${Y}{年|ねん}は「${E.a}（${E.k}）」の {年|とし}です。`}),
  back:T("うら","Back","背面","Mặt sau","पछाडि","နောက်ကျော","পেছন"),
  backD:T("メッセージを {書|か}く","the message","写正文","viết lời nhắn","सन्देश लेख्ने","စာရေးသည့်ဘက်","বার্তা লেখার দিক"),
  front:T("おもて","Front","正面","Mặt trước","अगाडि","ရှေ့","সামনে"),
  frontD:T("あてな（あいての じゅうしょと なまえ）","the address (their address and name)","收件人（对方的地址和名字）","địa chỉ (địa chỉ và tên người nhận)","ठेगाना (उनको ठेगाना र नाम)","လိပ်စာ (တစ်ဖက်လူ၏ လိပ်စာနှင့် အမည်)","ঠিকানা (প্রাপকের ঠিকানা ও নাম)"),
  tl1:T(`12{月|がつ}${ST}{日|にち}〜${BY}{日|にち}　ポストに {入|い}れる`,`Dec ${ST}–${BY}: put it in a postbox`,`12月${ST}日～${BY}日 投进邮筒`,`${ST}–${BY}/12: bỏ vào hòm thư`,`डिसेम्बर ${ld(ST,"ne")}–${ld(BY,"ne")}: हुलाक बाकसमा हाल्ने`,`ဒီဇင်ဘာ ${ld(ST,"my")}–${ld(BY,"my")}: စာတိုက်ပုံးထဲ ထည့်`,`${ld(ST,"bn")}–${ld(BY,"bn")} ডিসেম্বর: ডাকবাক্সে ফেলুন`),
  tl2:T("1{月|がつ}1{日|ついたち}　とどく","Jan 1: it arrives","1月1日 送到","1/1: thiệp đến","जनवरी १: पुग्छ","ဇန်နဝါရီ ၁: ရောက်","১ জানুয়ারি: পৌঁছায়"),
  circle:T("ただしい ものに ○を つけよう","Circle the right answer","圈出正确的答案","Khoanh tròn câu đúng","सही उत्तरमा ○ लगाउनुहोस्","အဖြေမှန်ကို ○ ဝိုင်းပါ","সঠিক উত্তরে ○ দিন"),
  cq1:T("{年賀状|ねんがじょう}が とどく {日|ひ}は？","When does a nengajō arrive?","年贺状哪天送到？","Nengajō đến vào ngày nào?","नेन्गाजो कहिले पुग्छ?","နင်ဂါဂျော ဘယ်နေ့ ရောက်သလဲ။","নেনগাজো কবে পৌঁছায়?"),
  cq2:T("いつまでに ポストに {入|い}れますか。","By when do you put it in a postbox?","最晚什么时候投进邮筒？","Phải bỏ vào hòm thư trước ngày nào?","कहिलेसम्म हुलाक बाकसमा हाल्ने?","ဘယ်နေ့အထိ စာတိုက်ပုံးထဲ ထည့်ရမလဲ။","কবের মধ্যে ডাকবাক্সে ফেলবেন?"),
  cq3:T(`${Y}{年|ねん}の {干支|えと}は？`,`What is the zodiac animal of ${Y}?`,`${Y}年的生肖是什么？`,`Con giáp của năm ${Y} là gì?`,`सन् ${ld(Y,"ne")} को राशि जनावर कुन हो?`,`${ld(Y,"my")} ခုနှစ်၏ တိရစ္ဆာန်က ဘာလဲ။`,`${ld(Y,"bn")} সালের রাশির প্রাণী কোনটি?`),
  myc:T("あなたの くにの お{正月|しょうがつ}は？　いつ？　なにを する？","New Year in your country: when is it, and what do people do?","你的国家的新年：什么时候？做什么？","Năm mới ở nước bạn: khi nào? Mọi người làm gì?","तपाईंको देशको नयाँ वर्ष: कहिले? के गरिन्छ?","သင့်နိုင်ငံ၏ နှစ်သစ်ကူး: ဘယ်တော့လဲ။ ဘာလုပ်ကြသလဲ။","আপনার দেশের নববর্ষ: কখন? মানুষ কী করে?"),
  anyLang:T("（あなたの ことばで {書|か}いても いいです）","(You may write in your own language.)","（可以用自己的语言写。）","(Có thể viết bằng tiếng mẹ đẻ.)","(आफ्नै भाषामा लेख्न सक्नुहुन्छ।)","(ကိုယ့်ဘာသာဖြင့် ရေးနိုင်သည်။)","(নিজের ভাষায় লিখতে পারেন।)"),
  // p2
  p2:T("② もじの れんしゅう：はじめの ことば","② Writing practice: the opening words","② 写字练习：开头的话","② Luyện viết: lời mở đầu","② लेखाइ अभ्यास: सुरुका शब्द","② စာရေးလေ့ကျင့်ခန်း: အစ စကား","② লেখার অনুশীলন: শুরুর কথা"),
  lead2:T("うすい もじを なぞって、となりに {書|か}きましょう。","Trace the light letters, then write them in the next column.","先描浅色的字，再在旁边一行写。","Tô theo chữ mờ, rồi viết ở cột bên cạnh.","हल्का अक्षरमाथि लेखेर छेउको लहरमा आफैँ लेख्नुहोस्।","မှိန်သော စာလုံးကို ထပ်ရေးပြီး ဘေးကော်လံတွင် ရေးပါ။","হালকা অক্ষরের ওপর লিখে পাশের কলামে নিজে লিখুন।"),
  tate:T("たてがき：うえから したへ。みぎの {行|ぎょう}から ひだりへ。","Vertical writing: top to bottom, starting with the right column and moving left.","竖写：从上往下，从右边一行写到左边。","Viết dọc: từ trên xuống dưới, bắt đầu từ cột bên phải sang trái.","ठाडो लेखाइ: माथिबाट तल, दायाँ लहरबाट बायाँतिर।","ဒေါင်လိုက်ရေး: အပေါ်မှ အောက်၊ ညာဘက်ကော်လံမှ ဘယ်ဘက်သို့။","উল্লম্ব লেখা: ওপর থেকে নিচে, ডান কলাম থেকে বাঁ দিকে।"),
  legend:T("","model = みほん　trace = なぞる　write = かく","范例 = みほん　描 = なぞる　写 = かく","mẫu = みほん　tô = なぞる　viết = かく","नमुना = みほん　माथि लेख्ने = なぞる　लेख्ने = かく","နမူနာ = みほん　ထပ်ရေး = なぞる　ရေး = かく","নমুনা = みほん　ট্রেস = なぞる　লেখা = かく"),
  meaning:T("いみ","Meaning","意思","Nghĩa","अर्थ","အဓိပ္ပာယ်","অর্থ"),
  onCard:T("はがきでは、こう {書|か}きます","On the postcard, write it like this","在明信片上这样写","Trên bưu thiếp, viết như thế này","पोस्टकार्डमा यसरी लेख्नुहोस्","ပို့စကတ်ပေါ်တွင် ဤသို့ ရေးပါ","পোস্টকার্ডে এভাবে লিখুন"),
  n2a:T("2{行|ぎょう}に わけて、{大|おお}きく {書|か}きます。","Split it into 2 lines and write it large.","分成两行，写得大一些。","Chia làm 2 dòng và viết to.","२ लहरमा बाँडेर ठूलो लेख्नुहोस्।","၂ ကြောင်းခွဲပြီး ကြီးကြီး ရေးပါ။","২ লাইনে ভাগ করে বড় করে লিখুন।"),
  n2b:T("さいごに「。」は {書|か}きません。","Don't write “。” at the end.","最后不写“。”。","Không viết “。” ở cuối.","अन्त्यमा “。” नलेख्नुहोस्।","အဆုံးတွင် “。” မရေးပါ။","শেষে “。” লিখবেন না।"),
  // p3
  p3:T("③ もじの れんしゅう：おわり・なまえ・ひづけ","③ Writing practice: closing words, date and name","③ 写字练习：结尾的话、日期、名字","③ Luyện viết: lời kết, ngày tháng và tên","③ लेखाइ अभ्यास: अन्तिम शब्द, मिति र नाम","③ စာရေးလေ့ကျင့်ခန်း: အဆုံးစကား၊ ရက်စွဲနှင့် အမည်","③ লেখার অনুশীলন: শেষের কথা, তারিখ ও নাম"),
  maru:T("「。」は ますの みぎうえに {書|か}きます。","Write “。” in the upper right of the box.","“。”写在格子的右上角。","Viết “。” ở góc trên bên phải ô.","“。” कोठाको माथि दायाँ कुनामा लेख्नुहोस्।","“。” ကို အကွက်၏ ညာဘက်အပေါ်ထောင့်တွင် ရေးပါ။","“。” ঘরের ওপরের ডান কোণে লিখুন।"),
  friend:T("ともだちには「ことしも よろしくね。」でも いいです。","For friends, you can also write 「ことしも よろしくね。」.","写给朋友也可以用“ことしも よろしくね。”。","Với bạn bè, có thể viết 「ことしも よろしくね。」.","साथीलाई 「ことしも よろしくね。」 लेखे पनि हुन्छ।","သူငယ်ချင်းထံဆိုလျှင် 「ことしも よろしくね。」 ဟုလည်း ရေးနိုင်သည်။","বন্ধুকে 「ことしも よろしくね。」 লিখলেও চলে।"),
  dateH:T("ひづけ","Date","日期","Ngày tháng","मिति","ရက်စွဲ","তারিখ"),
  nameH:T("じぶんの なまえ","Your name","自己的名字","Tên của bạn","आफ्नो नाम","ကိုယ့်အမည်","নিজের নাম"),
  nameNote:T("みほんは {先生|せんせい}に {書|か}いて もらいましょう。","Ask your teacher to write the model.","请老师帮你写范例。","Nhờ thầy cô viết mẫu.","नमुना शिक्षकलाई लेखिदिन भन्नुहोस्।","နမူနာကို ဆရာ့ကို ရေးပေးခိုင်းပါ။","নমুনাটি শিক্ষককে লিখে দিতে বলুন।"),
  // p4
  p4:T("④ なかの ことばを えらぼう","④ Choose the middle sentences","④ 选择中间的句子","④ Chọn câu ở giữa","④ बीचका वाक्य छान्नुहोस्","④ အလယ်ပိုင်း စာကြောင်းကို ရွေးပါ","④ মাঝের বাক্য বেছে নিন"),
  who:T("だれに {書|か}きますか。○を つけよう。","Who will you write to? Circle one.","写给谁？画○。","Bạn viết cho ai? Khoanh tròn.","कसलाई लेख्ने? ○ लगाउनुहोस्।","ဘယ်သူ့ထံ ရေးမလဲ။ ○ ဝိုင်းပါ။","কাকে লিখবেন? ○ দিন।"),
  pick:T("1つか 2つ えらんで、□に ✓を つけよう。＿＿に {入|い}れる ことばにも ○を つけよう。","Choose 1 or 2 and tick □. Also circle a word for ＿＿.","选一两个，在□里打✓。再给填进＿＿的词画○。","Chọn 1 hoặc 2 câu và đánh dấu ✓ vào □. Khoanh tròn cả từ điền vào ＿＿.","१ वा २ वटा छानेर □ मा ✓ लगाउनुहोस्। ＿＿ मा राख्ने शब्दमा पनि ○ लगाउनुहोस्।","၁ ခု သို့မဟုတ် ၂ ခု ရွေးပြီး □ တွင် ✓ ခြစ်ပါ။ ＿＿ တွင် ထည့်မည့် စကားလုံးကိုလည်း ○ ဝိုင်းပါ။","১টি বা ২টি বেছে □-তে ✓ দিন। ＿＿-এ বসানোর শব্দেও ○ দিন।"),
  own:T("じぶんで かんがえた ことば","My own sentence","自己想的句子","Câu tự nghĩ","आफैँले सोचेको वाक्य","ကိုယ်တိုင် စဉ်းစားထားသော စာကြောင်း","নিজের ভাবা বাক্য"),
  endPick:T("おわりの ことば：どちらに しますか。","Closing words: which one?","结尾的话：用哪一个？","Lời kết: chọn câu nào?","अन्तिम शब्द: कुन छान्ने?","အဆုံးစကား: ဘယ်ဟာ ရွေးမလဲ။","শেষের কথা: কোনটি?"),
  toUp:T("{先生|せんせい}・おとなの {人|ひと}に","to teachers and adults","给老师和长辈","gửi thầy cô, người lớn","शिक्षक र ठूलालाई","ဆရာနှင့် လူကြီးထံ","শিক্ষক ও বড়দের"),
  toFr:T("ともだちに","to friends","给朋友","gửi bạn bè","साथीलाई","သူငယ်ချင်းထံ","বন্ধুকে"),
  writeH:T("えらんだ ことばを {書|か}いて みよう","Write the sentences you chose","写写看你选的句子","Viết thử câu bạn đã chọn","छानेका वाक्य लेखेर हेर्नुहोस्","ရွေးထားသော စာကြောင်းကို ရေးကြည့်ပါ","বেছে নেওয়া বাক্যগুলো লিখে দেখুন"),
  // p5
  p5:T("⑤ あてなの じゅんび","⑤ Getting the address ready","⑤ 准备收件人地址","⑤ Chuẩn bị địa chỉ","⑤ ठेगानाको तयारी","⑤ လိပ်စာ ပြင်ဆင်ခြင်း","⑤ ঠিকানার প্রস্তুতি"),
  lead5:T("あいての じゅうしょは {先生|せんせい}に きいて {書|か}きましょう。","Ask your teacher for the other person's address, then write it.","对方的地址问老师后再写。","Hỏi thầy cô địa chỉ người nhận rồi viết.","उनको ठेगाना शिक्षकलाई सोधेर लेख्नुहोस्।","တစ်ဖက်လူ၏ လိပ်စာကို ဆရာ့ကို မေးပြီး ရေးပါ။","প্রাপকের ঠিকানা শিক্ষককে জিজ্ঞেস করে লিখুন।"),
  rowTo:T("あいて","Recipient","收件人","Người nhận","प्रापक","လက်ခံသူ","প্রাপক"),
  rowMe:T("じぶん","You (sender)","自己（寄件人）","Bạn (người gửi)","आफू (पठाउने)","ကိုယ် (ပို့သူ)","আপনি (প্রেরক)"),
  zip:T("ゆうびんばんごう","Postcode","邮政编码","Mã bưu chính","हुलाक कोड","စာပို့သင်္ကေတ","পোস্টাল কোড"),
  addr:T("じゅうしょ","Address","地址","Địa chỉ","ठेगाना","လိပ်စာ","ঠিকানা"),
  nm:T("なまえ","Name","名字","Tên","नाम","အမည်","নাম"),
  keisho:T("なまえの あと：{先生|せんせい}・{様|さま}","After the name: 先生 or 様","名字后面：先生 或 様","Sau tên: 先生 hoặc 様","नामपछि: 先生 वा 様","အမည်နောက်: 先生 သို့မဟုတ် 様","নামের পরে: 先生 বা 様"),
  kansu:T("たてがきでは、すうじを {漢字|かんじ}で {書|か}く ことが {多|おお}いです","In vertical writing, numbers are usually written in kanji","竖写时数字多用汉字写","Khi viết dọc, số thường được viết bằng chữ Hán","ठाडो लेखाइमा अङ्क प्रायः कान्जीमा लेखिन्छ","ဒေါင်လိုက်ရေးလျှင် ဂဏန်းကို ခန်းဂျိဖြင့် ရေးလေ့ရှိသည်","উল্লম্ব লেখায় সংখ্যা সাধারণত কানজিতে লেখা হয়"),
  adH:T("{住所|じゅうしょ}の {書|か}き{方|かた}：{丁目|ちょうめ}・{番|ばん}・{号|ごう}","How to write an address: chōme, ban, gō","地址的写法：丁目・番・号","Cách viết địa chỉ: chōme, ban, gō","ठेगाना लेख्ने तरिका: चोउमे, बान, गोउ","လိပ်စာ ရေးပုံ: ချိုမဲ၊ ဘန်၊ ဂို","ঠিকানা লেখার নিয়ম: চোমে, বান, গো"),
  adEx:T("「4-5-6」を、ちがう {書|か}き{方|かた}で 2つ {書|か}こう（たてがき）","Write “4-5-6” vertically in two different ways","把“4-5-6”用两种不同的写法竖写","Viết “4-5-6” theo chiều dọc bằng hai cách khác nhau","“4-5-6” लाई दुई फरक तरिकाले ठाडो लेख्नुहोस्","“4-5-6” ကို မတူသော နည်း ၂ မျိုးဖြင့် ဒေါင်လိုက် ရေးပါ","“4-5-6” দুইভাবে উল্লম্বভাবে লিখুন"),
  kansuQ:T("じぶんの じゅうしょの すうじも {漢字|かんじ}に しよう","Change the numbers in your own address into kanji too","把自己地址里的数字也改成汉字","Đổi cả số trong địa chỉ của bạn sang chữ Hán","आफ्नो ठेगानाका अङ्क पनि कान्जीमा बदल्नुहोस्","ကိုယ့်လိပ်စာထဲက ဂဏန်းကိုလည်း ခန်းဂျိသို့ ပြောင်းပါ","নিজের ঠিকানার সংখ্যাও কানজিতে বদলান"),
  sama:T("「{先生|せんせい}」と「{様|さま}」","先生 and 様","“先生”和“様”","先生 và 様","先生 र 様","先生 နှင့် 様","先生 ও 様"),
  noSama:T("{先生|せんせい}には「{様|さま}」を つけません。ともだちや かぞくには「{様|さま}」を つけます。","Don't add 様 after 先生. For friends and family, add 様.","“先生”后面不加“様”。写给朋友和家人时加“様”。","Không thêm 様 sau 先生. Với bạn bè và gia đình thì thêm 様.","先生 पछि 様 नथप्नुहोस्। साथी र परिवारलाई 様 थप्नुहोस्।","先生 နောက်တွင် 様 မထည့်ပါ။ သူငယ်ချင်းနှင့် မိသားစုကို 様 ထည့်ပါ။","先生-এর পরে 様 দেবেন না। বন্ধু ও পরিবারকে 様 দিন।"),
  // p6-9
  p6:T("⑥ みほん（うら）：ほんものと おなじ おおきさ","⑥ Model (message side): actual size","⑥ 范例（背面）：实际大小","⑥ Mẫu (mặt sau): kích thước thật","⑥ नमुना (सन्देश भाग): वास्तविक नाप","⑥ နမူနာ (စာရေးဘက်): အရွယ်အစား အမှန်","⑥ নমুনা (বার্তার দিক): আসল মাপ"),
  p7:T("⑦ したがき（うら）","⑦ Draft (message side)","⑦ 草稿（背面）","⑦ Nháp (mặt sau)","⑦ मस्यौदा (सन्देश भाग)","⑦ မူကြမ်း (စာရေးဘက်)","⑦ খসড়া (বার্তার দিক)"),
  p8:T("⑧ みほん（おもて）：ほんものと おなじ おおきさ","⑧ Model (address side): actual size","⑧ 范例（正面）：实际大小","⑧ Mẫu (mặt trước): kích thước thật","⑧ नमुना (ठेगाना भाग): वास्तविक नाप","⑧ နမူနာ (လိပ်စာဘက်): အရွယ်အစား အမှန်","⑧ নমুনা (ঠিকানার দিক): আসল মাপ"),
  p9:T("⑨ したがき（おもて）","⑨ Draft (address side)","⑨ 草稿（正面）","⑨ Nháp (mặt trước)","⑨ मस्यौदा (ठेगाना भाग)","⑨ မူကြမ်း (လိပ်စာဘက်)","⑨ খসড়া (ঠিকানার দিক)"),
  a1:T("はじめ：{大|おお}きく 2{行|ぎょう}で。「。」は {書|か}かない。","Opening: large, in 2 lines. No “。”.","开头：分两行写大一些。不写“。”。","Mở đầu: viết to, 2 dòng. Không có “。”.","सुरु: ठूलो, २ लहरमा। “。” नलेख्ने।","အစ: ကြီးကြီး ၂ ကြောင်း။ “。” မရေးပါ။","শুরু: বড় করে, ২ লাইনে। “。” নয়।"),
  a2:T("なか：④で えらんだ ことば","Middle: the sentences you chose in ④","中间：在④选的句子","Giữa: câu bạn đã chọn ở ④","बीच: ④ मा छानेका वाक्य","အလယ်: ④ တွင် ရွေးထားသော စာကြောင်း","মাঝ: ④-এ বেছে নেওয়া বাক্য"),
  a3:T("おわり：ことしも よろしく…","Closing: ことしも よろしく…","结尾：ことしも よろしく…","Kết: ことしも よろしく…","अन्त्य: ことしも よろしく…","အဆုံး: ことしも よろしく…","শেষ: ことしも よろしく…"),
  a4:T("ひづけ：すこし {下|した}から {書|か}く","Date: start a little lower","日期：从稍低的位置开始写","Ngày tháng: bắt đầu thấp hơn một chút","मिति: अलि तलबाट सुरु गर्ने","ရက်စွဲ: နည်းနည်း အောက်မှ စရေး","তারিখ: একটু নিচ থেকে শুরু"),
  a5:T("なまえ：いちばん ひだり。{下|した}に そろえる","Name: leftmost, lined up at the bottom","名字：最左边，向下对齐","Tên: ngoài cùng bên trái, căn dưới","नाम: सबैभन्दा बायाँ, तल मिलाएर","အမည်: ဘယ်ဘက်အစွန်ဆုံး၊ အောက်ခြေညှိ","নাম: একদম বাঁয়ে, নিচে মিলিয়ে"),
  a6:T(`え：あいている ところに {描|か}いても いい（${E.a} など）`,`Picture: you may draw in the empty space (e.g. a ${E.en.toLowerCase()})`,`画：可以画在空着的地方（如${E.zh}）`,`Tranh: có thể vẽ vào chỗ trống (ví dụ con ${E.vJ})`,`चित्र: खाली ठाउँमा कोर्न सकिन्छ (जस्तै ${E.ne})`,`ပုံ: နေရာလွတ်တွင် ဆွဲနိုင်သည် (ဥပမာ ${E.my})`,`ছবি: ফাঁকা জায়গায় আঁকতে পারেন (যেমন ${E.bn})`),
  m1:T("うえと したは 1cm ぐらい あける。","Leave about 1 cm at the top and bottom.","上下各留约1厘米。","Chừa khoảng 1 cm ở trên và dưới.","माथि र तल करिब १ सेमी खाली छोड्ने।","အပေါ်နှင့် အောက်တွင် ၁ စင်တီမီတာခန့် ချန်ပါ။","ওপরে ও নিচে প্রায় ১ সেমি ফাঁকা রাখুন।"),
  m2:T("あおい ちいさい もじ（よみかた）は {書|か}きません。","Don't copy the small blue letters (readings).","蓝色小字（读音）不用写。","Không chép chữ nhỏ màu xanh (cách đọc).","नीलो साना अक्षर (उच्चारण) नसार्नुहोस्।","အပြာရောင် စာလုံးသေး (အသံထွက်) ကို မကူးပါနှင့်။","নীল ছোট অক্ষর (উচ্চারণ) নকল করবেন না।"),
  modelMean:T("みほんの いみ","What the model says","范例的意思","Ý nghĩa của mẫu","नमुनाको अर्थ","နမူနာ၏ အဓိပ္ပာယ်","নমুনার অর্থ"),
  lead7:T("⑥の みほんを みながら、えんぴつで {書|か}いて みよう。","Look at model ⑥ and try writing in pencil.","一边看⑥的范例，一边用铅笔写写看。","Vừa xem mẫu ⑥ vừa viết thử bằng bút chì.","⑥ को नमुना हेर्दै पेन्सिलले लेखेर हेर्नुहोस्।","⑥ နမူနာကို ကြည့်ရင်း ခဲတံဖြင့် ရေးကြည့်ပါ။","⑥-এর নমুনা দেখে পেন্সিলে লিখে দেখুন।"),
  lead9:T("⑧の みほんを みながら、えんぴつで {書|か}いて みよう。","Look at model ⑧ and try writing in pencil.","一边看⑧的范例，一边用铅笔写写看。","Vừa xem mẫu ⑧ vừa viết thử bằng bút chì.","⑧ को नमुना हेर्दै पेन्सिलले लेखेर हेर्नुहोस्।","⑧ နမူနာကို ကြည့်ရင်း ခဲတံဖြင့် ရေးကြည့်ပါ။","⑧-এর নমুনা দেখে পেন্সিলে লিখে দেখুন।"),
  order:T("{書|か}く じゅんばん","Writing order","书写顺序","Thứ tự viết","लेख्ने क्रम","ရေးရမည့် အစီအစဉ်","লেখার ক্রম"),
  b1:T("あいての ゆうびんばんごう：あかい わくに 1つずつ","Recipient's postcode: one digit in each red box","收件人邮编：红框里一格写一个数字","Mã bưu chính người nhận: mỗi ô đỏ một số","प्रापकको हुलाक कोड: हरेक रातो कोठामा एउटा अङ्क","လက်ခံသူ၏ စာပို့သင်္ကေတ: အနီကွက်တစ်ကွက်လျှင် ဂဏန်းတစ်လုံး","প্রাপকের পোস্টাল কোড: প্রতিটি লাল ঘরে একটি সংখ্যা"),
  b2:T("あいての じゅうしょ：みぎの はしから すこし あけて","Recipient's address: a little in from the right edge","收件人地址：离右边稍微空一点","Địa chỉ người nhận: cách mép phải một chút","प्रापकको ठेगाना: दायाँ किनाराबाट अलि छोडेर","လက်ခံသူ၏ လိပ်စာ: ညာဘက်အစွန်မှ နည်းနည်းခွာ၍","প্রাপকের ঠিকানা: ডান কিনারা থেকে একটু দূরে"),
  b3:T("あいての なまえ：まんなかに いちばん {大|おお}きく","Recipient's name: in the centre, the largest","收件人名字：在正中间，写得最大","Tên người nhận: ở giữa, to nhất","प्रापकको नाम: बीचमा, सबैभन्दा ठूलो","လက်ခံသူ၏ အမည်: အလယ်တွင် အကြီးဆုံး","প্রাপকের নাম: মাঝখানে, সবচেয়ে বড়"),
  b4:T("じぶんの じゅうしょ：ひだりの {下|した}に {小|ちい}さく","Your address: small, at the lower left","自己的地址：在左下方写小一点","Địa chỉ của bạn: nhỏ, ở phía dưới bên trái","आफ्नो ठेगाना: तल बायाँ, सानो","ကိုယ့်လိပ်စာ: ဘယ်ဘက်အောက်တွင် သေးသေး","আপনার ঠিকানা: নিচে বাঁয়ে, ছোট করে"),
  b5:T("じぶんの なまえ：じゅうしょの ひだり","Your name: to the left of your address","自己的名字：在地址的左边","Tên bạn: bên trái địa chỉ","आफ्नो नाम: ठेगानाको बायाँ","ကိုယ့်အမည်: လိပ်စာ၏ ဘယ်ဘက်","আপনার নাম: ঠিকানার বাঁয়ে"),
  b6:T("じぶんの ゆうびんばんごう","Your postcode","自己的邮编","Mã bưu chính của bạn","आफ्नो हुलाक कोड","ကိုယ့်စာပို့သင်္ကေတ","আপনার পোস্টাল কোড"),
  b7:T("ふつうの はがきの ときだけ：きっての {下|した}に あかで「{年賀|ねんが}」","Only on an ordinary postcard: 年賀 in red under the stamp","只有普通明信片才要：在邮票下方用红字写“年贺”","Chỉ với bưu thiếp thường: viết “年賀” màu đỏ dưới tem","साधारण पोस्टकार्डमा मात्र: टिकटमुनि रातोले “年賀”","သာမန်ပို့စကတ်မှသာ: တံဆိပ်ခေါင်းအောက်တွင် အနီဖြင့် “年賀”","শুধু সাধারণ পোস্টকার্ডে: ডাকটিকিটের নিচে লাল কালিতে “年賀”"),
  stampL:T("きって","stamp","邮票","tem","टिकट","တံဆိပ်ခေါင်း","ডাকটিকিট"),
  picL:T("え","picture","画","tranh","चित्र","ပုံ","ছবি"),
  ruler:T("{先生|せんせい}へ：「じっさいの サイズ（100%）」で {印刷|いんさつ}してください。この せんが 10cm です。"),
  // p10
  p10:T("⑩ ほんものの はがきに {書|か}こう","⑩ Write on the real postcard","⑩ 写在真的明信片上","⑩ Viết lên bưu thiếp thật","⑩ साँच्चिकै पोस्टकार्डमा लेख्नुहोस्","⑩ တကယ့် ပို့စကတ်ပေါ် ရေးပါ","⑩ আসল পোস্টকার্ডে লিখুন"),
  s1:T("⑥と ⑧の みほんを となりに おいて {書|か}きます。","Put models ⑥ and ⑧ next to you while you write.","把⑥和⑧的范例放在旁边写。","Đặt mẫu ⑥ và ⑧ bên cạnh rồi viết.","⑥ र ⑧ का नमुना छेउमा राखेर लेख्नुहोस्।","⑥ နှင့် ⑧ နမူနာကို ဘေးတွင် ထားပြီး ရေးပါ။","⑥ ও ⑧-এর নমুনা পাশে রেখে লিখুন।"),
  s2:T("ペン（ボールペンなど）で ていねいに {書|か}きます。","Write carefully with a pen (such as a ballpoint pen).","用笔（圆珠笔等）认真地写。","Viết cẩn thận bằng bút (bút bi v.v.).","कलम (बलपोइन्ट आदि) ले राम्ररी लेख्नुहोस्।","ဘောပင် စသည်ဖြင့် ဂရုတစိုက် ရေးပါ။","কলম (বলপয়েন্ট ইত্যাদি) দিয়ে যত্ন করে লিখুন।"),
  s3:T("まちがえたら {先生|せんせい}に いいましょう。","If you make a mistake, tell your teacher.","写错了就告诉老师。","Nếu viết sai, hãy nói với thầy cô.","गल्ती भए शिक्षकलाई भन्नुहोस्।","မှားလျှင် ဆရာကို ပြောပါ။","ভুল হলে শিক্ষককে বলুন।"),
  s4:T(`12{月|がつ}${BY}{日|にち}までに ポストに {入|い}れます。`,`Put it in a postbox by December ${BY}.`,`12月${BY}日前投进邮筒。`,`Bỏ vào hòm thư trước ngày ${BY}/12.`,`डिसेम्बर ${ld(BY,"ne")} भित्र हुलाक बाकसमा हाल्नुहोस्।`,`ဒီဇင်ဘာ ${ld(BY,"my")} ရက်အထိ စာတိုက်ပုံးထဲ ထည့်ပါ။`,`${ld(BY,"bn")} ডিসেম্বরের মধ্যে ডাকবাক্সে ফেলুন।`),
  check:T("だす まえに チェック","Check before you send it","寄出前检查","Kiểm tra trước khi gửi","पठाउनुअघि जाँच","မပို့မီ စစ်ဆေးပါ","পাঠানোর আগে যাচাই"),
  checks:[
    T("はじめの ことばを {大|おお}きく {書|か}いた","I wrote the opening words large","开头的话写得大","Tôi đã viết lời mở đầu to","सुरुका शब्द ठूलो लेखेँ","အစစကားကို ကြီးကြီး ရေးခဲ့သည်","শুরুর কথা বড় করে লিখেছি"),
    T("はじめの ことばの あとに「。」が ない","There is no “。” after the opening words","开头的话后面没有“。”","Không có “。” sau lời mở đầu","सुरुका शब्दपछि “。” छैन","အစစကားနောက်တွင် “。” မရှိ","শুরুর কথার পরে “。” নেই"),
    T("あいての なまえを まんなかに {大|おお}きく {書|か}いた","I wrote their name large in the centre","收件人名字写在中间，写得大","Tôi đã viết tên người nhận to ở giữa","उनको नाम बीचमा ठूलो लेखेँ","တစ်ဖက်လူ၏ အမည်ကို အလယ်တွင် ကြီးကြီး ရေးခဲ့သည်","প্রাপকের নাম মাঝখানে বড় করে লিখেছি"),
    T("「{先生|せんせい}{様|さま}」に なっていない","It doesn't say 先生様","没有写成“先生様”","Không viết thành 先生様","先生様 लेखिएको छैन","先生様 ဟု မရေးထား","先生様 লেখা হয়নি"),
    T("ゆうびんばんごうを 2つ {書|か}いた（あいて・じぶん）","I wrote both postcodes (theirs and mine)","写了两个邮编（对方和自己）","Tôi đã viết cả 2 mã bưu chính (người nhận và của mình)","दुवै हुलाक कोड लेखेँ (उनको र मेरो)","စာပို့သင်္ကေတ ၂ ခုလုံး ရေးခဲ့သည် (တစ်ဖက်လူနှင့် ကိုယ်)","দুটি পোস্টাল কোডই লিখেছি (প্রাপক ও নিজের)"),
    T("じぶんの なまえを {書|か}いた（うら と おもて）","I wrote my name (on both sides)","写了自己的名字（背面和正面）","Tôi đã viết tên mình (cả hai mặt)","आफ्नो नाम लेखेँ (दुवै भागमा)","ကိုယ့်အမည်ကို ရေးခဲ့သည် (နှစ်ဘက်လုံး)","নিজের নাম লিখেছি (দুই দিকেই)")
  ],
  furi:T("ふりかえり","Looking back","回顾","Nhìn lại","पुनरावलोकन","ပြန်လည်သုံးသပ်ခြင်း","ফিরে দেখা"),
  furiL:T("できた ◎　だいたい できた ○　もう すこし △","Did it well ◎　Mostly ○　Need more practice △","做得好◎　基本做到○　还要努力△","Làm tốt ◎　Phần lớn ○　Cần cố thêm △","राम्रो ◎　धेरैजसो ○　अझै अभ्यास △","ကောင်း ◎　အတော်အသင့် ○　ထပ်ကြိုးစား △","ভালো ◎　মোটামুটি ○　আরও অনুশীলন △"),
  evals:[
    T("{年賀状|ねんがじょう}が なにか わかった","I understand what a nengajō is","知道了什么是年贺状","Tôi hiểu nengajō là gì","नेन्गाजो के हो बुझेँ","နင်ဂါဂျောဆိုတာ ဘာလဲ သိပြီ","নেনগাজো কী বুঝেছি"),
    T("ひらがなを ていねいに {書|か}けた","I wrote hiragana neatly","平假名写得很认真","Tôi viết hiragana cẩn thận","हिरागाना राम्ररी लेखेँ","ဟီရာဂါနကို သေသေချာချာ ရေးနိုင်ခဲ့","হিরাগানা যত্ন করে লিখেছি"),
    T("みほんを みて、ひとりで {書|か}けた","I could write it by myself, looking at the model","看着范例自己写出来了","Tôi tự viết được khi nhìn mẫu","नमुना हेरेर आफैँ लेख्न सकेँ","နမူနာကို ကြည့်ပြီး ကိုယ်တိုင် ရေးနိုင်ခဲ့","নমুনা দেখে নিজে লিখতে পেরেছি"),
    T("あてなを ただしく {書|か}けた","I wrote the address correctly","正确地写了收件人地址和名字","Tôi viết địa chỉ đúng","ठेगाना सही लेखेँ","လိပ်စာကို မှန်ကန်စွာ ရေးနိုင်ခဲ့","ঠিকানা সঠিকভাবে লিখেছি")
  ],
  feel:T("たのしかった こと・むずかしかった こと","What was fun, what was hard","开心的事、难的事","Điều vui, điều khó","रमाइलो र गाह्रो लागेका कुरा","ပျော်ခဲ့သည်များ၊ ခက်ခဲ့သည်များ","কী মজার ছিল, কী কঠিন ছিল"),
  teacher:T("{先生|せんせい}から","From the teacher","老师的话","Lời thầy cô","शिक्षकबाट","ဆရာထံမှ","শিক্ষকের মন্তব্য")
};

const S2 = {
  appQ:T("アプリで {音声|おんせい}を {聞|き}こう","Listen in the app","用应用听声音","Nghe âm thanh trong ứng dụng","एपमा आवाज सुन्नुहोस्","အက်ပ်တွင် အသံ နားထောင်ပါ","অ্যাপে শব্দ শুনুন"),
  adH0:T("","How to write addresses","地址的写法","Cách viết địa chỉ","ठेगाना लेख्ने तरिका","လိပ်စာ ရေးပုံ","ঠিকানা লেখার নিয়ম"),
  o5b:T("「1-2-3」は「1{丁目|ちょうめ}2{番|ばん}3{号|ごう}」を みじかく {書|か}いた もの。","“1-2-3” is the short form of 1丁目2番3号.","“1-2-3”是“1丁目2番3号”的简写。","“1-2-3” là cách viết ngắn của 1丁目2番3号.","“1-2-3” भनेको 1丁目2番3号 को छोटो रूप हो।","“1-2-3” သည် 1丁目2番3号 ၏ အတိုရေးပုံ ဖြစ်သည်။","“1-2-3” হলো 1丁目2番3号-এর সংক্ষিপ্ত রূপ।"),
  obo:T("おぼえよう（テストに でます）","Remember (this will be on the test)","要记住（考试会考）","Hãy nhớ (sẽ có trong bài kiểm tra)","सम्झनुहोस् (परीक्षामा आउँछ)","မှတ်ထားပါ (စာမေးပွဲတွင် ပါမည်)","মনে রাখুন (পরীক্ষায় আসবে)"),
  o1a:T("1{月|がつ}1{日|ついたち}に とどくように {出|だ}す。","Send it so that it arrives on January 1.","要让它在1月1日送到。","Gửi sao cho thiệp đến vào ngày 1/1.","जनवरी १ मा पुग्ने गरी पठाउने।","ဇန်နဝါရီ ၁ ရက်တွင် ရောက်အောင် ပို့သည်။","১ জানুয়ারিতে পৌঁছানোর মতো করে পাঠাতে হয়।"),
  o1b:T("うら＝メッセージ　おもて＝あてな","Back = message, front = address","背面＝正文，正面＝收件人","Mặt sau = lời nhắn, mặt trước = địa chỉ","पछाडि = सन्देश, अगाडि = ठेगाना","နောက်ကျော = စာ၊ ရှေ့ = လိပ်စာ","পেছন = বার্তা, সামনে = ঠিকানা"),
  o2a:T("はじめの ことば（{賀詞|がし}）は {大|おお}きく {書|か}く。「。」は つけない。","Write the opening words (greeting) large. No “。”.","开头的话（贺词）写大，不加“。”。","Viết lời mở đầu (lời chúc) to. Không có “。”.","सुरुका शब्द (शुभकामना) ठूलो लेख्ने। “。” नलगाउने।","အစစကား (နှုတ်ခွန်းဆက်) ကို ကြီးကြီး ရေးသည်။ “。” မထည့်ပါ။","শুরুর কথা (শুভেচ্ছা) বড় করে লিখুন। “。” নয়।"),
  o2c:T("{字|じ}の {形|かたち}・{大|おお}きさ・ならべ{方|かた}に {気|き}を つける。","Pay attention to the shape, size and arrangement of the characters.","注意字形、大小和排列。","Chú ý hình dáng, kích cỡ và cách sắp xếp chữ.","अक्षरको आकार, साइज र मिलानमा ध्यान दिने।","စာလုံး၏ ပုံသဏ္ဌာန်၊ အရွယ်နှင့် စီပုံကို ဂရုစိုက်ပါ။","অক্ষরের আকৃতি, মাপ ও সাজানোয় খেয়াল রাখুন।"),
  o3a:T("ていねいな いいかた：ありがとう → ありがとうございます","Polite form: ありがとう → ありがとうございます","礼貌说法：ありがとう → ありがとうございます","Cách nói lịch sự: ありがとう → ありがとうございます","शिष्ट रूप: ありがとう → ありがとうございます","ယဉ်ကျေးသော ပြောပုံ: ありがとう → ありがとうございます","ভদ্র রূপ: ありがとう → ありがとうございます"),
  o3b:T("もっと ていねい：おねがいします → おねがいいたします","Even more polite: おねがいします → おねがいいたします","更礼貌：おねがいします → おねがいいたします","Lịch sự hơn: おねがいします → おねがいいたします","अझ शिष्ट: おねがいします → おねがいいたします","ပို၍ ယဉ်ကျေး: おねがいします → おねがいいたします","আরও ভদ্র: おねがいします → おねがいいたします"),
  o4a:T("あいてに あわせて ことばを えらぶ。{先生|せんせい}には ていねいな ことば。","Choose words that suit the person. Use polite words for a teacher.","根据对象选词。给老师用礼貌的说法。","Chọn từ phù hợp với người nhận. Với thầy cô dùng lời lịch sự.","व्यक्तिअनुसार शब्द छान्ने। शिक्षकलाई शिष्ट शब्द।","တစ်ဖက်လူနှင့် လိုက်အောင် စကားလုံး ရွေးပါ။ ဆရာကို ယဉ်ကျေးသော စကား။","ব্যক্তি অনুযায়ী শব্দ বাছুন। শিক্ষককে ভদ্র শব্দ।"),
  o4b:T("つたえたい ことを 1つ きめて {書|か}く。","Decide on one thing you want to tell, then write it.","先决定一件想说的事再写。","Chọn một điều muốn nói rồi viết.","भन्न चाहेको एउटा कुरा तय गरेर लेख्ने।","ပြောချင်သည့် အကြောင်းတစ်ခု ဆုံးဖြတ်ပြီး ရေးပါ။","যা বলতে চান তার একটি ঠিক করে লিখুন।"),
  o5a:T("{先生|せんせい}には「{様|さま}」を つけない。","Don't add 様 after 先生.","“先生”后面不加“様”。","Không thêm 様 sau 先生.","先生 पछि 様 नथप्ने।","先生 နောက်တွင် 様 မထည့်ပါ။","先生-এর পরে 様 নয়।"),
  kotsu:T("きれいに 見える コツ","Tips for neat writing","写得好看的诀窍","Mẹo để chữ đẹp","सफा देखिने उपाय","လှလှ မြင်ရအောင် နည်းလမ်း","সুন্দর দেখানোর কৌশল"),
  k1:T("{行|ぎょう}の まんなかを まっすぐに そろえる。","Keep the centre of each column in a straight line.","每一行的中心对齐、写直。","Giữ phần giữa của mỗi cột thẳng hàng.","हरेक लहरको बीच सीधा मिलाउने।","ကော်လံတိုင်း၏ အလယ်ကို တည့်တည့် ညှိပါ။","প্রতিটি কলামের মাঝ বরাবর সোজা রাখুন।"),
  k2:T("{字|じ}の {大|おお}きさを そろえる（はじめの ことばは {大|おお}きく）。","Keep characters the same size (the opening words larger).","字的大小一致（开头的话写大）。","Giữ chữ cùng cỡ (lời mở đầu to hơn).","अक्षरको साइज मिलाउने (सुरुका शब्द ठूलो)।","စာလုံးအရွယ်ကို တူအောင် (အစစကား ပိုကြီး)။","অক্ষরের মাপ সমান রাখুন (শুরুর কথা বড়)।"),
  k3:T("{行|ぎょう}と {行|ぎょう}の あいだを おなじに する。","Keep the same space between columns.","行与行之间的距离相同。","Giữ khoảng cách giữa các cột bằng nhau.","लहरबीचको दूरी उस्तै राख्ने।","ကော်လံကြား အကွာအဝေး တူအောင် ထားပါ။","কলামগুলোর মাঝে সমান ফাঁক রাখুন।"),
  k4:T("{大|おお}きさの じゅん：あいての なまえ ＞ あいての じゅうしょ ＞ じぶんの じゅうしょ","Size order: their name > their address > your address","大小顺序：对方名字＞对方地址＞自己的地址","Thứ tự cỡ chữ: tên người nhận > địa chỉ người nhận > địa chỉ của bạn","साइज क्रम: उनको नाम > उनको ठेगाना > आफ्नो ठेगाना","အရွယ်အစီအစဉ်: တစ်ဖက်လူ၏ အမည် > တစ်ဖက်လူ၏ လိပ်စာ > ကိုယ့်လိပ်စာ","মাপের ক্রম: প্রাপকের নাম > প্রাপকের ঠিকানা > আপনার ঠিকানা"),
  p11:T("⑪ たしかめ もんだい（テストの れんしゅう）","⑪ Check questions (test practice)","⑪ 确认题（考试练习）","⑪ Câu hỏi kiểm tra (luyện thi)","⑪ जाँच प्रश्न (परीक्षा अभ्यास)","⑪ စစ်ဆေးမေးခွန်း (စာမေးပွဲ လေ့ကျင့်ခန်း)","⑪ যাচাই প্রশ্ন (পরীক্ষার অনুশীলন)"),
  tq1:T("ただしい ほうに ○を つけよう。","Circle the correct one.","圈出正确的一项。","Khoanh tròn câu đúng.","सही विकल्पमा ○ लगाउनुहोस्।","မှန်သည့်ဘက်ကို ○ ဝိုင်းပါ။","সঠিকটিতে ○ দিন।"),
  tq1a:T("はじめの ことば","The opening words","开头的话","Lời mở đầu","सुरुका शब्द","အစစကား","শুরুর কথা"),
  tq1b:T("{先生|せんせい}への あてな","Addressing a teacher","写给老师的收件人姓名","Tên người nhận là thầy cô","शिक्षकलाई ठेगाना","ဆရာထံ လိပ်စာ","শিক্ষকের নাম লেখা"),
  tq1c:T("「さくら{町|ちょう}1-2-3」の「2」","The “2” in さくら町1-2-3","“さくら町1-2-3”中的“2”","Số “2” trong さくら町1-2-3","さくら町1-2-3 मा “2”","さくら町1-2-3 ရှိ “2”","さくら町1-2-3-এর “2”"),
  tq1d:T("あいての なまえを {書|か}く {面|めん}","The side for their name","写对方名字的一面","Mặt viết tên người nhận","उनको नाम लेख्ने भाग","တစ်ဖက်လူ၏ အမည် ရေးသည့်ဘက်","প্রাপকের নাম লেখার দিক"),
  tq2:T("ていねいな いいかたに なおそう。","Change these into the polite form.","改成礼貌的说法。","Đổi sang cách nói lịch sự.","शिष्ट रूपमा बदल्नुहोस्।","ယဉ်ကျေးသော ပြောပုံသို့ ပြောင်းပါ။","ভদ্র রূপে বদলান।"),
  tq3:T("{年賀状|ねんがじょう}の じゅんばんに なるように、（　）に 1〜5を {書|か}こう。","Write 1–5 in the brackets to show the order on a nengajō.","按年贺状的顺序在（　）里写1～5。","Viết 1–5 vào ngoặc theo thứ tự trên nengajō.","नेन्गाजोको क्रमअनुसार（　）मा १–५ लेख्नुहोस्।","နင်ဂါဂျော၏ အစီအစဉ်အတိုင်း（　）တွင် ၁–၅ ရေးပါ။","নেনগাজোর ক্রম অনুযায়ী（　）-এ ১–৫ লিখুন।"),
  tq4:T("{先生|せんせい}に {出|だ}す {年賀状|ねんがじょう}です。なおした ほうが いい ところが 3つ あります。どう なおしますか。","This nengajō is for a teacher. There are 3 things to fix. How would you fix them?","这是寄给老师的年贺状。有3处需要修改。怎么改？","Đây là nengajō gửi thầy cô. Có 3 chỗ cần sửa. Bạn sửa thế nào?","यो शिक्षकलाई पठाउने नेन्गाजो हो। सच्याउनुपर्ने ३ ठाउँ छन्। कसरी सच्याउने?","ဆရာထံ ပို့မည့် နင်ဂါဂျောဖြစ်သည်။ ပြင်သင့်သည့်နေရာ ၃ ခု ရှိသည်။ ဘယ်လို ပြင်မလဲ။","এটি শিক্ষককে পাঠানোর নেনগাজো। ঠিক করার মতো ৩টি জায়গা আছে। কীভাবে ঠিক করবেন?"),
  tq5:T("{先生|せんせい}に、ことし がんばりたい ことを つたえる 1{文|ぶん}を {書|か}こう。","Write one sentence telling your teacher what you want to do your best at this year.","写一句话，告诉老师你今年想努力做的事。","Viết một câu nói với thầy cô điều bạn muốn cố gắng năm nay.","यो वर्ष मेहनत गर्न चाहेको कुरा शिक्षकलाई भन्ने एउटा वाक्य लेख्नुहोस्।","ယခုနှစ် ကြိုးစားချင်သည့်အရာကို ဆရာထံ ပြောသည့် စာကြောင်း တစ်ကြောင်း ရေးပါ။","এ বছর যা নিয়ে চেষ্টা করতে চান, তা শিক্ষককে জানিয়ে একটি বাক্য লিখুন।"),
  tag1:T("{知識|ちしき}・{技能|ぎのう}"), tag2:T("{思考|しこう}・{判断|はんだん}・{表現|ひょうげん}")
};
const PARTL = {
  hajime:T("はじめ","Opening","开头","Mở đầu","सुरु","အစ","শুরু"),
  naka:T("なか","Middle","中间","Giữa","बीच","အလယ်","মাঝ"),
  owari:T("おわり","Closing","结尾","Kết","अन्त्य","အဆုံး","শেষ"),
  hiduke:T("ひづけ","Date","日期","Ngày tháng","मिति","ရက်စွဲ","তারিখ"),
  namae:T("なまえ","Name","名字","Tên","नाम","အမည်","নাম")
};

/* ---------- parts ---------- */
const head = (n, o) => `<header class="wh"><div class="wt">${rb(S.title.ja)}${LG?`<small lang="${LG}">${esc(S.title[LG])}</small>`:""}</div>
  <div class="prog">${Array.from({length:NPAGE},(_,i)=>`<i class="${i+1===n?"on":i+1<n?"done":""}"></i>`).join("")}</div>
  <div class="wn"><span class="lab">${rb(S.kumi.ja)}</span><span class="fill k"></span><span class="lab">${rb(S.name.ja)}</span><span class="fill n">${KEY?'<span class="ans">（解答例）</span>':""}</span></div></header>
  <h2 class="ws-h">${J(o)}</h2>`;
const box = (ch, cls) => `<span class="mb ${cls||""}">${ch ? `<b>${esc(ch)}</b>` : ""}</span>`;
// たての ますの 列：chars を cls（mi=みほん / tr=なぞる / ""=かく）で 並べる
const mcol = (chars, n, cls, label) => `<div class="mcol">${label?`<div class="ml">${label}</div>`:""}<div class="mcb">${Array.from({length:n},(_,i)=>box(chars[i]||"", cls)).join("")}</div></div>`;
const LBL = {mi:"みほん", tr:"なぞる", w:"かく"};
const band = (txt, cols, sz) => { const ch = [...txt]; return `<div class="band" style="--m:${sz}mm">${cols.map(c => mcol(c==="w"?[]:ch, ch.length, c==="w"?"":c, LBL[c])).join("")}</div>`; };
const meanLine = (o, ja) => LG && o && o[LG] ? `<p class="mean"><span class="mk">${rb(S.meaning.ja)}</span><span lang="${LG}">${esc(o[LG])}</span></p>` : "";
const opts = (arr, ok) => `<div class="opts">${arr.map((t,i)=>`<span class="opt${KEY&&i===ok?" ok":""}">${rb(t)}</span>`).join("")}</div>`;
const lines = n => `<div class="lines">${"<div></div>".repeat(n)}</div>`;
const ck = on => `<span class="ckb">${KEY&&on?'<span class="ans">✓</span>':""}</span>`;

const kot = (...os) => `<div class="obo kt"><div class="obh">✎ ${J(S2.kotsu)}</div><ul>${os.map(o=>`<li>${J(o)}</li>`).join("")}</ul></div>`;
const obo = (...os) => `<div class="obo"><div class="obh">★ ${J(S2.obo)}</div><ul>${os.map(o=>`<li>${J(o)}</li>`).join("")}</ul></div>`;
/* ---------- postcard (100×148mm) ---------- */
// 縦書きの列：r=右端からの位置(mm), w=列の幅, t=上端, b=下端(下そろえ), s=文字の大きさ
const vc = (txt, o) => `<div class="vc ${o.cls||""}" style="right:${o.r}mm;${o.b!=null?`bottom:${o.b}mm`:`top:${o.t}mm`};width:${o.w}mm;font-size:${o.s}mm;line-height:${o.w}mm;${o.ls!=null?`letter-spacing:${o.ls}mm;`:""}">${txt}</div>`;
const badge = (n, x, y) => `<span class="bdg" style="left:${x}mm;top:${y}mm">${n}</span>`;
// 郵便番号枠（日本郵便の仕様：上端から12mm・右端から8mm。枠の大きさは目安）
const ZIP = {t:12, r:8, w:5.7, h:8, g:1.3, hy:3.4};
function zipBoxes(d, o){
  o = Object.assign({}, ZIP, o||{}); const dd = (d||"").replace(/\D/g,"");
  let html = "", r = o.r;
  for(let i = 6; i >= 0; i--){
    html += `<span class="zb${i<3?" big":""}" style="right:${r}mm;top:${o.t}mm;width:${o.w}mm;height:${o.h}mm;font-size:${o.h*0.72}mm">${dd[i]||""}</span>`;
    r += o.w + (i === 3 ? o.hy : o.g);
  }
  const hx = o.r + 4*o.w + 3*o.g + o.hy/2;
  html += `<span class="zhy" style="right:${hx-1}mm;top:${o.t+o.h/2}mm"></span>`;
  return html;
}
const SZIP = {t:138.5, r:62, w:4.2, h:5.6, g:1, hy:2.4}; // 差出人の郵便番号枠（年賀はがきの左下。位置は目安）
const tateNum = s => s.replace(/\d/g, d => "〇一二三四五六七八九"[d]).replace(/-/g, "ー");
const addrParts = a => [tateNum(a.toAddr1||""), a.toAddr2||""];

const BACK = { // うらの 列の 位置（みほんと 型で 共通）
  c1:{r:8, w:14.5, t:13, s:12.2}, c2:{r:22.5, w:14.5, t:13, s:12.2},
  c3:{r:41, w:9.5, t:17, s:6.9}, c4:{r:50.5, w:9.5, t:17, s:6.9}, c5:{r:60, w:9.5, t:17, s:6.9},
  c6:{r:73, w:9, t:62, s:6}, c7:{r:82, w:11, b:12, s:7.6},
  pic:{l:7, t:12, w:24, h:42}
};
function cardBack(model){
  const B = BACK; let h = `<div class="card back">`;
  if(model){
    h += vc("あけまして", B.c1) + vc("おめでとうございます", B.c2);
    h += vc("いつもありがとうございます。", B.c3) + vc(`ことしがんばりたいことは${MODEL_WORD}です。`, B.c4) + vc(X1.ja, B.c5);
    h += vc(rb(EASY.date), Object.assign({cls:"date"}, B.c6)) + vc(rb(SNR), Object.assign({cls:"nm"}, B.c7));
    h += `<div class="pic" style="left:${B.pic.l}mm;top:${B.pic.t}mm;width:${B.pic.w}mm;height:${B.pic.h}mm">${sheep()}</div>`;
    h += badge("①", 100-B.c2.r-B.c2.w+6, 4.5) + badge("②", 100-B.c4.r-4, 8.5) + badge("③", 100-B.c5.r-B.c5.w+2.2, 8.5) + badge("④", 100-B.c6.r-B.c6.w+2, 55) + badge("⑤", 100-B.c7.r-B.c7.w+2.5, 99) + badge("⑥", 1.2, 4.5);
  }else{
    // 型：列の めやす（うすい線）と 番号
    const cols = [["c1","①"],["c2",""],["c3","②"],["c4",""],["c5","③"],["c6","④"],["c7","⑤"]];
    cols.forEach(([k, n]) => { const c = B[k]; h += `<div class="guide" style="right:${c.r}mm;width:${c.w}mm;top:${k==="c6"?c.t:11}mm;bottom:${k==="c7"?10:12}mm"></div>`; if(n) h += `<span class="gn" style="right:${c.r + (k==="c1"? c.w : 0) + (k==="c1"?-3:c.w/2-2)}mm;top:4.6mm">${n}</span>`; });
    h += `<div class="pic g" style="left:${B.pic.l}mm;top:${B.pic.t}mm;width:${B.pic.w}mm;height:${B.pic.h}mm"><span>⑥ ${rb(S.picL.ja)}</span></div>`;
  }
  return h + `</div>`;
}
function cardFront(model){
  const a = SA; let h = `<div class="card front">`;
  h += `<div class="stamp" style="left:6mm;top:6mm;width:22mm;height:26mm"><span>${rb(S.stampL.ja)}</span></div>`;
  h += zipBoxes(model ? a.toZip : "") + zipBoxes(model ? a.fromZip : "", SZIP);
  if(model){
    const [l1, l2] = addrParts(a);
    h += vc(l1, {r:9, w:8.5, t:25, s:6.1}) + vc(l2, {r:17.5, w:8.5, t:37, s:6.1});
    h += vc(`${esc(a.toName.replace(/\s+/," "))}　${a.keisho}`, {r:42.5, w:15, t:26, s:11.4, ls:0.4});
    h += vc(tateNum(a.fromAddr1), {r:70, w:6.5, t:66, s:4.3}) + vc(rb(SNR), {r:77, w:9, b:13.5, s:6.6, cls:"nm"});
    h += `<div class="nenga" style="left:10.5mm;top:34.5mm">${"年賀"}</div>`;
    h += badge("①", 52, 4.5) + badge("②", 89.5, 20) + badge("③", 44, 19.5) + badge("④", 30, 59) + badge("⑤", 17.5, 95) + badge("⑥", 20, 133) + badge("⑦", 4, 34);
  }else{
    h += `<div class="guide box" style="right:8.5mm;width:17.5mm;top:24mm;bottom:22mm"><span>②</span></div>`;
    h += `<div class="guide box" style="right:41.5mm;width:17mm;top:24mm;bottom:16mm"><span>③</span></div>`;
    h += `<div class="guide box" style="right:69mm;width:8mm;top:62mm;bottom:12mm"><span>④</span></div>`;
    h += `<div class="guide box" style="right:77mm;width:10mm;top:86mm;bottom:12mm"><span>⑤</span></div>`;
    h += `<div class="nenga g" style="left:10.5mm;top:34.5mm">⑦</div>`;
    h += `<span class="gn" style="right:20mm;top:4.5mm">①</span><span class="gn" style="right:63mm;top:131.5mm">⑥</span>`;
  }
  return h + `</div>`;
}
function sheep(){ // 干支（未）の かんたんな え。ほかの 年は「え」の わくだけ。
  if(E.k !== "未") return `<span class="pl">${rb(S.picL.ja)}</span>`;
  return `<svg viewBox="0 0 60 60" width="100%" height="100%"><g fill="#fff" stroke="#555" stroke-width="1.4">
  <circle cx="30" cy="34" r="11"/><circle cx="20" cy="31" r="8"/><circle cx="40" cy="31" r="8"/><circle cx="24" cy="41" r="8"/><circle cx="36" cy="41" r="8"/><circle cx="30" cy="25" r="8"/></g>
  <ellipse cx="30" cy="31" rx="6.5" ry="8" fill="#f3e3d0" stroke="#555" stroke-width="1.2"/><circle cx="27.6" cy="30" r="1" fill="#333"/><circle cx="32.4" cy="30" r="1" fill="#333"/>
  <path d="M28 35 q2 1.6 4 0" fill="none" stroke="#333" stroke-width="1"/><path d="M23 26 q-5 -1 -6 4 q4 1 6 -1" fill="#f3e3d0" stroke="#555"/><path d="M37 26 q5 -1 6 4 q-4 1 -6 -1" fill="#f3e3d0" stroke="#555"/>
  <line x1="25" y1="48" x2="25" y2="54" stroke="#555" stroke-width="1.6"/><line x1="35" y1="48" x2="35" y2="54" stroke="#555" stroke-width="1.6"/></svg>`;
}
const ruler = () => `<div class="ruler"><div class="rl">${Array.from({length:11},(_,i)=>`<i style="left:${i*10}mm"></i>`).join("")}<span>10cm</span></div><p>${rb(S.ruler.ja)}</p></div>`;
const annot = (items) => `<ol class="ann">${items.map(([n,o])=>`<li><span class="bdg s">${n}</span><div>${J(o)}</div></li>`).join("")}</ol>`;

/* ---------- pages ---------- */
const ICON_POST = `<svg viewBox="0 0 40 52" width="15mm" height="19mm"><rect x="6" y="8" width="28" height="34" rx="3" fill="#d22"/><path d="M6 14 q14 -14 28 0" fill="#d22"/><rect x="11" y="16" width="18" height="3" rx="1.5" fill="#fff"/><rect x="13" y="25" width="14" height="9" fill="#fff" opacity=".85"/><text x="20" y="32.5" font-size="6.5" text-anchor="middle" fill="#d22" font-weight="bold">〒</text><rect x="11" y="42" width="4" height="8" fill="#555"/><rect x="25" y="42" width="4" height="8" fill="#555"/></svg>`;
const ICON_HOME = `<svg viewBox="0 0 52 48" width="17mm" height="16mm"><path d="M4 24 L26 5 L48 24" fill="none" stroke="#444" stroke-width="3" stroke-linejoin="round"/><rect x="10" y="22" width="32" height="22" fill="#fff6e8" stroke="#444" stroke-width="2"/><rect x="22" y="30" width="9" height="14" fill="#c96" stroke="#444" stroke-width="1.5"/><rect x="31" y="14" width="10" height="7" fill="#fff" stroke="#d22" stroke-width="1.5"/><text x="36" y="20" font-size="5" text-anchor="middle" fill="#d22">1/1</text></svg>`;

const etoOpts = [E, ETO[(ETO.indexOf(E)+3)%12], ETO[(ETO.indexOf(E)+9)%12]];
const etoRot = [etoOpts[1], etoOpts[0], etoOpts[2]];
const page1 = `<section class="page">${head(1, S.p1)}
 <div class="p1top">
  <ul class="facts"><li>${J(S.f1)}</li><li>${J(S.f2)}</li><li>${J(S.f3)}</li><li>${J(S.f4)}</li></ul>
  <div class="thumbs"><figure><div class="thumb">${cardBack(true)}</div><figcaption><b>${rb(S.back.ja)}</b>${tr(S.back)}<span>${rb(S.backD.ja)}</span>${tr(S.backD)}</figcaption></figure>
   <figure><div class="thumb">${cardFront(true)}</div><figcaption><b>${rb(S.front.ja)}</b>${tr(S.front)}<span>${rb(S.frontD.ja)}</span>${tr(S.frontD)}</figcaption></figure></div>
 </div>
 <div class="tline"><div class="tl">${ICON_POST}<div>${J(S.tl1)}</div></div><div class="arr">➜</div><div class="tl">${ICON_HOME}<div>${J(S.tl2)}</div></div></div>
 <h3 class="sub">${J(S.circle)}</h3>
 <div class="q"><span class="qn">1</span><div><p class="qt">${J(S.cq1)}</p>${opts(["12{月|がつ}25{日|にち}","1{月|がつ}1{日|ついたち}","2{月|がつ}1{日|ついたち}"],1)}</div></div>
 <div class="q"><span class="qn">2</span><div><p class="qt">${J(S.cq2)}</p>${opts([`12{月|がつ}${BY}{日|にち}`,"1{月|がつ}7{日|なのか}"],0)}</div></div>
 <div class="q"><span class="qn">3</span><div><p class="qt">${J(S.cq3)}</p>${opts(etoRot.map(e=>`${e.a}（${e.k}）`), 1)}</div></div>
 ${obo(S2.o1a, S2.o1b)}
 <h3 class="sub">${J(S.myc)}</h3><p class="note">${J(S.anyLang)}</p>
 <div class="mywrap"><div class="mybox"></div>${window.__WS_QR?`<div class="qrbox"><img src="data:image/png;base64,${window.__WS_QR}" alt=""><div class="qrt"><b>${rb(S2.appQ.ja)}</b>${tr(S2.appQ)}<small>shinu-easy.github.io/<br>hajimete-nengajo</small></div></div>`:""}</div>
</section>`;

const onCardBlock = `<div class="oncard"><div class="ocl"><h3 class="sub">${J(S.onCard)}</h3><ul class="pl2"><li>${J(S.n2a)}</li><li>${J(S.n2b)}</li></ul></div>
  <div class="bands">${mcol([..."あけまして"],10,"mi","みほん")}${mcol([..."おめでとうございます"],10,"mi","みほん")}${mcol([],10,"","かく")}${mcol([],10,"","かく")}</div></div>`;
const page2 = `<section class="page">${head(2, S.p2)}
 <p class="lead">${J(S.lead2)}</p><p class="lead s">↓ ${J(S.tate)}</p>${LG?`<p class="legend" lang="${LG}">${esc(S.legend[LG])}</p>`:""}
 <div class="bands">${band("あけまして",["mi","tr","tr","w"],13)}${band("おめでとう",["mi","tr","tr","w"],13)}${band("ございます",["mi","tr","tr","w"],13)}</div>
 ${meanLine(G1.m)}
 ${onCardBlock}
 ${obo(S2.o2a, S.tate, S2.o2c)}
</section>`;

const page3 = `<section class="page">${head(3, S.p3)}
 <div class="bands b3">${band("ことしも",["mi","tr","w"],12)}${band("よろしく",["mi","tr","w"],12)}${band("おねがい",["mi","tr","w"],12)}${band("します。",["mi","tr","w"],12)}</div>
 ${meanLine(X1.m)}<p class="note">・${J(S.maru)}</p><p class="note">・${J(S.friend)}</p>
 <div class="dn">
  <div class="dnc"><h3 class="sub">${J(S.nameH)}</h3><p class="note">${J(S.nameNote)}</p>
   <div class="bands"><div class="mcol"><div class="ml">みほん</div><div class="mcb">${Array.from({length:DATE_PLAIN.length},()=>box("","mi t")).join("")}</div></div>${mcol([],DATE_PLAIN.length,"","かく")}${mcol([],DATE_PLAIN.length,"","かく")}</div></div>
  <div class="dnc"><h3 class="sub">${J(S.dateH)}</h3>${meanLine(D1 ? D1.m : null)}
   <div class="bands">${mcol([...DATE_PLAIN],DATE_PLAIN.length,"mi","みほん")}${mcol([...DATE_PLAIN],DATE_PLAIN.length,"tr","なぞる")}${mcol([],DATE_PLAIN.length,"","かく")}</div>
   <p class="note">${rb(EASY.date)}</p></div>
 </div>
 ${obo(S2.o3a, S2.o3b, S.maru)}
</section>`;

const midItem = (p, i) => `<li><span class="ckb">${KEY&&i===0?'<span class="ans">✓</span>':""}</span><div><span class="ja big">${rb(p.ja.replace(/＿＿/g,"＿＿＿"))}</span>${tr(p.m)}
  ${p.chips?`<div class="chips">${p.chips.map(c=>`<span class="chip${KEY&&i===0&&c===MODEL_WORD?" ok":""}">${esc(c)}${LG&&CH[c]&&CH[c][LG]?`<small lang="${LG}">${esc(CH[c][LG])}</small>`:""}</span>`).join("")}</div>`:""}</div></li>`;
const page4 = `<section class="page">${head(4, S.p4)}
 <h3 class="sub">${J(S.who)}</h3><div class="opts">${PARTNERS.map((p,i)=>`<span class="opt${KEY&&i===0?" ok":""}">${rb(p.l.ja)}${LG?`<small lang="${LG}">${esc(p.l[LG]||"")}</small>`:""}</span>`).join("")}</div>
 <h3 class="sub">${J(S.pick)}</h3>
 <ul class="mids">${[E1,E2,E3].map((p,i)=>midItem(p, i===0?0:(i===1?0:2))).join("")}<li><span class="ckb"></span><div>${J(S.own)}<div class="ownl"></div></div></li></ul>
 <h3 class="sub">${J(S.endPick)}</h3>
 <ul class="mids"><li><span class="ckb">${KEY?'<span class="ans">✓</span>':""}</span><div><span class="ja big">${rb(X1.ja)}</span><span class="tag">${rb(S.toUp.ja)}</span>${tr(X1.m)}</div></li>
  <li><span class="ckb"></span><div><span class="ja big">${rb(X2.ja)}</span><span class="tag">${rb(S.toFr.ja)}</span>${tr(X2.m)}</div></li></ul>
 <h3 class="sub">${J(S.writeH)}</h3>
 <div class="bands wr">${Array.from({length:6},()=>mcol([],LG?6:11,"","")).join("")}</div>
 ${obo(S2.o4a, S2.o4b)}
</section>`;

const kanTbl = `<table class="kan"><tr>${[1,2,3,4,5,6,7,8,9,0].map(n=>`<td>${n}</td>`).join("")}</tr><tr>${[1,2,3,4,5,6,7,8,9,0].map(n=>`<td class="k">${"〇一二三四五六七八九"[n]}</td>`).join("")}</tr></table>`;
const zipRow = (z) => `<span class="zrow">〒${Array.from({length:7},(_,i)=>`<span class="zc">${KEY&&z?`<span class="ans">${z[i]}</span>`:""}</span>${i===2?'<span class="zd">−</span>':""}`).join("")}</span>`;
const P5A = Object.fromEntries(Object.entries(S.p5).map(([k,v])=>[k, k==="ja" ? v+"（1）" : v+" (1)"]));
const P5B = Object.fromEntries(Object.entries(S.p5).map(([k,v])=>[k, k==="ja" ? v+"（2）：じゅうしょの {書|か}き{方|かた}" : v+" (2): "+(S2.adH0[k]||"")]));
const page5 = `<section class="page">${head(5, P5A)}
 <p class="lead">${J(S.lead5)}</p>
 <table class="at">
  <tr><th rowspan="3" class="who">${J(S.rowTo)}</th><th>${J(S.zip)}</th><td>${zipRow(SA.toZip)}</td></tr>
  <tr><th>${J(S.addr)}</th><td class="tall">${KEY?`<span class="ans">${esc(SA.toAddr1)}　${esc(SA.toAddr2)}</span>`:""}</td></tr>
  <tr><th>${J(S.nm)}</th><td class="nmcell">${KEY?`<span class="ans">${esc(SA.toName)}</span>`:""}<span class="ke">${rb("{先生|せんせい}")}・${rb("{様|さま}")}</span></td></tr>
  <tr><th rowspan="3" class="who me">${J(S.rowMe)}</th><th>${J(S.zip)}</th><td>${zipRow(SA.fromZip)}</td></tr>
  <tr><th>${J(S.addr)}</th><td class="tall">${KEY?`<span class="ans">${esc(SA.fromAddr1)}</span>`:""}</td></tr>
  <tr><th>${J(S.nm)}</th><td class="nmcell">${KEY?`<span class="ans">${esc(SN)}</span>`:""}</td></tr>
 </table>
 <h3 class="sub">${J(S.sama)}</h3>
 <div class="samaw"><p class="ok"><span class="vt">${rb("{山田|やまだ}　{花子|はなこ}　{先生|せんせい}")}</span><b>○</b></p><p class="ng"><span class="vt">${rb("{山田|やまだ}　{花子|はなこ}　{先生様|せんせいさま}")}</span><b>×</b></p><p class="ok"><span class="vt">${rb("{山田|やまだ}　{一郎|いちろう}　{様|さま}")}</span><b>○</b></p>
  <div class="samat">${J(S.noSama)}</div></div>
 ${obo(S2.o5a, S.b3)}
</section>`;
const page5b = `<section class="page">${head(6, P5B)}
 <p class="lead">${J(AD.intro)}</p>
 <div class="chain">${AD.chain.map(([j,o],i)=>`${i?'<span class="car">→</span>':""}<div class="cbx"><b>${esc(j)}</b><small>${rb(o.ja)}</small>${LG&&o[LG]?`<em lang="${LG}">${esc(o[LG])}</em>`:""}</div>`).join("")}</div>
 <h3 class="sub">${J(AD.same)}</h3><p class="note">${J(S.kansu)}</p>
 <div class="kanw">${kanTbl}<div class="adsm">${[["一丁目二番三号","{丁目|ちょうめ}・{番|ばん}・{号|ごう}"],["一の二の三","の"],["一ノ二ノ三","ノ"],["一ー二ー三","ー"]].map(([v,l])=>`<figure><span class="vt">${v}</span><figcaption>${rb(l)}</figcaption></figure>`).join("")}</div></div>
 <p class="note">1-2-3（よこがき）＝ ${rb("{上|うえ}")}の 4つ。${J(AD.n1)}</p>
 <p class="note">${J(S.adEx)}</p><div class="adx"><span class="vbox2">${KEY?'<span class="ans vt">四丁目五番六号</span>':""}</span><span class="vbox2">${KEY?'<span class="ans vt">四ー五ー六</span>':""}</span></div>
 <p class="note">${J(S.kansuQ)}</p><div class="kq"><span class="hb"></span>→<span class="hb"></span></div>
 ${obo(S2.o5b, S.kansu)}
</section>`;

const modelMeans = () => LG ? `<div class="mm"><h4>${J(S.modelMean)}</h4><ol>
  <li><b>①</b> <span lang="${LG}">${esc(G1.m[LG]||"")}</span></li>
  <li><b>②</b> <span lang="${LG}">${esc(E2.m[LG]||"")}</span> / <span lang="${LG}">${esc(fillM(E1.m, MODEL_WORD)[LG]||"")}</span></li>
  <li><b>③</b> <span lang="${LG}">${esc(X1.m[LG]||"")}</span></li>
  <li><b>④</b> <span lang="${LG}">${esc(D1 && D1.m[LG] || "")}</span></li>
  <li><b>⑤</b> <span lang="${LG}">${esc(S.nm[LG])}</span></li></ol></div>` : "";
const page6 = `<section class="page fix">${head(7, S.p6)}
 <div class="cw">${cardBack(true)}<div class="side">${annot([["①",S.a1],["②",S.a2],["③",S.a3],["④",S.a4],["⑤",S.a5],["⑥",S.a6]])}<ul class="pl2"><li>${J(S.m1)}</li><li>${J(S.m2)}</li></ul></div></div>
 ${modelMeans()}${kot(S2.k1,S2.k2,S2.k3)}${ruler()}
</section>`;
const page7 = `<section class="page fix">${head(8, S.p7)}<p class="lead">${J(S.lead7)}</p>
 <div class="cw">${cardBack(false)}<div class="side"><h4 class="oh">${J(S.order)}</h4><ol class="ann">${[["①",PARTL.hajime],["②",PARTL.naka],["③",PARTL.owari],["④",PARTL.hiduke],["⑤",PARTL.namae],["⑥",S.picL]].map(([n,o])=>`<li><span class="bdg s">${n}</span><div>${J(o)}</div></li>`).join("")}</ol>
 <ul class="pl2"><li>${J(S.a1)}</li><li>${J(S.m1)}</li></ul></div></div>${ruler()}
</section>`;
const page8 = `<section class="page fix">${head(9, S.p8)}
 <div class="cw">${cardFront(true)}<div class="side">${annot([["①",S.b1],["②",S.b2],["③",S.b3],["④",S.b4],["⑤",S.b5],["⑥",S.b6],["⑦",S.b7]])}<ul class="pl2"><li>${J(S.noSama)}</li><li>${J(S.kansu)}</li></ul></div></div>
 ${kot(S2.k4,S2.k1)}${ruler()}
</section>`;
const page9 = `<section class="page fix">${head(10, S.p9)}<p class="lead">${J(S.lead9)}</p>
 <div class="cw">${cardFront(false)}<div class="side"><h4 class="oh">${J(S.order)}</h4>${annot([["①",S.b1],["②",S.b2],["③",S.b3],["④",S.b4],["⑤",S.b5],["⑥",S.b6]])}</div></div>${ruler()}
</section>`;
const page10 = `<section class="page">${head(11, S.p10)}
 <ol class="steps">${[S.s1,S.s2,S.s3,S.s4].map(o=>`<li>${J(o)}</li>`).join("")}</ol>
 <h3 class="sub">${J(S.check)}</h3>
 <ul class="cklist">${S.checks.map(c=>`<li>${ck(false)}<div>${J(c)}</div></li>`).join("")}</ul>
 <h3 class="sub">${J(S.furi)}</h3><p class="note">${J(S.furiL)}</p>
 <table class="ev">${S.evals.map(e=>`<tr><td>${J(e)}</td><td class="mk"></td></tr>`).join("")}</table>
 <h3 class="sub">${J(S.feel)}</h3><p class="note">${J(S.anyLang)}</p>${lines(LG?2:3)}
 <h3 class="sub">${J(S.teacher)}</h3><div class="tbox"></div>
 <p class="foot">© 上野振宇　はじめての年賀状　https://shinu-easy.github.io/hajimete-nengajo/　参考：日本郵便『手紙の書き方』（中学生用）2026年度</p>
</section>`;


/* ---------- ⑪ たしかめ問題 ---------- */
const tagK = `<span class="tg k">${rb(S2.tag1.ja)}</span>`, tagS = `<span class="tg s">${rb(S2.tag2.ja)}</span>`;
const tq = (n, tag, o, body) => `<div class="tq"><div class="tqh"><span class="qn">${n}</span>${tag}<div>${J(o)}</div></div>${body}</div>`;
const pair = (lab, a, b, ok) => `<div class="pr"><span class="prl">${J(lab)}</span>${opts(Array.isArray(a)?a:[a,b], Array.isArray(a)?b:ok)}</div>`;
function errCard(){
  const B = BACK; let h = `<div class="card back mini">`;
  h += vc("あけまして", B.c1) + vc("おめでとうございます。", B.c2);
  h += vc("いつもありがとうございます。", B.c3) + vc(`ことしがんばりたいことは${MODEL_WORD}です。`, B.c4) + vc("ことしもよろしくね。", B.c5);
  h += vc(DATE_PLAIN, B.c6) + vc(SN, {r:82, w:11, t:14, s:7.6});
  return h + `</div>`;
}
const SEQ = [["ことしも よろしく おねがいします。",3],["あけまして おめでとうございます",1],[SN,5],["いつも ありがとうございます。",2],[DATE_PLAIN,4]];
const page11 = `<section class="page">${head(12, S2.p11)}
 ${tq(1, tagK, S2.tq1, `<div class="prs">${pair(S2.tq1a,"あけましておめでとうございます。","あけましておめでとうございます",1)}${pair(S2.tq1b,"{山田|やまだ}{花子|はなこ}　{先生様|せんせいさま}","{山田|やまだ}{花子|はなこ}　{先生|せんせい}",1)}${pair(S2.tq1c,["{丁目|ちょうめ}","{番|ばん}","{号|ごう}"],1)}${pair(S2.tq1d,"うら","おもて",1)}</div>`)}
 ${tq(2, tagK, S2.tq2, `<div class="rw"><p>いつも ありがとう。　→　<span class="hb l">${ans("いつも ありがとうございます。")}</span></p><p>ことしも よろしくね。　→　<span class="hb l">${ans("ことしも よろしく おねがいします。")}</span></p></div>`)}
 ${tq(3, tagS, S2.tq3, `<div class="seq">${SEQ.map(([t,n])=>`<p>（<span class="sq">${ans(n)}</span>）${esc(t)}</p>`).join("")}</div>`)}
 ${tq(4, tagS, S2.tq4, `<div class="t4"><div class="mini-w">${errCard()}</div><div class="t4a">${[1,2,3].map(i=>`<p>${i}．<span class="hb m">${ans(["「おめでとうございます」の あとの「。」を とる","「よろしくね。」→「よろしく おねがいします。」（先生には ていねいに）","なまえを いちばん ひだりの {下|した}の ほうに {書|か}く"].map(rb)[i-1])}</span></p>`).join("")}</div></div>`)}
 ${tq(5, tagS, S2.tq5, `<p class="note">（れい）ことしは ＿＿＿＿を がんばります。</p><div class="lines">${KEY?`<div><span class="ans">（れい）ことしは かんじを がんばります。※「です・ます」で、がんばりたい ことが 1つ はっきり {書|か}けて いれば よい。</span></div><div></div>`.replace("{書|か}","書"):"<div></div><div></div>"}</div>`)}
</section>`;

/* ---------- 先生用（解答例PDFのみ） ---------- */
const teacherPage = `<section class="page tp">
 <h2 class="ws-h">先生用：学習指導要領との対応と、定期考査への出題例</h2>
 <table class="tt"><tr><th>ページ</th><th>主な活動</th><th>観点</th><th>学習指導要領（中学校国語・平成29年告示）</th><th>定期考査の出題例</th></tr>
 <tr><td>①</td><td>年賀状の時期・面の名前</td><td>知・技</td><td>（単元の導入。B書くこと(2)イの前提となる知識）</td><td>届く日／投函の期限／うら・おもて（⑪-1）</td></tr>
 <tr><td>②③</td><td>なぞり書き・ます目での書写</td><td>知・技</td><td>中1〔知識及び技能〕(3)エ(ア)　字形・文字の大きさ・配列</td><td>縦書きの順序、「。」の位置、賀詞に句点を付けない（⑪-1）</td></tr>
 <tr><td>③</td><td>ていねいな言い方</td><td>知・技</td><td>中2〔知識及び技能〕(1)カ　敬語の働き</td><td>普通の言い方→ていねいな言い方の書き換え（⑪-2）</td></tr>
 <tr><td>④</td><td>相手を選び、伝えたいことを決めて文を選ぶ</td><td>思・判・表</td><td>中1 B書くこと(1)ア／中2 B書くこと(2)イ</td><td>相手に合う表現の選択と理由／がんばりたいことを伝える1文（⑪-5）</td></tr>
 <tr><td>⑤</td><td>あて名の準備・敬称・住所の表記（丁目・番・号、の・ノ・ー）</td><td>知・技</td><td>中2(1)カ（敬称の使い分け。関連）／中1(3)エ(ア)（配列）</td><td>「先生様」の誤り、住所の表記（1-2-3の「2」は「番」、丁目・番・号／の・ノ・ーの言い換え）（⑪-1）</td></tr>
 <tr><td>⑥〜⑨</td><td>実寸見本と型による下書き</td><td>知・技／思・判・表</td><td>中1(3)エ(ア)／中2 B書くこと(2)イ</td><td>構成の順序（⑪-3）、誤りを見つけて直す（⑪-4）</td></tr>
 <tr><td>⑩</td><td>清書・投函前の点検・振り返り</td><td>思・判・表</td><td>中2 B書くこと(2)イ</td><td>実作品をルーブリックで評価（下記）</td></tr></table>
 <h3 class="sub">引用（告示本文）</h3>
 <ul class="qt2">
  <li>中1 B書くこと(1)ア「目的や意図に応じて，日常生活の中から題材を決め，集めた材料を整理し，伝えたいことを明確にすること。」</li>
  <li>中2 B書くこと(2)イ「社会生活に必要な手紙や電子メールを書くなど，伝えたいことを相手や媒体を考慮して書く活動。」</li>
  <li>中1〔知識及び技能〕(3)エ(ア)「字形を整え，文字の大きさ，配列などについて理解して，楷書で書くこと。」</li>
  <li>中2〔知識及び技能〕(1)カ「敬語の働きについて理解し，話や文章の中で使うこと。」</li></ul>
 <h3 class="sub">引用（解説 国語編 第3章第2節）</h3>
 <ul class="qt2"><li>「手紙の形式については小学校で学習しているが、中学校でも改めて学習することになる。はがきや便箋などに手紙を書く際は、書写の指導との関連を図ることも考えられる。」</li></ul>
 <p class="note s">活用：生徒が自分の住所をアプリの「あてな」タブに入れ、「たてがきの住所の書き方」を切り替えて4通りを見比べる。番地を使う地域の生徒もいるので、事前に丁目のある住所かどうかを確認しておく（丁目・番・号への自動変換は、数字が3つの住所だけ）。縦書きでも算用数字は誤りではないため、考査では「区切り方・順序・番の意味」を問う。</p>
 <h3 class="sub">清書（⑩）の評価のめやす（思考・判断・表現）</h3>
 <table class="tt rb"><tr><th>A</th><td>相手に合ったていねいな言葉を選び、はじめ・なか・おわり・日付・名前の順で書いている。なかに伝えたいことが1つはっきり書かれている。</td></tr>
 <tr><th>B</th><td>はじめ・なか・おわり・日付・名前の順で書いている。</td></tr>
 <tr><th>C</th><td>見本を示しながら、順序の確認を支援する。</td></tr></table>
 <p class="note s">出典：文部科学省『中学校学習指導要領（平成29年告示）』本文、同『中学校学習指導要領（平成29年告示）解説 国語編』（Obsidian保存版で確認）。郵便番号枠の位置（上端12mm・右端8mm）は日本郵便の仕様、枠の大きさと差出人枠の位置は目安。年賀状の差出し期限・引受開始日はアプリの年次設定（日本郵便 報道資料）による。</p>
</section>`;

document.title = "はじめての年賀状 ワークシート";
document.body.className = "ws" + (LG ? " has-tr lg-" + LG : "");
document.body.innerHTML = page1 + page2 + page3 + page4 + page5 + page5b + page6 + page7 + page8 + page9 + page10 + page11 + (KEY ? teacherPage : "");
})();
