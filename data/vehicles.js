/* 載具資料。價錢同報酬係攻略站報告嘅典型數字，會隨車況浮動。
   優先級：S 必做、A 推薦、B 有時間先做、C 可以跳 */
window.VEHICLES = [
{
  id:"andrew-thrax",img:"v-andrew-thrax.jpg",map:"vmap-andrew-thrax.webp", name:"安德魯·諾德嘅瑟雷斯", en:"Truffade Andrew Node's Thrax",
  cls:"超跑", ch:"第三章", pri:"S", miss:false, icon:"💎",
  where:"星魚島 Sabal Circle 東南邊豪宅車庫（罪惡市北部 Rialto 群島，Waxman 島北面）",
  trigger:"第三章先開得。Cal 發短訊之後，用 WAiNK 掃公廁嘅「#NoFlushers」QR code 起任務，再掃 10 個塗鴉。第二章掃唔到，企喺塗鴉前面都冇提示。",
  price:"拎車免費，登記費 $70,000；用首次免費登記就 $0",
  how:[
    "去到第三章，Cal 會發短訊。先用 WAiNK 掃公廁入面「停止！唔好沖廁！#NoFlushers」嘅 QR code 起任務（例如安全屋北面 Dynamix 健身房嗰個廁所），掃完佢會叫你等群組消息。",
    "海洋海灘一帶搵通渠佬塗鴉，全區共 15 個，掃夠 10 個就得。畫喺行人路同渠蓋旁邊，由南面海灘掃到北面 Oldby 島，位置見下面清單。",
    "行到塗鴉前面要行慢，等手掣震、右下角彈提示，先長按十字鍵上開 WAiNK，對住塗鴉上面個圖示按 R1。冇震即係未鎖定或者任務未開始。",
    "掃夠 10 個會被拉入群組，地圖 pin 出 Ocean Beach 西面一個鎖住嘅車庫。",
    "門邊有張便條，翻起佢見密碼 8554013。入去睇一圈，星魚島豪宅就會標上地圖。",
    "去豪宅扑暈兩個守衛，開車庫揸走架藍色瑟雷斯。守衛搞唔掂就用手機叫車服務，由後園水邊摸入去。",
    "揸返蓋爾霍恩港沃特金斯汽車零件，入車庫先重新烤漆，再揀登記，第一次會顯示 Free。"
  ],
  why:"全遊戲唯一 Speed 9.2 嘅車，加速 8.9，快過普通瑟雷斯 0.5 速度。無追蹤器、保安已關、唔需要鑰匙複製器，用首次免費登記即係 $0 攞走最快嗰架。",
  alt:"唔想掃 10 個塗鴉就揀 Progen 皇家紅寶石 Emerus（登記費 $29,900）或 Vapid 熱火 Hustler（$21,900），都係無追蹤器、摩西收得。",
  note:"免費登記只有一次，用咗就冇，所以第二章唔好亂用，留到第三章拎到呢架先用。登記獨特車會彈警告話會失去個獨有名，性能唔變。未登記之前一死或者被拉就會冇咗架車。"
},
{
  id:"vanessa-growler",img:"v-vanessa-growler.webp", name:"凡妮莎嘅粉紅 Pfister Growler", en:"Vanessa's Pink Pfister Growler",
  cls:"跑車", ch:"第三章", pri:"S", miss:true, icon:"🩷",
  where:"La Perle，Del Rio 大道車庫（Auntie's Place 附近、汽車旅館旁邊條巷入去）",
  trigger:"搬入灣濱公寓之後，調查 201 號房三個線索再開車庫。",
  price:"免費，車值約 $22,660",
  how:[
    "入灣濱公寓 201 號房，睇走廊紀念相，線索寫住「Muffins」。",
    "化妝枱記事本寫「Queen」，背面寫「15」。",
    "開電腦輸入 MuffinsQueen15。",
    "手機 WhatUp 搵 Unknown 對話，攞車庫密碼 92665。",
    "去 La Perle Del Rio 大道車庫，入 92665 開門，揸走架粉紅 Growler，自動註冊。"
  ],
  why:"免費跑車，性能好過你第三章買得到嘅同價車。車庫開咗之後永久歸你。",
  alt:"想要更快嘅車就要等蘭迪清單或者第四章公司座駕。",
  note:"第三章完之前一定要去，第四章之後房同車庫都入唔到。"
},
{
  id:"moses-crawler",img:"v-moses-crawler.webp", name:"'82 爬行者（日常代步車）", en:"'82 Crawler",
  cls:"越野車", ch:"第二章", pri:"A", miss:false, icon:"🚙",
  where:"搜索區中央一棟老房子旁邊（摩西嘅委託）",
  trigger:"完成「摩西」之後，技師傳相叫你偷車。",
  price:"報酬 $1,250，車況好另加 $500",
  how:[
    "跟相片去搜索區中央，白色爬行者停喺屋旁邊。",
    "可以擊退守衛，也可以直接上車走。",
    "送去蓋爾霍恩港車庫。",
    "車況好（唔好撞）先有 $500 加成。"
  ],
  why:"第二章最快一筆穩定收入，順便解鎖摩西車庫同後續賣車生意。",
  alt:"同樣係賣車，之後「替摩西竊取載具」六張單價錢更高。"
},
{
  id:"moses-gift", name:"摩西嘅禮物", en:"Moses' Gift",
  cls:"肌肉車", ch:"第二章", pri:"B", miss:true, icon:"🎁",
  where:"保修廠旁邊細車庫",
  trigger:"幫摩西交完六架車（替摩西竊取載具）之後收短訊。",
  price:"免費",
  how:[
    "完成摩西六張偷車單。",
    "等佢傳短訊，去保修廠旁邊細車庫。",
    "車停喺入面，可以自己註冊或者賣。"
  ],
  why:"免費多一架車位存貨，唔算特別快，但零成本。",
  alt:"賣咗佢換現金都係一個選擇。"
},
{
  id:"dominator-highway",img:"v-dominator-highway.webp", name:"火爆公路霸者", en:"Highway Dominator",
  cls:"肌肉車", ch:"第二章", pri:"B", miss:false, icon:"🔥",
  where:"拉卡斯卡拉汽車旅館（蓋爾霍恩港海灘邊）停車場",
  trigger:"搶劫點，冇任務限制。",
  price:"免費，順便開保險箱 $3,000 幾",
  how:[
    "去拉卡斯卡拉汽車旅館，停車場直接揸走。",
    "順便入頂樓開保險箱，密碼 6969。",
    "保險箱有現金、毒品同拾荒者 VF5C 衝鋒槍。"
  ],
  why:"一架車加一個保險箱，兩樣一次過。肌肉車起步快，適合市區。",
  alt:"想收藏先做，代步用爬行者或者 Growler 更好。"
},
{
  id:"nightblade",img:"v-nightblade.webp", name:"西部暗夜之刃", en:"Western Nightblade",
  cls:"電單車", ch:"第二章", pri:"A", miss:false, icon:"🏍",
  where:"安柏希亞，終章幫中央車庫下層",
  trigger:"摩西偷車單之一，收到單就去得。",
  price:"報酬 $6,310",
  how:[
    "去安柏希亞終章幫地盤。",
    "由北邊爬綠色貨櫃，再翻圍欄。",
    "車庫下層搵暗夜之刃，揸走送去摩西。"
  ],
  why:"六張偷車單入面報酬最高嘅一架。電單車本身操控好，想留就註冊。",
  alt:"想要更快電單車，之後泥地俱樂部租桑切斯。",
  note:"運送途中撞散車身會扣報酬。"
},
{
  id:"burmes", name:"絕緻巴默思", en:"Declasse Burmes",
  cls:"廂型車", ch:"第二章", pri:"B", miss:false, icon:"🚐",
  where:"格雷森東北，屋東邊棚屋車庫",
  trigger:"摩西偷車單之一。",
  price:"報酬 $4,200",
  how:[
    "去格雷森東北嗰間屋。",
    "車庫喺屋東邊嘅棚屋。",
    "拖車入面塊牌寫住密碼 2727，開門揸走。"
  ],
  why:"報酬第二高嘅偷車單，廂型車仲可以用嚟做運貨任務。",
  alt:"只想賺錢就做晒六張，最貴係暗夜之刃。"
},
{
  id:"baja", name:"畢福亡徒", en:"BF Baja",
  cls:"越野沙灘車", ch:"第二章", pri:"B", miss:false, icon:"🏜",
  where:"鹿皮沼澤車堆",
  trigger:"摩西偷車單之一。",
  price:"報酬 $3,350",
  how:[
    "去鹿皮沼澤車堆，搵銀色越野沙灘車。",
    "同司機傾，叫佢停車。",
    "得一個座位，一定要一個人去。"
  ],
  why:"越野能力強，沼澤同泥地好用。",
  alt:"兩個座位需求嘅話，揀其他車。",
  note:"帶同伴去會坐唔落。"
},
{
  id:"puncture", name:"穿刺者", en:"Puncturer",
  cls:"跑車", ch:"第三章", pri:"B", miss:false, icon:"🏎",
  where:"安柏希亞扣押場，院子最入面黑白相間嗰架",
  trigger:"比利支線「商場鼠竄」之後，威曼傳訊息。",
  price:"免費",
  how:[
    "去安柏希亞扣押場，大門按鈕喺左邊。",
    "院子最入面有黑白相間嗰架，旁邊兩個警察。",
    "揸走之後甩三星通緝，可以沿鐵軌由城北鐵路隧道走。"
  ],
  why:"免費跑車，性能中上，外觀特別。",
  alt:"凡妮莎 Growler 更快而且零通緝，優先做嗰個。",
  note:"三星通緝，走之前先準備好甩警路線。"
},
{
  id:"hessler32", name:"'32 赫士勒", en:"'32 Hessler",
  cls:"老爺車", ch:"第三章", pri:"C", miss:false, icon:"🚗",
  where:"「來歷不明」第三部分，哈利法克斯條船旁邊貨櫃",
  trigger:"完成「來歷不明」第二、三部分。",
  price:"免費，貨櫃另有約 $2,500 財物",
  how:[
    "跟「來歷不明」主線去到船邊。",
    "貨櫃有現金同珠寶約 $2,500。",
    "隔籬架老爺車可以自留或者賣。"
  ],
  why:"純收藏老爺車，速度慢。真正價值係旁邊嘅現金珠寶。",
  alt:"想賺錢就賣，想收藏就註冊。"
},
{
  id:"yhotel-cars", name:"Y Hotel 車道啲車", en:"Y Hotel Driveway Cars",
  cls:"多款", ch:"第三章", pri:"A", miss:true, icon:"🏨",
  where:"Y Hotel 車道",
  trigger:"第四章搬入 Y Hotel 之前。",
  price:"免費",
  how:[
    "第三章末，搬入 Y Hotel 之前去酒店車道。",
    "車道有幾架車可以直接揸走。",
    "想留就即刻註冊，唔係會被清。"
  ],
  why:"免費多幾架車選擇，過咗就冇。順路嘅話值得望一眼。",
  alt:"主力車已經有 Growler 就唔急。",
  note:"第四章開始之後酒店車道唔再係自由取車點。"
},
{
  id:"land-comet-s2",img:"v-land-comet-s2.webp", name:"菲斯特陸上彗星 S2", en:"Pfister Comet S2 Land",
  cls:"跑車", ch:"第四章", pri:"A", miss:false, icon:"🏁",
  where:"名流進口汽車（「公司座駕」任務）",
  trigger:"完成「泳池日」後，去酒店大堂搵桑提諾。",
  price:"免費，任務送兩架",
  how:[
    "同桑提諾講，接受即刻出發，酒店免費派車。",
    "揀車時先為傑森揀，再為露西亞揀。",
    "選項中以菲斯特陸上彗星 S2 基本性能最高。",
    "坐入去撳叉確認，兩架車都歸你。"
  ],
  why:"免費兩架跑車，性能係嗰批選擇中最好。可以改裝或者賣。",
  alt:"已經有 Growler 都仍然值得拎，兩架可以輪住用。",
  note:"揀車時可以用望尻掃描展示車，順便入圖鑑。"
},
{
  id:"enduro-crest",img:"v-enduro-crest.webp", name:"Dinka Enduro＋Crest 獨木舟", en:"Dinka Enduro & Crest",
  cls:"電單車／小艇", ch:"第一章", pri:"B", miss:true, icon:"🛶",
  where:"傑森屋企下面同水邊",
  trigger:"終極版先有呢兩件獎勵載具。",
  price:"隨版本附送",
  how:[
    "傑森屋企下面搵 Enduro 電單車。",
    "水邊搵 Crest 獨木舟。",
    "第一章完之前用，之後冇。"
  ],
  why:"沼澤同泥地路況差，電單車比車好用；獨木舟入淺水。",
  alt:"普通版玩家用 Ganado 代替。"
},
{
  id:"ganado70",img:"v-ganado70.webp", name:"'70 鋼納多", en:"'70 Ganado",
  cls:"經典車", ch:"第一章", pri:"B", miss:false, icon:"🚙",
  where:"傑森本身架車",
  trigger:"序章之後就有。",
  price:"免費",
  how:[
    "主線「只是小擦傷」可以免費維修加重新噴漆。",
    "揀引擎免費維修，顏色任揀。",
    "唔好課金升級，架車第二章會換。"
  ],
  why:"第一章主力車，免費保養，唔使特別照顧。",
  alt:"第一章尾就會冇，唔值得投資。"
},
{
  id:"phoenix", name:"紅色不死鳥", en:"Red Phoenix",
  cls:"肌肉車", ch:"第一章", pri:"C", miss:false, icon:"🐦",
  where:"漢姆萊特扣押場（「避人耳目」任務）",
  trigger:"卡爾喺蘭托礁島北岸沙灘等，跟主線做。",
  price:"免費",
  how:[
    "翻圍欄入扣押場。",
    "拖車後面解開不死鳥，揸去大門等開閘。",
    "之後去修車廠換色，停入布萊恩車庫。"
  ],
  why:"任務車，唔會自動變成你嘅個人車。想留要自己註冊。",
  alt:"性能一般，收藏意義大於實用。"
}
];
