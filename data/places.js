/* 地點資料：地名 → 區域、類型、描述、相關物品 */
window.PLACES = [
{id:'sirens-chest', name:'海妖寶箱珠寶店', en:"Siren's Chest", zone:'蘭托礁島', type:'珠寶店',
 desc:'蘭托礁島嘅珠寶店，收購贓物珠寶同賣首飾。第一章喺呢度買 $475 項鍊俾露西亞，第二章可以抵押換現金。',
 rel:[{t:'露西亞嘅項鍊 $475',h:'missable.html?id=lucy-necklace'}]},

{id:'watson-bay-safehouse', name:'華森灣安全屋', en:'Watson Bay Safehouse', zone:'華森灣', type:'搶劫機會',
 desc:'La Polilla Negra 嘅據點，入面有五個守衛。金色 VF-G1 喺廚房隔籬房窗下木枱黑盒，夾萬喺微波爐下面，密碼 1819。',
 rel:[{t:'金色 VF-G1 步槍',h:'weapon.html?id=lapolia-vfg1-gold'}]},

{id:'starlet-motel', name:'初星汽車旅館', en:'Starlet Motel', zone:'蓋爾霍恩港', type:'第二章住處',
 desc:'第二章你同露西亞住嘅旅館。入面有兩張收藏卡、兩本雜誌、威曼試車。「辦理退房」之後全間消失。',
 rel:[{t:'初星旅館卡＋雜誌',h:'missable.html?id=starlet-cards'}]},

{id:'rusty-anchor', name:'鏽蝕船錨酒吧', en:'The Rusty Anchor', zone:'蘭托礁島', type:'酒吧',
 desc:'卡爾成日蒲嘅酒吧。「身陷沼澤」開頭嗰晚可以買鏽蝕船錨 T-shirt 同帽，過咗就冇。',
 rel:[{t:'鏽蝕船錨 T-shirt＋帽',h:'missable.html?id=rusty-anchor-merch'}]},

{id:'super-value-world', name:'超值世界', en:'Super Value World', zone:'蓋爾霍恩港', type:'服裝店',
 desc:'蓋爾霍恩港南邊嘅平價服裝店。「姊妹淘之旅」之後嚟買衫，搬去罪惡市之前做完。',
 rel:[{t:'這樣好看嗎？（買衫）',h:'missable.html?id=outfit-shopping'}]},

{id:'bayside-apartment', name:'灣濱公寓 201 號房', en:'Bayside Apartment 201', zone:'罪惡市', type:'第三章住處',
 desc:'第三章罪惡市住處。房入面有三個線索指向凡妮莎架粉紅 Growler：走廊相「Muffins」、記事本「Queen」「15」、電腦密碼 MuffinsQueen15。',
 rel:[{t:'凡妮莎粉紅 Growler',h:'missable.html?id=vanessa-growler'}]},

{id:'la-perle-garage', name:'La Perle Del Rio 大道車庫', en:'La Perle Del Rio Garage', zone:'罪惡市', type:'車庫',
 desc:'凡妮莎嘅私人車庫，密碼 92665。開門入面就係粉紅 Pfister Growler，值約 $22,660。',
 rel:[{t:'凡妮莎粉紅 Growler',h:'missable.html?id=vanessa-growler'}]},

{id:'y-hotel', name:'Y Hotel', en:'Y Hotel', zone:'罪惡市', type:'第四章住處',
 desc:'第四章住嘅酒店，喺 Vice Beach 島 Ocean Beach 海濱，房號 701。由灣濱公寓開車過去約 1.53 英里，正門有代客泊車，豪車就泊喺門口車道。搬入之前可以偷走呢批車，過咗就冇。酒店南面係 Atlantic Court 車庫（$50,000，Daily Driver 之後可買）。',
 rel:[{t:'Y Hotel 車道啲車',h:'missable.html?id=yhotel-cars'}]},

{id:'three-rum-shop', name:'三醺酒行', en:'Three Sheets Liquor', zone:'蘭托礁島', type:'酒行',
 desc:'蘭托礁島南邊酒行。雪莉叫你嚟拎 Salty Squid 蘭姆酒，L2 鎖定店員開口問。',
 rel:[{t:'雪莉的蘭姆酒',h:'missable.html?id=sherry-rum'}]},

{id:'key-lento-store', name:'247 便利店（蘭托礁島）', en:'247 – Key Lento', zone:'蘭托礁島', type:'便利店',
 desc:'蘭托礁島 247。雜誌架有 RX Men 同 Off the Hook；櫃檯買 Zombix $15。',
 rel:[]},

{id:'hamlet-store', name:'247 便利店（漢姆萊特）', en:'247 – Hamlet', zone:'漢姆萊特', type:'便利店',
 desc:'漢姆萊特 247。雜誌架有 ¡BOMBAZO!、Special Friends Force、Body Copy。',
 rel:[]},

{id:'eager-beaver', name:'Eager Beaver Express', en:'Eager Beaver Express', zone:'蓋爾霍恩港', type:'便利店',
 desc:'蓋爾霍恩港便利店，雜誌架有 11:59 同 Foiled。',
 rel:[]},

{id:'globe-oil', name:'Globe Oil 油站', en:'Globe Oil', zone:'蘭托礁島', type:'油站',
 desc:'蘭托礁島油站，櫃檯有 Zombix $15，亦可以加油同補給。',
 rel:[]},

{id:'ramons-groceries', name:"Ramon's Groceries", en:"Ramon's Groceries", zone:'蘭托礁島', type:'雜貨店',
 desc:'蘭托礁島雜貨店，有 Zombix 同日常補給。',
 rel:[]},

{id:'southwind-boatworks', name:'南風謝爾文船廠', en:'Sherwin Boatworks, Southwind', zone:'南風', type:'載具熱點',
 desc:'第一章最穩攞飛機嘅地方：細機庫有 Mammoth Dodo 水上飛機，停車場東面碼頭有 Buckingham Maverick 直升機。',
 rel:[]},

{id:'key-lento-runway', name:'基拉蘭托簡易跑道', en:'Key Lento Airstrip', zone:'蘭托礁島', type:'載具熱點',
 desc:'蘭托礁島嘅小型跑道，停住輕型飛機，起飛距離短。',
 rel:[]},

{id:'edwards-airport', name:'亨利 J 愛德華茲機場', en:'Henry J. Edwards Airport', zone:'蓋爾霍恩港', type:'機場',
 desc:'主線「萬裡無雲」用到嘅機場，位於蓋爾霍恩港一帶。',
 rel:[]},

{id:'wild-hog-point', name:'野豬角', en:'Wild Hog Point', zone:'野豬角', type:'區域',
 desc:'西北面荒野地帶，第二章之後先開。有野外載具同狩獵點。',
 rel:[]},

{id:'vcia', name:'罪惡市國際機場', en:'Vice City International Airport (VCIA)', zone:'罪惡市', type:'機場',
 desc:'罪惡市國際機場，第四章「罪惡機場交鋒」大劫案地點。法蘭西斯科嘅輕機槍 6 喺最後槍戰地面。',
 rel:[{t:'法蘭西斯科輕機槍 6',h:'missable.html?id=francisco-lmg'}]},

{id:'mile-zero', name:'零英里', en:'Mile Zero', zone:'零英里', type:'軍事基地',
 desc:'軍事基地，有戰機但高危，闖入即通緝。',
 rel:[]},

{id:'pelican-valley', name:'佩利肯谷', en:'Pelican Valley', zone:'佩利肯谷', type:'區域',
 desc:'沼澤獵區。殘酷獵人 SM-69 喺獵人小屋兩屋之間木板棧道、鱷魚屍體旁；遺失毒品有兩包喺鱷魚群旁邊冰箱。',
 rel:[{t:'殘酷獵人 SM-69',h:'weapon.html?id=cruel-huntsman-sm69'}]},

{id:'bobcat-cay', name:'山貓礁', en:'Bobcat Cay', zone:'山貓礁', type:'區域',
 desc:'東南面小島。La Polilla Negra 金色 KZ-59 喺呢度嘅據點。',
 rel:[{t:'金色 KZ-59',h:'weapon.html?id=lapolia-kz59-gold'}]},

{id:'bobcat-bight', name:'山貓灣', en:'Bobcat Bight', zone:'山貓灣', type:'區域',
 desc:'山貓礁北端。旋轉尼帕 .38 卡喺樹上動力滑翔傘座位。',
 rel:[{t:'旋轉尼帕 .38',h:'weapon.html?id=turn-nipper38'}]},

{id:'key-lento', name:'蘭托礁島', en:'Key Lento', zone:'蘭托礁島', type:'區域',
 desc:'第一章主場，傑森屋企所在。章末「遊客陷阱」之後屋企永久關閉。',
 rel:[{t:'傑森屋五本雜誌',h:'missable.html?id=jason-magazines'}]},

{id:'hamlet', name:'漢姆萊特', en:'Hamlet', zone:'漢姆萊特', type:'區域',
 desc:'罪惡市北面小鎮。阿克勒斯沼澤誘餌喺西南沼澤最大海邊建築；Malabonte KZ-59 喺鎮內。',
 rel:[{t:'沼澤誘餌阿克勒斯',h:'weapon.html?id=swamp-bait-akulus'}]},

{id:'watson-bay', name:'華森灣', en:'Watson Bay', zone:'華森灣', type:'區域',
 desc:'La Polilla Negra 活動範圍。安全屋搶劫機會喺呢度，Monte 1922 亦喺附近。',
 rel:[{t:'蒙特的 1922',h:'missable.html?id=monty-1922'}]},

{id:'vice-city', name:'罪惡市', en:'Vice City', zone:'罪惡市', type:'城市',
 desc:'第三章之後主場。南區、市中心、小古巴、罪惡海灘都喺呢一帶。',
 rel:[]},

{id:'little-cuba', name:'小古巴', en:'Little Cuba', zone:'小古巴', type:'區域',
 desc:'罪惡市西面社區，有 Ron Stop’n’Snack 同多間小店。',
 rel:[]},

{id:'capri', name:'卡普里', en:'Capri', zone:'卡普里', type:'區域',
 desc:'第二章 Capri Cops 任務所在，警車後備箱有莫蘭德 850。',
 rel:[{t:'卡普里警局莫蘭德 850',h:'missable.html?id=capri-moreland'}]},

{id:'gellhorn', name:'蓋爾霍恩港', en:'Port Gellhorn', zone:'蓋爾霍恩港', type:'城市',
 desc:'第二章主場。初星汽車旅館、Eager Beaver、超值世界都喺呢度。',
 rel:[{t:'初星汽車旅館',h:'place.html?id=starlet-motel'}]},

{id:'ambrosia', name:'安柏希亞', en:'Ambrosia', zone:'安柏希亞', type:'區域',
 desc:'內陸農業區，大片甘蔗田同農場。',
 rel:[]},

{id:'moses-garage', name:'摩西車庫', en:"Moses' Garage", zone:'摩西車庫', type:'車庫',
 desc:'第二章開賣車生意之後嘅基地，可以改車同存車。',
 rel:[]},

{id:'pink-poodle', name:'歡豔', en:'The Pink Poodle', zone:'蓋爾霍恩港', type:'娛樂場所',
 desc:'蓋爾霍恩港俱樂部。「午後歡豔」之後可以打撞球，搬走之前做完。',
 rel:[{t:'歡豔撞球對手',h:'missable.html?id=pink-poodle'}]},

{id:'palmer-warehouse', name:'帕爾默漁業倉庫', en:'Palmer Fisheries Warehouse', zone:'漢姆萊特', type:'搶劫機會',
 desc:'KZ-59 據點之一，要清場先執。',
 rel:[{t:'帕爾默 KZ-59',h:'weapon.html?id=drug-mule-kz59'}]},

{id:'nova-scrapyard', name:'Nova 廢車場', en:'Nova Scrapyard', zone:'其他', type:'搶劫機會',
 desc:'KZ-59 據點之一，貨櫃同廢車之間有守衛。',
 rel:[]},

{id:'kingpin-bowling', name:'Kingpin 保齡球館', en:'Kingpin Bowling', zone:'其他', type:'搶劫機會',
 desc:'莫蘭德 850 據點，入面有守衛，清場先執槍。',
 rel:[{t:'守望者專業莫蘭德 850',h:'weapon.html?id=bowling-moreland850'}]},

{id:'fishing-cabin', name:'釣魚小屋', en:'Fishing Cabin', zone:'腹灣', type:'搶劫機會',
 desc:'W-22 據點，沼澤邊嘅小屋，要清場。',
 rel:[{t:'國王釣手 W-22',h:'weapon.html?id=kingfisher-w22'}]},

{id:'manatee-motel', name:'海牛汽車旅館', en:'Manatee Motel', zone:'腹灣', type:'搶劫機會',
 desc:'Laird 350 據點，房間內有槍，注意走廊守衛。',
 rel:[{t:'Laird 350',h:'weapon.html?id=kingfisher-laird350'}]}
];
