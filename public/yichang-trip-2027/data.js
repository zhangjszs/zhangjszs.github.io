export const meta={name:'宜昌',english:'Yichang',date:'2027.01.02 — 01.04',from:'武汉',nights:2,days:3,verified:'2027-01-02',budget:[2400,3400]};
export const sources={
 cruise:['三峡旅游集团 · 官方服务/咨询','https://www.hbsxly.com/html/service/tourismservice/'],
 premium:['臻享全域游参考航线','https://www.yichangly.com/line/show-7040.html'],
 ordinary:['候闸及普通两坝一峡参考','https://www.sxykzx.com/line/311175.htm'],
 weather:['中央气象台 · 宜昌','https://nmc.cn/publish/forecast/AHB/yichang.html'],
 closure:['12月20日恢复开园开航公告','https://www.ctdsb.net/c1722_202612/2937223.html'],
 train:['中国铁路 12306','https://www.12306.cn/'],
 foods:['伍家岗元旦美食推荐 · 2026-12-30','https://www.thepaper.cn/newsDetail_forward_34825257'],
 fang:['湖北日报 · 方妈红油小面','https://news.hubeidaily.net/pc/c_1906640.html'],
 buns:['荆楚网 · 仙一品包子','https://news.cnhubei.com/content/2023-10/26/content_16836113.html'],
 wenzi:['文子面 · 解放路店','https://gs.ctrip.com/html5/you/foods/fooddetail/313/101332.html'],
 ci:['慈妈大排档 · 福绥路','https://gs.ctrip.com/html5/you/foods/fooddetail/313/7857734.html'],
 yihe:['怡合老菜馆 · 东山大道','https://www.amap.com/search?query=宜昌怡合老菜馆'],
 axuan:['阿瑄12月28日发布 · 福久源','https://www.douyin.com/video/7724209881557003135'],
 fujuyuan:['宜昌政府 · 福久源夜巷桔城路6号','https://www.yichang.gov.cn/show-64228-1077261-1.html'],
 tielu:['宜昌政府 · 夜间美食街','https://www.yichang.gov.cn/html/zhengwuyizhantong/zhengwuzixun/jinriyaowen/2024/0409/1059729.html'],
 events:['宜昌发布 · 元旦演艺至1月2日','https://feng.ifeng.com/c/8zE4LWWtlQ0'],
 cave:['宜昌政府 · 三游洞','https://www.yichang.gov.cn/content-56664-1017898-1.html'],
 cavetime:['三游洞参考开放时间','https://you.ctrip.com/sight/yichang313/51725.html'],
 waterfall:['三峡大瀑布闭园升级','https://www.yichangly.com/news/show-8888.html'],
 liftbooking:['三峡游客中心 · 升船机购票二维码','https://www.sxykzxgw.cn/productxq/44.html'],
 liftupdate:['当地旅行社 · 航次更新','https://www.sxykzx.com/'],
 home1:['CBD · 峡州宾馆参考','https://hotels.ctrip.com/hotels/1481647.html'],
 home2:['滨江解放路 · 丽橙酒店参考','https://hotels.ctrip.com/hotels/1481644.html'],
 home3:['CBD · 阿里酒店参考','https://hotels.ctrip.com/hotels/2277820.html'],
 cbdgeo:['OSM CBD 商务中心锚点','https://www.openstreetmap.org/way/473590597'],
 citygeo:['OSM 镇江阁锚点','https://www.openstreetmap.org/way/1032461563'],
 cavegeo:['OSM 三游洞锚点','https://www.openstreetmap.org/node/4474371189'],
 wuyigeo:['五一广场地理参考 · Wikimedia','https://commons.wikimedia.org/wiki/Category:Wuyi_Square,Yichang'],
 map:['© OpenStreetMap 贡献者 · ODbL','https://www.openstreetmap.org/copyright'],
 elevation:['Open-Meteo · 高程 API','https://open-meteo.com/en/docs/elevation-api']
};
export const places={
 east:{name:'宜昌东站',ll:[111.36597,30.65912],note:'OSM 车站入口附近'},
 hotel:{name:'CBD购物中心 · 西陵住宿区域',ll:[111.28532,30.70792],note:'OSM CBD 商务中心代表点；酒店实际地址以订单为准'},
 city:{name:'镇江阁 · 滨江公园',ll:[111.27089,30.70336],note:'OSM 镇江阁建筑中心；步行游览沿江沿线'},
 food:{name:'福绥路 · 老城区小馆',ll:[111.280,30.694],note:'老城区大致区域，不是具体门店坐标；使用门店名称导航'},
 market:{name:'福久源夜巷',ll:[111.356,30.649],note:'五一广场附近的商圈近似锚点；桔城路6号，摊位现场确认'},
 cave:{name:'三游洞景区',ll:[111.26289,30.76713],note:'OSM 三游洞景区代表点；南津关路8号，入口另确认'},
 port:{name:'三峡游客中心',ll:[111.29823,30.68379],note:'OSM 车站锚点，实际登船口以通知为准'},
 lock:{name:'葛洲坝船闸',ll:[111.26539,30.74005],note:'OSM 一号船闸；实际闸室按调度'},
 gorge:{name:'西陵峡 · 灯影峡',ll:[111.14785,30.78849],note:'OSM 灯影峡码头附近，峡段观景锚点'},
 lift:{name:'三峡升船机',ll:[111.01291,30.83029],note:'OSM 升船机'},
 dam:{name:'坛子岭 · 三峡大坝',ll:[111.01928,30.83461],note:'坛子岭锚点；185平台等在同一坝区'}
};
const stop=(id,when,title,mode,cost,quote,detail,photo,source)=>({id,when,title,mode,cost,quote,detail,photo,source});
export const days=[
 {title:'老城烟火',label:'抵达 · 1月2日 周六',desc:'宜昌东 → CBD入住 → 老面馆 → 滨江日落 → 慈妈晚餐',stops:[
 stop('east','12:00左右','武汉 → 宜昌东','动车','参考 ¥100–150/人','从武汉出发，把新年交给长江。','实际以12306车次为准。中午到宜昌东站，不再赶往秭归博物馆。','city','train'),
 stop('hotel','12:00–13:15','CBD · 酒店寄存','打车','房费预算 ¥180–320/晚','先放下行囊，再慢慢去吃饭。','从宜昌东站打车约25–35分钟至西陵CBD附近，入住或寄存行李。两晚同住；不安排逛商场。','city','home1'),
 stop('food','13:15–14:00','文子面 · 老城午餐','打车 / 步行','约 ¥14/人','先来一碗本地人喜欢的小面。','文子面解放路店，四新横路4号，通常06:00–22:30。红油小面、豌杂面、牛肉面。想吃肥肠可看北门老刘总店，午后营业信息冲突。','noodle','wenzi'),
 stop('hotel','14:00–15:45','午后留白 · 休息','步行 / 打车','自由','不追赶景点的数字。','回酒店休息，或在老城区随意逛吃。','city','events'),
 stop('city','16:00–18:00','镇江阁 · 滨江慢走','打车 / 步行','外部滨江步道免费','从江边的夕阳走到灯火。','镇江阁→滨江公园→大南门→二马路历史街区。元旦演艺活动周期到2日，具体时段未核实。','city','events'),
 stop('food','18:00–19:30','慈妈大排档','步行 / 打车','约 ¥60/人','在老街坊的饭桌上过新年。','福绥路45号，怪味大排、肥鱼、干煸藕条、榨广椒炒肥肠。常规晚市17:00–22:00，假日以实际为准。','fish','ci'),
 stop('hotel','19:30后','零食补给 · 早休息','步行 / 打车','约 ¥30–60/两人','把明天的船票装进行囊。','便利店准备两瓶水、面包、饼干、巧克力、水果。体力够可去西坝江豚湾看非遗打铁花（具体场次未确认）；否则回CBD早睡。','bun','events')
 ]},
 {title:'船过两坝',label:'工程 · 1月3日 周日',desc:'07:30集合 → 葛洲坝/西陵峡/升船机/大坝 → 17:30计划散团 → 福久源',stops:[
 stop('port','06:30–07:30','起床 · 游客中心集合','打车 / 集合','船票待确认','一张船票，一次沿江而上的旅行。','早起吃或打包仙一品隆康路6号；建议7:00前后从CBD打车，7:30到三峡游客中心沿江大道142号。具体集合点、方向、票价和包餐以旅行社合同为准；必须确认实际过升船机。','gorge2','liftbooking'),
 stop('lock','上午 · 参考','穿过葛洲坝','游船','按跟团合同','水位抬升，船在江上“上楼”。','葛洲坝三号船闸施工，实际闸室及候闸依调度。上水和下水游览顺序可能不同。','lock','ordinary'),
 stop('gorge','中午 · 参考','西陵峡巡游','游船','跟团餐待核对','峰峦收拢，江水渐深。','欣赏西陵峡峡段，船观三峡人家，不另外上岸购买三峡人家门票。跟团餐是否包含需确认；自带零食和水。','gorge','premium'),
 stop('lift','依船期 · 参考','三峡升船机 · 必玩','游船升降','臻享 ¥688–718/人参考','把整艘船送进百米水上电梯。','选择写明实际乘船通过升船机的产品。普通两坝一峡通常不含。若臻享无票，改大坝＋实际升船机；承诺时刻以旅行社与船方通知为准。1月2日当地旅行社公告仅两班，3日库存仍待确认。','dam','liftbooking'),
 stop('dam','依船期 · 参考','登坛子岭 · 三峡大坝','景交车 / 步行','按跟团合同','站在高峡平湖前，读懂工程。','参考坛子岭、185平台、截流纪念园；上岸及车船顺序以团通知为准。带实体身份证、注意风寒。','dam','premium'),
 stop('port','17:30 · 计划','返回三峡游客中心','旅游大巴','按跟团合同','江上的一天，回到陆地。','17:30为你选定团给出的计划返城时间，并非已核验实到。若因航道或天气延误，按实际情况调整晚餐。','city','cruise'),
 stop('market','18:00–20:00','阿瑄炒饭 · 福久源夜巷','打车','夜市预算 ¥80–120/两人','让一碗热炒饭给今天收尾。','伍家岗区桔城路6号，五一广场附近；游客中心打车约15–25分钟参考。阿瑄12月28日发布的视频标注宜昌福久源，1月3日具体出摊未确认。没出摊也可逛夜巷，或回CBD铁路坝小吃街。','rice','axuan'),
 stop('hotel','20:00后','回CBD · 同一家酒店','打车','自由','吃饱了就回家。','不再硬排晚场，回酒店休息。','city','home1')
 ]},
 {title:'慢慢回家',label:'休闲 · 1月4日 周一',desc:'方妈过早 → 市区留白 → 怡合午饭 → 宜昌东晚返武汉',stops:[
 stop('food','09:00–10:00','方妈面馆 · 睡醒过早','打车 / 步行','约 ¥10–20/人','用一碗热面叫醒最后一天。','福绥横路3号，红油肥肠面、宜昌豆皮；通常06:00–13:00。','noodle','fang'),
 stop('hotel','10:00–12:00','退房寄存 · 自由活动','步行 / 打车','自由','今天不需要再买一个景区。','4号晚返武汉是主方案。若不回武汉则确认酒店延住一晚。想看风景可在滨江公园慢走，不重复三峡人家。','city','home1'),
 stop('hotel','12:00–14:00','怡合老菜馆午餐','步行 / 打车','约 ¥60–77/人','吃点真正的宜昌家常菜。','东山大道102号附近，鱼丸锅、土广椒炒鳝鱼丝、家常热炒，参考11:00–14:00；以门店为准。','fish','yihe'),
 stop('east','下午–晚上','宜昌东 → 武汉','打车 / 动车','参考 ¥100–150/人','晚上回武汉再吃再玩。','午后取行李，按12306和实际车次返程，预留至少40分钟进站。如因天气或船期变更留到5号，启用下一个机动日，不必强行延住。','city','train')
 ]},
 {title:'峡口寻洞',label:'机动 · 1月5日 周二 · 仅延住时',desc:'只有延住才去三游洞，下午返武汉；4日晚已返程则跳过',optional:true,stops:[
 stop('hotel','08:30–09:30','早饭 · 退房','步行 / 打车','一晚额外房费','这一天只属于临时多留的我们。','如果1月4日晚已经回武汉，整日自动跳过；若延住，退房寄存行李，从CBD出发。','bun','home1'),
 stop('cave','09:30–12:00','三游洞 · 摩崖石刻','打车 / 步行','¥60–65/人参考','千年前的诗人，也在峡口停过脚。','南津关路8号，悬崖洞穴、摩崖石刻、至喜亭、陆游泉。通常08:30–17:30，16:30停止入园，游览约1–2小时，市区打车约20–30分钟参考。12月20日已恢复开园；冬季栈道湿滑留意临时管控。','cave','cavetime'),
 stop('hotel','12:00–14:00','老城午饭 · 取行李','打车','按实际','不必再跑另一个景区。','若有时间吃本地小馆，随后回酒店取行李；也可直接去宜昌东。三峡大瀑布目前闭园升级，不安排。','city','waterfall'),
 stop('east','下午–晚上','宜昌东 → 武汉','打车 / 动车','参考 ¥100–150/人','把峡江记忆带回家。','根据5日实际车次，留至少40分钟进站；5日返程为备选计划，未购票。','city','train')
 ]}
];
export const foods=[
 {name:'文子面（解放路店）',badge:'2日午餐 · 老面馆',address:'四新横路4号',detail:'红油小面、豌杂面、牛肉面；常规06:00–22:30，午后比早餐专门店稳妥。',cost:'¥14/人',art:'noodle',source:'wenzi'},
 {name:'慈妈大排档',badge:'2日晚餐 · 老街坊',address:'福绥路45号',detail:'怪味大排、肥鱼、干煸藕条、榨广椒炒肥肠；晚市17:00–22:00。',cost:'约 ¥60/人',art:'fish',source:'ci'},
 {name:'仙一品包子铺',badge:'3日过早 · 赶船',address:'隆康路6号（隆中路小学斜对面）',detail:'猪肉包、香辣牛肉包、米酒；通常24小时，赶船前打包。',cost:'¥8–15/人',art:'bun',source:'buns'},
 {name:'阿瑄炒饭 · 福久源夜巷',badge:'3日晚餐 · 点名打卡',address:'伍家岗区桔城路6号',detail:'阿瑄12月28日视频标注宜昌福久源，1月3日晚出摊待确认；其他小摊随意逛。',cost:'夜市约 ¥80–120/两人',art:'rice',source:'axuan'},
 {name:'方妈面馆',badge:'4日过早 · 红油肥肠',address:'西陵区福绥横路3号',detail:'40多年老面馆，肥肠红油小面、宜昌豆皮；通常06:00–13:00。',cost:'¥10–20/人',art:'noodle',source:'fang'},
 {name:'怡合老菜馆',badge:'4日午餐 · 家常菜',address:'东山大道102号附近',detail:'鱼丸锅、土广椒炒鳝鱼丝、家常热炒；参考午市11:00–14:00。',cost:'约 ¥60–77/人',art:'hotpot',source:'yihe'},
 {name:'铁路坝小吃街 / 陶珠路',badge:'夜市备选 · 不绕路',address:'铁路坝：夷陵大道58号CBD；陶珠路：老城区',detail:'萝卜饺子、顶顶糕、炕土豆、烤串。铁路坝近CBD，晚归可选陶珠路；具体摊位因天气调整。',cost:'¥50–100/两人参考',art:'bun',source:'tielu'}
];
export const hotels=[
 {name:'CBD / 夷陵广场区域',address:'西陵区夷陵大道58号周边',detail:'按已定的CBD附近住宿，1月2–4日两晚同住。酒店未预订。',source:'cbdgeo'},
 {name:'峡州宾馆（CBD店）',address:'夷陵大道78号',detail:'近夷陵广场，传统宾馆备选；房价和房态以实际为准。',source:'home1'},
 {name:'丽橙酒店·悦（滨江公园店）',address:'陶珠路31号',detail:'靠老城与滨江，若更喜欢江边可选。',source:'home2'}
];
export const checklist=[
 ['train','往返高铁','1月2日中午抵宜昌东；4日晚返武汉，5日仅为延住备选。实际以12306为准。'],
 ['lift','跟团实际升船机','确认3日7:30集合、实际乘船过升船机、是否包餐、17:30计划散团和调整政策。'],
 ['hotel','CBD两晚住宿','1月2日入住，4日退房；如延住到5日另确认房态。'],
 ['weather','冬季出行装备','防风外套、保暖帽、防滑鞋，雨雪或大雾按运营方通知。'],
 ['snacks','先买船上补给','2日晚买水、面包、巧克力、饼干、水果；身份证、充电宝。'],
 ['night','阿瑄炒饭','3日出摊以视频或摊位当天为准；福久源其他摊位、铁路坝为备选。'],
 ['cave','5日机动三游洞','仅延住时安排，确认开园及5日动车；已回武汉则跳过。']
];
export const expenses=[['往返动车','¥400–600'],['两晚酒店','¥360–640'],['臻享全域游双人参考','¥1,376–1,436'],['餐饮、当地交通','¥300–600'],['可选延住及三游洞','另计约 ¥300–500'],['主方案双人参考预算','约 ¥2,400–3,400']];
