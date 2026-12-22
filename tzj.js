/* 探逐積：各縣市交通題目。每題一個固定 id，之後交通網站直接讀這個檔。
   site 填上交通網站網址後，追蹤頁會自動出現連結。 */
window.TZJ={v:1,updated:'2026-12-22',site:'',items:[
{id:'kh-zhongshan-kaixuan',c:'高雄市',t:'前鎮區',place:'中山三路×凱旋四路',kind:'light',q:'輕軌一過，紅綠燈的連線就亂掉',
 rep:'c337',who:'郭建盟',asked:'2026-09-22',
 ans:'「中山路、凱旋路是最頭痛的路口，我們大概 10 月份一定會完成。」',by:'交通局代理局長 張淑娟',due:'2026-10-31',dueT:'2026 年 10 月',
 log:[['7 月','交通局說整體工程最快 9 月完工','https://udn.com/news/story/7327/9642515'],['8/10','路口號誌線路改接施工','https://news.ltn.com.tw/news/life/breakingnews/5529309'],['11/5','預告再調整號誌，11/9 晚上刨鋪路面','https://news.ltn.com.tw/news/life/breakingnews/5628917']],
 now:'還沒查到完工消息',done:'',src:'https://cissearch.kcc.gov.tw/Upload/Attachment/BulletinDraft/7940/b11ba72e-2ef1-4e6c-bc59-d6ff4bc646d2.pdf',yt:'wv8rW5xJY8s'},
{id:'kh-zuoying-345',c:'高雄市',t:'左營區',place:'左營大路 345 巷、372 巷口',kind:'walk',q:'長輩過馬路，看不到還剩幾秒',
 rep:'c314',who:'陳麗珍',asked:'2026-09-22',
 ans:'「如果取得桿位之後會儘速，希望年底能夠完成。」',by:'交通局代理局長 張淑娟',due:'2026-12-31',dueT:'2026 年底',
 log:[['9/22','行人號誌還缺西北角一支桿子','']],
 now:'還沒查到完工消息',done:'',src:'https://cissearch.kcc.gov.tw/Upload/Attachment/BulletinDraft/7940/b11ba72e-2ef1-4e6c-bc59-d6ff4bc646d2.pdf',yt:''},
{id:'tc-longjing-farm',c:'臺中市',t:'龍井區',place:'龍井的農路路口',kind:'crash',q:'半年 9 件死亡車禍，多在農路路口',
 rep:'c187',who:'林孟令',asked:'2026-08-24',
 ans:'可以用紅綠燈以外的交通設施協助，「這我們來研議」。',by:'交通局長 葉昭甫',due:'',dueT:'',
 log:[['8/24','件數是議員質詢時說的；去年一整年 7 件',''],['8/24','議員要求全區普查，局長答「好」','']],
 now:'還沒查到普查結果',done:'',src:'https://yishi.tccc.gov.tw/meeting-records/e06f3786-961e-4e3c-a0a4-f00ce8154e92',yt:'bHTtgORAGRY'},
{id:'tc-nantun-xinsheng',c:'臺中市',t:'南屯區',place:'新生橋下停車場',kind:'park',q:'發包快 1 年，還沒動工',
 rep:'',who:'朱暖英',asked:'2026-08-25',
 ans:'營運商找到了，等綠化計畫審查，「我再加速，再跟議座回報時間點」。',by:'交通局長 葉昭甫',due:'',dueT:'',
 log:[['8/25','議員說兩個會期問了兩次','']],
 now:'還沒查到動工消息',done:'',src:'https://yishi.tccc.gov.tw/meeting-records/56865f23-b2a5-4f0f-8726-c02a6442aa2c',yt:''}
],
/* 工程解法：先進國家用道路設計降低傷亡的做法，每筆都要有官方或研究出處 */
fixes:[
{id:'fix-roundabout',k:'round',place:'路口改成圓環',cty:'美國',flag:'US',n:'−82%',nt:'死傷車禍',
 q:'支道停車、幹道直衝，撞上就是側撞',how:'改成圓環：每輛車都要先減速、再轉彎進去',eff:'只有支道停車的路口改成圓環，死亡與受傷車禍少 82%；紅綠燈路口改圓環少 78%',
 tw:'農路路口、車不多又常出事的路口',see:'tc-longjing-farm',by:'美國聯邦公路總署 FHWA',src:'https://highways.dot.gov/safety/proven-safety-countermeasures/roundabouts',yt:'fiWnDSNQ8RA'},
{id:'fix-lpi',k:'walk',place:'行人先走 3–7 秒',cty:'美國',flag:'US',n:'−13%',nt:'人車相撞',
 q:'行人和轉彎車同時綠燈，搶同一個地方',how:'行人先綠燈 3–7 秒，走到路中間，駕駛看得到人',eff:'路口的行人與車輛相撞少 13%',
 tw:'長輩多、右轉車多的路口',see:'kh-zuoying-345',by:'美國聯邦公路總署 FHWA',src:'https://highways.dot.gov/safety/proven-safety-countermeasures/leading-pedestrian-interval',yt:''},
{id:'fix-2plus1',k:'rail',place:'中間加一道護欄',cty:'瑞典',flag:'SE',n:'−77%',nt:'死亡人數',
 q:'雙向道超車、跨過中線，正面對撞',how:'2＋1 車道：中間加鋼索護欄，兩邊輪流有超車道',eff:'改成 2＋1 車道的路段，死亡人數少 77%（2009 年評估）',
 tw:'車速快、沒有分隔的省道',see:'',by:'瑞典國家道路與運輸研究院 VTI',src:'https://bransch.trafikverket.se/contentassets/6af107d0cbe94281af73a57b9761c189/16_safety_benefits_vadeby.pdf',yt:''},
{id:'fix-zone30',k:'hump',place:'社區道路限 30＋減速設計',cty:'日本',flag:'JP',n:'−28.7%',nt:'死亡重傷車禍',
 q:'車子鑽小巷抄近路，學生走在路邊',how:'整區限速 30，再加減速丘、把路口縮窄',eff:'全國 4,410 處限速 30 區，設置後一年的死亡與重傷車禍少 28.7%（各區做法不同，含限速與路面設計）',
 tw:'學校旁、住宅區的小巷',see:'',by:'日本警察廳・國土交通省',src:'https://www.mlit.go.jp/road/road/traffic/sesaku/pdf/zone30_se2026_01.pdf',yt:''}
]};
