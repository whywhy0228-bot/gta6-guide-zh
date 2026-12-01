/* 金色武器資料。取得步驟以攻略站交叉核對，數字密碼為任務固定碼。
   優先級：S 必做（唯一機會／大幅影響戰鬥力）、A 推薦、B 有時間先做、C 可以跳 */
window.WEAPONS = [
{
  id:"swamp-bait-akulus",img:"w-akulus-swamp.jpg",map:"wmap-akulus-swamp.webp", name:"沼澤誘餌阿克勒斯", en:"Swamp Bait Akulus",
  cls:"左輪手槍", ammo:"左輪彈", ch:"第一章", pri:"A", miss:false, icon:"🔫",
  where:"佩利肯谷沼澤，獵人小屋（有鱷魚屍體嗰兩間）",
  trigger:"冇任務要求，隨時去得。搭船入沼澤最穩。",
  how:[
    "由蘭托礁島揸船入佩利肯谷沼澤，跟水邊嘅破木屋群行。",
    "去到有鱷魚屍體嘅兩間屋，揀較大間嗰間入去。",
    "地板有血跡，左輪就喺血跡隔籬，直接執，屋內冇敵人。",
    "同場木板棧道仲有另一把狙擊槍，一次過清兩把先走。"
  ],
  why:"早期最容易拎到嘅獨特左輪，唔使打交、唔使解密碼。傷害高過起始手槍，子彈到處買得到。",
  alt:"如果你已經有唐尼 .38，兩把都係左輪，功能重疊，可以只揀一把帶。",
  note:"沼澤有鱷魚，落水前先望清楚。"
},
{
  id:"cruel-huntsman-sm69", name:"殘酷獵人的 SM-69", en:"Cruel Huntsman's SM-69",
  cls:"狙擊步槍", ammo:"狙擊彈", ch:"第一章", pri:"A", miss:false, icon:"🎯",
  where:"佩利肯谷沼澤，同一組木屋嘅木板棧道",
  trigger:"同上，隨時去得。",
  how:[
    "去到沼澤兩間木屋之間嘅木板棧道。",
    "靠後門位置，狙擊槍平放喺木板上面，旁邊有狙擊彈藥。",
    "行近就會有執取提示，唔使開箱。"
  ],
  why:"第一章就得呢把正式狙擊槍，打獵、清遠處守衛、支援洛莉救人嗰關都用得着。同場順手拎。",
  alt:"任務「身陷沼澤」都會用到長槍，如果未買，呢把就係你嗰把。",
  note:"企喺棧道邊射鱷魚好過落水。"
},
{
  id:"crabshack-vf5",img:"w-vf5-crabshack.jpg",map:"wmap-vf5-crabshack.webp", name:"螃蟹屋 VF5", en:"Crabshack VF5",
  cls:"軍用衝鋒槍", ammo:"衝鋒槍彈", ch:"第一章", pri:"A", miss:false, icon:"🔓",
  where:"佩利肯谷，廢棄研究站水上屋群",
  trigger:"冇任務要求。要有耐心解四個步驟。",
  how:[
    "去主屋後面開電箱通電。",
    "入屋用電腦輸入 CLEAVES，會有一隻巨蟹撲出嚟，打死佢。",
    "開保險箱，密碼 0072。",
    "沿木棧道返第一間小屋，牆上鍵盤輸入 0212 開門，槍喺入面。"
  ],
  why:"第一章火力最猛嘅衝鋒槍之一，射速快、彈匣大，打幫派據點好用。解謎全部係固定碼，唔會隨機。",
  alt:"如果你唔想解謎，直接用「KZ-59（帕爾默漁業倉庫）」都夠打。",
  note:"順序錯咗開唔到門，一定要由電箱開始做。"
},
{
  id:"kingfisher-w22",img:"w-w22-kingfisher.jpg",map:"wmap-w22-kingfisher.webp", name:"獵魚王 W-22", en:"Kingfisher W-22",
  cls:"狙擊槍", ammo:"霰彈", ch:"第一章", pri:"B", miss:false, icon:"🔭",
  where:"濕人灣，釣魚小屋據點（漢姆萊特西南沼澤）",
  trigger:"唐尼打電話之後正式解鎖，但唔等電話直接去都開得。",
  how:[
    "搭船去濕人灣，由島嘅西邊上岸，正面有守衛。",
    "清幫派，入碼頭邊嗰間屋。",
    "槍喺屋內槍箱，開箱即拎。"
  ],
  why:"有消音，夜晚清據點唔會咁快引警察。不過彈藥係霰彈，遠距離蝕底。",
  alt:"要消音手槍嘅話，「刺客尼帕 .38」更實用，子彈平。"
},
{
  id:"kingfisher-laird350",img:"w-laird-kingfisher.jpg",map:"wmap-laird-kingfisher.webp", name:"獵魚王賴爾德 350", en:"Kingfisher Laird 350",
  cls:"狙擊步槍", ammo:"狙擊彈", ch:"第一章", pri:"A", miss:false, icon:"🦅",
  where:"腹灣沼澤，海牛汽車旅館（漢姆萊特西南）",
  trigger:"有攻略話第二章先正式開放，但第一章已經去得。",
  how:[
    "去海牛汽車旅館，先清附近幫派同隻老虎。",
    "入走廊盡頭嘅開放房間。",
    "角落黑色槍盒，開箱。"
  ],
  why:"同 SM-69 同一類，但呢把係幫派據點版本，第一章去就拎到，等於早一章有兩把狙擊。",
  alt:"兩把都拎，一把留車尾箱。",
  note:"老虎會撲，入場前先清好彈匣。"
},
{
  id:"donnie-hawk-laird38", name:"唐尼的霍克與立德 .38", en:"Donnie's Hawk & Laird .38",
  cls:"左輪手槍", ammo:".38 左輪彈", ch:"第一章", pri:"S", miss:true, icon:"🖤",
  where:"任務「阿唐的消失」，紅色 '85 Blista 後備箱",
  trigger:"完成「身陷沼澤」後，布萊恩叫你去唐尼拖車清場。",
  how:[
    "任務尾聲行去車尾，撳開後備箱。",
    "再撳 L1 拎槍，槍喺紅色油桶隔籬。",
    "拎完先燒車或者揸落海，順序唔好倒轉。"
  ],
  why:"全遊戲唯一一把唐尼版 .38，外觀同一般 .38 唔同。任務完就冇，係第一章最易漏嘅收集品。",
  alt:"冇替代，遊戲冇任務重玩。",
  note:"有玩家燒車之後先記得，補唔返，只能讀舊存檔。"
},
{
  id:"gun-nut-sms01",img:"w-sms01-gunnut.jpg",map:"wmap-sms01-gunnut.webp", name:"槍械迷 SMS-01", en:"Gun Nut SMS-01",
  cls:"高階狙擊步槍", ammo:"狙擊彈", ch:"第一章", pri:"A", miss:false, icon:"🔭",
  where:"蘭托礁島東南岸，沿海獨立屋",
  trigger:"冇任務要求，夜晚去最好。",
  how:[
    "爬戶外樓梯上二樓，強行推開前門。",
    "屋主會開槍，打死佢。",
    "廚房枱面槍盒就係。屋內仲有 LMG-6、手榴彈、$241 現金。"
  ],
  why:"第一章就有高階狙擊，打「身陷沼澤」直升機同遠處守衛輕鬆好多。屋企順便掃現金。",
  alt:"同沼澤兩把狙擊相比，呢把規格高一級，值得專程去。",
  note:"開槍引警察，拎完即刻走，唔好逗留。"
},
{
  id:"conspiracy-type9",img:"w-type9-conspiracist.jpg",map:"wmap-type9-conspiracist.webp", name:"陰謀論者 9 型＋H-AT 火箭筒", en:"Conspiracy Theorist Type 9",
  cls:"衝鋒槍＋火箭筒", ammo:"衝鋒槍彈／火箭彈", ch:"第一章", pri:"B", miss:false, icon:"🚀",
  where:"巴爾塞羅，Griffin 射擊場西南邊廢車場",
  trigger:"完成「打造新生活」之後開得。",
  how:[
    "搵一架插滿天線嘅拖車。",
    "車尾地板有暗門，落地堡。",
    "衝鋒槍同火箭筒（連 4 發）喺同一個位，一次過拎兩件。"
  ],
  why:"火箭筒係早期唯一反載具武器，打直升機、運鈔車好用。衝鋒槍只算中規中矩。",
  alt:"火箭彈補給少，唔好當主力。"
},
{
  id:"komchat-12",img:"w-comshot12-unpacked.jpg",map:"wmap-comshot12-unpacked.webp", name:"解封爆射神器 12", en:"Unopened Komchat 12",
  cls:"霰彈槍", ammo:"霰彈", ch:"第一章", pri:"B", miss:false, icon:"🚪",
  where:"蘭托礁島西北海岸，海邊獨立屋",
  trigger:"冇任務要求。",
  how:[
    "由戶外樓梯上二樓，破門入屋。",
    "走廊向右，入左邊後房，再入左手邊套房。",
    "槍靠喺浴室門後面。"
  ],
  why:"霰彈近距離一槍一個，室內清場快。但子彈要用霰彈，早期供應唔多。",
  alt:"任務「辦理退房」床上都會有把莫蘭德 850，唔急。",
  note:"間屋有防盜警報，開門就引警察。"
},
{
  id:"assassin-nipper38",img:"w-nipper-assassin.jpg",map:"wmap-nipper-assassin.webp", name:"刺客尼帕 .38", en:"Assassin Nipper .38",
  cls:"消音手槍", ammo:".38 左輪彈", ch:"第一章", pri:"A", miss:false, icon:"🤫",
  where:"許可礁島群，東南端擱淺間諜船",
  trigger:"搭船出海就得，冇任務限制。",
  how:[
    "由蘭托礁島搭船南下，登上海灘上嘅殘骸船。",
    "船身中段地板有個小艙門，打開。",
    "槍喺入面，自帶消音器。"
  ],
  why:"早期唯一穩定消音武器，偷車、清據點、做暗殺型任務最實用。",
  alt:"獵魚王 W-22 都消音但係霰彈，遠近唔同用途。"
},
{
  id:"smuggler-gorss425",img:"w-gorse-smuggler.jpg",map:"wmap-gorse-smuggler.webp", name:"走私客金雀花 425", en:"Smuggler Gorss 425",
  cls:"霰彈槍（短管）", ammo:"霰彈", ch:"第一章", pri:"B", miss:false, icon:"🔫",
  where:"許可礁島群，最北面小島沙灘",
  trigger:"冇任務要求。",
  how:[
    "搭船去最北個島。",
    "沙灘上有一艘擱淺走私船，行埋去船邊就執到。",
    "冇敵人，純拾取。"
  ],
  why:"短管霰彈射程短但爆發高，車上自衛好用，順路拎。",
  alt:"同康姆沙特 12 二選一就夠。"
},
{
  id:"drug-mule-kz59",img:"w-kz59-drugmule.jpg",map:"wmap-kz59-drugmule.webp", name:"運毒猛騾 KZ-59", en:"Drug Mule KZ-59",
  cls:"突擊步槍", ammo:"步槍彈", ch:"第一章", pri:"B", miss:false, icon:"🌊",
  where:"里克薩斯礁島北岸對開水域，沉沒快艇",
  trigger:"要潛水。幾時去都得。",
  how:[
    "海面會見到漂浮嘅包裹，由嗰個位垂直潛落海底。",
    "有架沉沒嘅快艇，槍喺海床上面。",
    "帶水肺穩陣啲，慢慢落。"
  ],
  why:"第一章就有突擊步槍，中距離通用。但位置要潛水，冇水肺會趕。",
  alt:"KZ-59 系列後面仲有幾把，唔急可以等。"
},
{
  id:"turn-nipper38",img:"w-nipper-turn.jpg",map:"wmap-nipper-turn.webp", name:"尼帕 .38（山貓礁）", en:"Turn Nipper .38",
  cls:"手槍", ammo:".38 左輪彈", ch:"第一章", pri:"C", miss:false, icon:"🪂",
  where:"山貓礁（Bobcat Key），卡普里以南",
  trigger:"冇任務要求。",
  how:[
    "去山貓礁，搵樹上掛住嘅滑翔傘殘骸。",
    "射斷繩索令佢跌落地。",
    "行去殘骸度執槍。"
  ],
  why:"純收藏，同一般尼帕 .38 分別唔大。想集齊先做。",
  alt:"想要實用 .38 就用刺客尼帕。"
},
{
  id:"shark-knife",img:"w-knife-shark.jpg",map:"wmap-knife-shark.webp", name:"鯊魚小刀", en:"Shark Knife",
  cls:"近戰刀", ammo:"—", ch:"任何章節", pri:"C", miss:false, icon:"🔪",
  where:"聖阿塔威海峽北面海床",
  trigger:"冇任務要求。",
  how:[
    "搭船去標記海域。",
    "著水肺落海床搵，刀插喺沙上面。"
  ],
  why:"近戰外觀武器，戰鬥用途有限。想玩近戰潛行先值得。",
  alt:"冇必要專程去，順路先執。"
},
{
  id:"lapolia-vfg1-gold",img:"w-lapolia-vfg1-gold.jpg",map:"wmap-lapolia-vfg1-gold.webp", name:"黑蛾幫 VF-G1（華森灣）", en:"Lapolia Negra VF-G1 Gold",
  cls:"突擊步槍（消音）", ammo:"步槍彈", ch:"第一章", pri:"S", miss:false, icon:"✨",
  where:"馬里亞納郡，華森灣安全屋莊園（漢姆萊特以西）",
  trigger:"冇任務要求，第一章就去得。",
  how:[
    "呢間唔係普通民宅，地圖標「搶劫機會」，行到大閘就即刻開戰。行大閘對正兩個守衛。",
    "泊車喺遠處路邊，沿水邊行喺圍欄外面，唔好行車道。",
    "搵圍欄上面蓋住嘅藍色帆布，喺嗰個位爬過圍欄。",
    "用泳池邊白色小屋做掩護，睇實樓梯下守衛同後面兩個巡邏。",
    "面向屋，行右邊室外樓梯上樓。",
    "樓梯頂推白色玻璃門入，就到廚房層。槍喺廚房隔籬房，窗下木枱黑色硬盒，按 L1 拎。",
    "夾萬喺微波爐下面，密碼 1819，喺廚房窗邊電腦 email 最後一行。"
  ],
  why:"第一章最強單件武器。自帶消音，火力又夠，做搶劫、清據點、救人全部通用。一個點位順便拎火箭筒同現金。",
  alt:"同後面嘅KZ-59（帕爾默漁業倉庫） 係同一系列，兩把都可以拎。",
  note:"屋內有人，建議夜晚去、帶消音。"
},
{
  id:"lapolia-kz59-gold",img:"w-lapolia-kz59-gold.jpg",map:"wmap-lapolia-kz59-gold.webp", name:"KZ-59（帕爾默漁業倉庫）", en:"Lapolia Negra KZ-59 Gold",
  cls:"突擊步槍", ammo:"步槍彈", ch:"第一章", pri:"A", miss:false, icon:"✨",
  where:"山貓礁沙洲東南角，帕爾默漁業倉庫",
  trigger:"冇任務要求。守衛多，要有準備。",
  how:[
    "呢個係搶劫點，守衛密集，先清外圍。",
    "由圍欄右邊搵缺口蹲低入。",
    "清主樓，行樓梯上二樓，槍喺桌上槍箱。"
  ],
  why:"金色版 AK，火力穩定，彈藥易補。同金色 VF-G1 相距唔遠，可以一次過清兩個點。",
  alt:"有 VF-G1 之後呢把可以慢慢先拎。",
  note:"有攻略站報倉庫保險箱密碼 1886，只出現過一次，未做第二來源確認，去到以現場紙條為準。"
},
{
  id:"malabonte-kz59",img:"w-kz59-marabunta.jpg",map:"wmap-kz59-marabunta.webp", name:"馬拉邦他幫 KZ-59", en:"Malabonte KZ-59",
  cls:"突擊步槍", ammo:"步槍彈", ch:"第一章", pri:"A", miss:false, icon:"🏭",
  where:"漢姆萊特市中心，Nova 汽車廢車場（Sara 髮型屋同 Maximo 燒烤後面）",
  trigger:"冇任務要求。",
  how:[
    "行去據點右邊過道，圍欄有缺口，跳入去。",
    "右前方一班人圍坐，開專注清場。",
    "槍喺沙發後面嘅武器箱。"
  ],
  why:"同 KZ-59 同款但位置喺市區，補給彈藥方便。清場順便拎現金。",
  alt:"KZ-59 系列三把功能一樣，有一把就夠。"
},
{
  id:"hunter-laird350",img:"w-laird-hunter.jpg",map:"wmap-laird-hunter.webp", name:"獵人的賴爾德 350（隨機事件）", en:"Hunter Laird 350",
  cls:"狙擊步槍", ammo:"狙擊彈", ch:"第一章", pri:"B", miss:false, icon:"🩹",
  where:"大草澤一帶土路，漢姆萊特附近",
  trigger:"隨機事件，揸車慢行先會撞到。",
  how:[
    "揸車慢行，聽到槍聲就埋去。",
    "有兩個獵人，一個受重傷。",
    "揸佢架皮卡送去醫院急症室，佢會送你把槍。"
  ],
  why:"免費多一把狙擊，順便完成隨機事件。唔係必須。",
  alt:"沼澤兩把狙擊已經夠用。",
  note:"隨機事件唔一定即刻刷，去之前存個檔。"
},
{
  id:"bowling-moreland850",img:"w-moreland-gutterball.jpg",map:"wmap-moreland-gutterball.webp", name:"洗溝球莫蘭德 850", en:"Gutter Ball Moreland 850",
  cls:"霰彈槍", ammo:"霰彈", ch:"第二章", pri:"A", miss:false, icon:"🎳",
  where:"蓋爾霍恩港南端，廢棄霸道保齡球館",
  trigger:"完成「喝杯咖啡」後開放呢個搶劫點。",
  how:[
    "由側面鐵絲網缺口入，爬梯上屋頂，由艙口跳落辦公室。",
    "槍喺東北角撞球枱。",
    "保險箱喺東北角小辦公室，密碼 0300。",
    "手錶喺東南側房間，三件貴重物品齊先解獎盃「去打保齡球啊」。"
  ],
  why:"獨特霰彈，同時係獎盃條件之一。一次過清三件物品，效率高。",
  alt:"任務「辦理退房」床上嗰把只係普通莫蘭德 850，唔係呢把獨特版。",
  note:"漏拎唔怕，第三章過幾個遊戲週會再出標記，可以返去補。"
},
{
  id:"bret-sm69", name:"智殺 SM-69", en:"Smart Kill SM-69",
  cls:"狩獵步槍", ammo:"狙擊彈", ch:"第二章", pri:"S", miss:false, icon:"🦌",
  where:"路莫斯郡，卡拉加山，布列特嘅獵場",
  trigger:"完成「喝杯咖啡」後，切換成傑森，只有佢會收到布列特短訊。",
  how:[
    "用傑森一個人去，唔好帶露西亞。",
    "任務「老兵打獵」一開場，布列特就送你把槍。",
    "跟佢入森林，按住兩個菇開專注，沿淡色蹤跡搵鹿。",
    "用瞄準鏡對準鹿並按住 R1 研究，一槍打心臟或頭部保品質。",
    "搬鹿上車、送回小屋處理間，布列特用元交付 $500。"
  ],
  why:"免費獨特步槍，同時開啟狩獵支線（打獵目標有額外獎勵）。任務本身有錢，值得即刻做。",
  alt:"之後仲可以喺武器櫃拎返，唔會冇。",
  note:"多補幾槍會令獵物品質下降，寧願慢一秒瞄準。"
},
{
  id:"cpd-moreland850",img:"w-moreland-cpd.jpg",map:"wmap-moreland-cpd.webp", name:"卡普里警局莫蘭德 850", en:"CPD Moreland 850",
  cls:"霰彈槍", ammo:"霰彈", ch:"第二章", pri:"S", miss:true, icon:"🚔",
  where:"第二章秘密任務 Capri Cops（「喝杯咖啡」之後開）",
  trigger:"秘密任務，要喺故事推進到特定位置先出現。",
  how:[
    "入到任務尾聲，會去警車後備箱拎返自己啲裝備。",
    "槍就喺右邊，你啲嘢隔籬。",
    "撳一下三角拎走。"
  ],
  why:"警用版莫蘭德，任務限定。想收藏就一定要拎。",
  alt:"冇替代，任務完就冇。",
  note:"有攻略站提醒任務流程好短，好易行過龍。"
},
{
  id:"monty-1922", name:"蒙特的 1922", en:"Monty's 1922",
  cls:"手槍", ammo:"手槍彈", ch:"第三章", pri:"S", miss:true, icon:"📷",
  where:"第三章「失落環節」（The Missing Link），華森灣肥美茉莉影相房",
  trigger:"搶劫販毒集團嘅準備任務之一，完成「公司資產」後開。",
  how:[
    "跟安德莉亞入倉庫，影相之後近身打昏蒙特。",
    "交火開始，先殺死第一個敵人。",
    "即刻調頭行返影相房，手槍瞓喺地板。",
    "執完先撤，離開房間就冇。"
  ],
  why:"任務限定手槍，錯過永久失去。同一個任務仲有 $1,000 級數戰利品。",
  alt:"冇替代。",
  note:"攻略站有寫 1922、有寫 1992，遊戲內顯示以你部機為準，反正就係同一把。"
},
{
  id:"gil-kalinga50",img:"w-kalinga50-jill.jpg",map:"wmap-kalinga50-jill.webp", name:"吉爾的卡林加 .50", en:"Gil's Kalinga .50",
  cls:"手槍（.50）", ammo:".50 彈", ch:"第三章", pri:"S", miss:true, icon:"🔐",
  where:"第三章「安全詞」，孔雀莊園吉爾宅邸練習保險箱",
  trigger:"完成「公司資產」後，喺規劃室同妮可談話，再開走貨車。",
  how:[
    "偷走練習用保險箱，運返菲利佩車庫。",
    "主線做完之後，露西亞可以練開保險箱。",
    "三個步驟全部做完：鑽孔、引線、拉開門。",
    "打開就有槍同 $1,500。"
  ],
  why:".50 口徑手槍，傷害極高，打裝甲敵人好用。同時練保險箱技術，主線搶劫會用到。",
  alt:"冇替代，任務限定。",
  note:"中途退出練習就冇，一定要一次過做完三個步驟。"
},
{
  id:"francisco-lmg6",img:"w-lmg6-francesco.jpg",map:"wmap-lmg6-francesco.webp", name:"法蘭西斯科的輕機槍 6", en:"Francisco's LMG-6",
  cls:"機關槍", ammo:"機槍彈", ch:"第四章", pri:"S", miss:true, icon:"💥",
  where:"第四章「罪惡機場交鋒」，機場最後槍戰",
  trigger:"完成前面一連串機場準備任務後開。",
  how:[
    "打到切返傑森、要掩護安德莉亞裝袋嗰段。",
    "輕機槍瞓喺地，行近執起。",
    "執咗先上接應車，上車就走。"
  ],
  why:"全遊戲少數任務限定機槍，火力壓制一流。錯過冇得補。",
  alt:"冇替代。",
  note:"上車提示出現就即刻走，唔好貪執其他嘢。"
},
/* 買得到嘅金色版 */
{ id:"buy-wcr1", name:"鐵與橡木 WCR1", en:"Iron & Oak WCR-1", cls:"左輪手槍", ammo:"左輪彈", ch:"第一章起", pri:"C", miss:false, icon:"🛒", where:"Stockyard 鋼鐵與橡木", price:"$1,260", trigger:"有錢就買得。", how:["去 Stockyard 嘅鋼鐵與橡木武器店。","喺櫃檯買金色版 WCR-1。"], why:"入門級金色左輪，外觀靚但性能同普通版分別唔大。", alt:"直接拎沼澤誘餌阿克勒斯，免費。" },
{ id:"buy-es9",img:"w-es9-sandstorm.jpg",map:"wmap-es9-sandstorm.webp", name:"沙塵暴 ES9 手槍", en:"Dust Devil ES9", cls:"手槍", ammo:"手槍彈", ch:"第一章起", pri:"C", miss:false, icon:"🛒", where:"漢姆萊特 Big Shots", price:"$1,470", trigger:"有錢就買得。", how:["去漢姆萊特 Big Shots。","買金色版 ES9。"], why:"純外觀升級，性能同普通 ES9 一樣。", alt:"想省錢就用起始手槍。" },
{ id:"buy-moreland850",img:"w-moreland-watcher.jpg",map:"wmap-moreland-watcher.webp", name:"守望者專業莫蘭德 850", en:"Watchman Pro Moreland 850", cls:"霰彈槍", ammo:"霰彈", ch:"第一章起", pri:"B", miss:false, icon:"🛒", where:"Belville 戰術用品店", price:"$1,470", trigger:"有錢就買得。", how:["去 Belville 戰術用品店。","買守望者 Pro 版本。"], why:"金色霰彈入門款，早期想要可靠近戰火力可以買。", alt:"霸道保齡球館有免費獨特版，肯跑就唔使買。" },
{ id:"buy-w10",img:"w-w10-moneymaker.jpg",map:"wmap-w10-moneymaker.webp", name:"搖錢樹 W-10", en:"Fortune W-10", cls:"微型衝鋒槍", ammo:"衝鋒槍彈", ch:"第一章起", pri:"C", miss:false, icon:"🛒", where:"Tequesta 槍械彈藥", price:"$1,557", trigger:"有錢就買得。", how:["去 Tequesta 槍械彈藥。","買 W-10。"], why:"車上掃射用，精度低。收藏價值大於實戰。", alt:"螃蟹屋 VF5 更實用。" },
{ id:"buy-woodland",img:"w-longshot-woodhatch.jpg",map:"wmap-longshot-woodhatch.webp", name:"伍德哈奇長程霰彈槍", en:"Woodland Longshot", cls:"霰彈槍", ammo:"霰彈", ch:"第一章起", pri:"C", miss:false, icon:"🛒", where:"卡普里 Woodhatch", price:"$2,990", trigger:"有錢就買得。", how:["去卡普里 Woodhatch。","買長射版。"], why:"長管霰彈，射程好少少，但價錢唔平。", alt:"等免費獨特霰彈更抵。" },
{ id:"buy-starspangled",img:"w-rifle-556-starspangled.jpg",map:"wmap-rifle-556-starspangled.webp", name:"星條 556", en:"Star-Spangled 556", cls:"卡賓槍", ammo:"步槍彈", ch:"第二章起", pri:"B", miss:false, icon:"🛒", where:"南區 Phil's", price:"$3,050", trigger:"有錢就買得。", how:["去南區 Phil's。","買 556 卡賓。"], why:"穩定步槍，性能對得起價錢，中期主力可用。", alt:"金色 VF-G1 免費而且更好。" },
{ id:"buy-hind",img:"w-hind-littlecuba.jpg",map:"wmap-hind-littlecuba.webp", name:"小古巴雌鹿 步槍", en:"Little Cuba Hind", cls:"突擊步槍", ammo:"步槍彈", ch:"第三章起", pri:"C", miss:false, icon:"🛒", where:"小古巴 Martez Empeños", price:"$3,570", trigger:"有錢就買得。", how:["去小古巴 Martez Empeños。","買雌鹿。"], why:"外觀特別，性能中規中矩。", alt:"馬拉邦他幫 KZ-59 免費。" },
{ id:"buy-dq9",img:"w-dw9-dazzler.jpg",map:"wmap-dw9-dazzler.webp", name:"炫目 DW-9", en:"Dazzle DQ-9", cls:"衝鋒槍", ammo:"衝鋒槍彈", ch:"第三章起", pri:"B", miss:false, icon:"🛒", where:"Stockyard 鋼鐵與橡木", price:"$3,680", trigger:"有錢就買得。", how:["去 Stockyard 鋼鐵與橡木。","買 DQ-9。"], why:"高階衝鋒槍，室內近戰快。價錢偏高。", alt:"洗溝球莫蘭德 850 更適合室內。" },
{ id:"buy-mustang357",img:"w-mustang-honkytonk.jpg",map:"wmap-mustang-honkytonk.webp", name:"鄉村酒吧野馬 .357", en:"Country Rock Mustang .357", cls:"左輪手槍", ammo:".357 彈", ch:"第三章起", pri:"B", miss:false, icon:"🛒", where:"南區 Phil's", price:"$3,780", trigger:"有錢就買得。", how:["去南區 Phil's。","買野馬 .357。"], why:".357 口徑，單發傷害高，適合精準射擊。", alt:"吉爾卡林加 .50 免費但任務限定。" },
{ id:"buy-firebreak",img:"w-sm69-firebreak.jpg",map:"wmap-sm69-firebreak.webp", name:"阻火 SM-69", en:"Firebreak SM-69", cls:"狙擊步槍", ammo:"狙擊彈", ch:"第三章起", pri:"B", miss:false, icon:"🛒", where:"路莫斯郡 R. Willis Jr.", price:"$3,890", trigger:"有錢就買得。", how:["去路莫斯郡 R. Willis Jr.。","買防火帶 SM-69。"], why:"高階狙擊，長距離任務好用。", alt:"智殺 SM-69 免費，任務送。" },
{ id:"buy-alphadrx",img:"w-drx-rogue.jpg",map:"wmap-drx-rogue.webp", name:"惡棍阿爾法 DRX", en:"Rogue Alpha DRX", cls:"手槍", ammo:"手槍彈", ch:"第三章起", pri:"C", miss:false, icon:"🛒", where:"罪惡市中心 Quickscope", price:"$4,410", trigger:"有錢就買得。", how:["去罪惡市中心 Quickscope。","買 Alpha DRX。"], why:"高價手槍，性能提升有限，主要係收藏。", alt:"把手槍錢留返買車更好。" },
{ id:"buy-nightpower",img:"w-az1200-nitepower.jpg",map:"wmap-az1200-nitepower.webp", name:"夜力 AZ1200", en:"Night Power AZ1200", cls:"半自動霰彈", ammo:"霰彈", ch:"第三章起", pri:"B", miss:false, icon:"🛒", where:"巴爾塞羅 Black Eagle", price:"$4,830", trigger:"有錢就買得。", how:["去巴爾塞羅 Black Eagle。","買 AZ1200。"], why:"半自動霰彈，連射快，室內清場強。全頁最貴一把。", alt:"想要就買，唔急可以等第四章金庫有錢先。" }
];
