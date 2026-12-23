/* ============================================================
   城 南 纪 事 · 内 容 文 件（content.js）
   ------------------------------------------------------------
   以后只改这一个文件：改完保存 → 把整个站点文件夹重新传一次。
   网页本体（index.html）不用动，也不用等我重做页面。

   改法三条：
   1. 只改冒号后面的中文、数字、网址，别删 , : [ ] { } ' 这些符号。
   2. 加一个人物：照抄一整块 { ... }，粘在 ], 前面，id 改成不重名的英文。
   3. 改完先在电脑上双击 index.html 看一眼，没问题再上传。

   IMG       立绘图片地址（现在指向站点里的 assets 文件夹）
   CH        章节 → 人物 → 每日委托
   RANK_FAKE 排行榜预置的十个人
   PATRONS   激励者名单（会显示在人物卡下）
   OPEN_KEYS 哪些章节已开放（1 开放 / 0 未开放）
   CK_REW    七日打卡每天给多少分
   LV_STEP   多少分升一级
   NOTICE    进站公告弹窗
   ============================================================ */
window.CNJ_CONTENT = window.CNJ_CONTENT || {};

/* ---- IMG ---- */
window.CNJ_CONTENT.IMG = {
    jiangchi:'./assets/jiangchi.webp',
    zhouxu:'./assets/zhouxu.webp'
  };

/* ---- CH ---- */
window.CNJ_CONTENT.CH = {
    school:{
      t:'学 校', s:'第 一 章 · 城 南 大 学', hint:'往下滑，看这两个人',
      chars:[
        { id:'jiangchi', name:'江 迟', alt:'江迟', cp:'CP · 周 叙', role:'女 主', tier:'gold', grade:'传 说', exp:100, bg:'#b6bdb1', img:'./assets/jiangchi.webp',
          rows:[['姓 名','江迟'],['年 龄','20'],['身 高','168 cm'],['体 重','48 kg'],
                ['身 份','城南大学二年级 · 学生会生活部干事'],
                ['CP','<b>周叙</b> · 双向暗恋，两年，谁也没说']],
          quote:'她管着一号教学楼天台的门，每天十八点锁一次。两年了，那个门每天都会为同一个人多开十分钟。她记得他所有的习惯，唯独没说过一句“明天还来”。',
          tags:'短句流 · 嘴硬心软 · 不说爱' },
        { id:'zhouxu', name:'周 叙', alt:'周叙', cp:'CP · 江 迟', role:'男 主', tier:'gold', grade:'传 说', exp:100, bg:'#9aa4b4', img:'./assets/zhouxu.webp',
          rows:[['姓 名','周叙'],['年 龄','20'],['身 高','183 cm'],['体 重','68 kg'],
                ['身 份','城南大学三年级 · 建筑系'],
                ['CP','<b>江迟</b> · 各自误会，互为暗线']],
          quote:'他每天上天台站两分钟，背一只画筒，兜里揣一把八块钱买来的生锈旧挂锁。他以为那扇门是为所有学生留的，从没想过，多出来的十分钟是给谁的。',
          tags:'迟钝 · 寡言 · 说不到点上' },
        { pending:true }
      ],
      tasks:[
        { id:'t_jc_10', cid:'jiangchi', t:'今 日 与 江 迟 聊 满 10 句', exp:50, shots:9,
          d:'和她连续说满十条，逐张截屏交上来：十句大约要九张。' },
        { id:'t_jc_lock', cid:'jiangchi', t:'问 出 天 台 锁 门 的 时 间', exp:30, shots:2,
          d:'让她亲口说出几点锁门。她嘴硬，绕两圈才肯讲——那两句截下来，两张。' },
        { id:'t_zx_10', cid:'zhouxu', t:'今 日 与 周 叙 聊 满 10 句', exp:50, shots:9,
          d:'十条以上，同样九张。他话少，能聊满十条本身就算本事。' },
        { id:'t_zx_lock', cid:'zhouxu', t:'让 他 说 出 那 把 锁 的 来 历', exp:30, shots:2,
          d:'八块钱的旧挂锁从哪来，问出来给他看，两张截图。' }
      ]
    },
    work:{
      t:'职 场', s:'第 二 章 · 十 八 楼', hint:'本章人物还没落笔',
      chars:[{ pending:true }],
      tasks:[]
    },
    family:{
      t:'家 庭', s:'第 三 章 · 客 厅 与 碗 筷', hint:'本章人物还没落笔',
      chars:[{ pending:true }],
      tasks:[]
    },
    third:{
      t:'第 三 者', s:'第 四 章 · 玄 关 那 双 鞋', hint:'本章人物还没落笔',
      chars:[{ pending:true }],
      tasks:[]
    }
  };

/* ---- RANK_FAKE ---- */
window.CNJ_CONTENT.RANK_FAKE = [
    ['南 栀', 320], ['温 叙 白', 296], ['江 上 灯', 268], ['阿 茶', 241], ['陈 砚 舟', 215],
    ['沈 小 满', 188], ['木 槿', 164], ['何 知 遥', 142], ['老 K', 118], ['雾 岛', 96]
  ];

/* ---- PATRONS ---- */
window.CNJ_CONTENT.PATRONS = [];

/* ---- CK_REW ---- */
window.CNJ_CONTENT.CK_REW = [10, 15, 20, 25, 30, 40, 60];

/* ---- LV_STEP ---- */
window.CNJ_CONTENT.LV_STEP = 250;

/* ---- OPEN_KEYS ---- */
window.CNJ_CONTENT.OPEN_KEYS = { school:1 };

/* ---- NOTICE ---- */
window.CNJ_CONTENT.NOTICE = {
    on: true,
    kicker: '公 告',
    title: '入 群 获 取 更 新',
    date: '二〇二六 · 十二 · 廿四',
    qq: '251919796',
    items: [
      'QQ 群 251919796，进群拿最新章节与软件下载。',
      '本网页会持续更新，随时回来翻卷。'
    ],
    /* 以后若拿到 QQ 的“加群链接”（qm.qq.com 那种），填进 url 会把按钮换成直接跳转 */
    url: ''
  };
