import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
const 蜀汉虎将 = {
    'zshy_AAZZguanyuBZ:die': '弟先往黄泉，望兄长保重。',
    zshy_wusheng1: '青龙略五关六将，赤兔驱万马千军。',
    zshy_wusheng2: '自古大能皆以文入圣，唯我以武超凡。',
    zshy_yijue1: '青灯观青史，倚青龙偃月、无愧青天。',
    zshy_yijue2: '赤面秉赤心，乘赤兔追风、无忘赤帝。',

    'zshy_AAZZzhangfeiBZ:die': '悔不停大哥之言！',
    zshy_paoxiao1: '黄口孺子，怎闻霹雳之声！',
    zshy_paoxiao2: '据桥一喝，闻者无不肝胆碎裂。',
    zshy_tishen1: '尔等愚夫，竟不识俺替身之计？',
    zshy_tishen2: '翼德虽粗，胸中亦有锦绣。',

    'zshy_AAZZzhaoyunBZ:die': '咳咳……这次……是我输了……',
    zshy_longdan1: '七进七出，如入无人之境。',
    zshy_longdan2: '攻必克，守必固。',
    zshy_yajiao1: '龙战八荒，豪气干云。',
    zshy_yajiao2: '天南海北，肝胆相照。',

    'zshy_AAZZmachaoBZ:die': '空有杀敌之心……',
    zshy_tieji1: '西凉儿郎们，随我上！',
    zshy_tieji2: '看到了吗，我西凉铁骑的雄风！',
};
const 贤君明主 = {
    'zshy_AAZZliubeiBZ:die': '二弟三弟，来世再聚桃园……',
    zshy_rende1: '兴复汉室的重担，望君切勿推辞。',
    zshy_rende2: '用这仁义之光，扫清乱世的雾霾。',
    zshy_renyi1: '兴复汉室的重担，望君切勿推辞。',
    zshy_renyi2: '用这仁义之光，扫清乱世的雾霾。',
    zshy_jijiang1: '还有谁？',
    zshy_jijiang2: '谁替朕捍卫这大汉江山！',

    'zshy_AAZZsunquanBZ:die': '天下如醇酒，一觞醉九州。',
    zshy_zhiheng1: '纵马观沧海，踏青观碧霄。',
    zshy_zhiheng2: '纸鸢借风力，一飞入青云。',
    zshy_jiuyuan1: '好风、好景，唯缺好酒一壶。',
    zshy_jiuyuan2: '天地无颜色，有幸得青一缕。',

    'zshy_AAZZcaocaoBZ:die': '心常叹怨，戚戚多悲……',
    zshy_jianxiong1: '日月之行，若出其中。',
    zshy_jianxiong2: '星汉灿烂，若出其里。',
    zshy_hujia1: '将才皆在，保我无忧。',
    zshy_hujia2: '我有嘉宾，鼓瑟吹笙。',

    'zshy_AAZZyuanshuBZ:die': '这天下，就没有忠厚人呐……',
    zshy_wangzun1: '代汉者当涂高，涂高者乃公路！',
    zshy_wangzun2: '登大宝，称仲帝，朕即天命！',
    zshy_tongji1: '尔等皆逆臣贼子，当死无赦！',
    zshy_tongji2: '欺君之罪，当诛九族！',

};
const 勇冠三军 = {
    'zshy_AAZZganningBZ:die': '不应如此！',
    zshy_qixi1: '敌军尚无备，宜奇袭制胜。',
    zshy_qixi2: '用兵以奇，遂袭敌寨。',
    zshy_fenwei1: '奋威齐进，呼声动天。',
    zshy_fenwei2: '驱兵奋勇，以威天下。',

    'zshy_AAZZlvmengBZ:die': '咳咳……本想攻其不备，谁知……',
    zshy_keji1: '隐忍克己，以待天时。',
    zshy_keji2: '一介武夫，终成一代儒将。',
    zshy_qinxue1: '勤学致远，以图天下。',
    zshy_qinxue2: '勤学不恨晚，报国必有时。',
    zshy_botu1: '博学宏才，才学弘德。',
    zshy_botu2: '强闻博识，涉猎良多。',
    zshy_gongxin1: '攻敌之心，乱敌之意。',
    zshy_gongxin2: '攻其心，异其意。',

    'zshy_AAZZhuanggaiBZ:die': '赤壁今已寒，犹忆当年火……',
    zshy_kurou1: '披甲转战南北。',
    zshy_kurou2: '攻城略地，尚不惧生死，又何惧鞭挞！',
    zshy_zhaxiang1: '诈降之术，因势利导！',
    zshy_zhaxiang2: '东风已起，点火，冲啊！',

    'zshy_AAZZxiahoudunBZ:die': '伤重难治，无力破敌。',
    zshy_ganglie1: '征战沙场，哪有不受伤的道理？',
    zshy_ganglie2: '敌破我身，我致敌损。',
    zshy_qingjian1: '清，乃为人之本。俭，乃做人之道。',
    zshy_qingjian2: '国家未定，岂可安于享受！',

    'zshy_AAZZzhangliaoBZ:die': '张辽，告退了……',
    zshy_tuxi1: '没有防备我吧。',
    zshy_tuxi2: '逍遥津下溃吴侯！',

    'zshy_AAZZxuzhuBZ:die': '墟许褚',
    zshy_luoyi1: '今日一战，不死不休！',
    zshy_luoyi2: '今天，我要大开杀戒！',

    'zshy_AAZZlvbuBZ:die': '若有来生日，当斩一切敌！',
    zshy_wushuang1: '汝等纵有万军，也难挡我吕布一人！',
    zshy_wushuang2: '吾手持画戟，脚踏赤兔，谁敢近我！',
    zshy_liqu1: '天予不取，反受其咎；时至不行，反受其殃！',
    zshy_liqu2: '吾自当为汝征战沙场！',

    'zshy_AAZZhuaxiongBZ:die': '此人，居然这么厉害……',
    zshy_yaowu1: '割鸡焉用牛刀，不劳温侯亲往。',
    zshy_yaowu2: '吾斩众诸侯首级，如探囊取物耳。',
    zshy_shizhan1: '来来来，且用汝之鲜血，濯我宝刀锋芒！',
    zshy_shizhan2: '吾观关东诸将，如鸡犬耳，何足道哉？',

};
const 帷幄千里 = {
    'zshy_AAZZzhugeliangBZ:die': '星光昏暗，吾命不久矣。',
    zshy_guanxing1: '五星聚舍，恐天下大变矣。',
    zshy_guanxing2: '虹光突显，异宝出世。',
    zshy_kongcheng1: '不可擅动，吾自有计。',
    zshy_kongcheng2: '虚而示虚，疑中生疑。',

    'zshy_AAZZzhouyuBZ:die': '吴国未兴，我怎能死。',
    zshy_yingzi1: '谈笑之间，胜负已了然于胸。',
    zshy_yingzi2: '天下两分，隔江而治。',
    zshy_fanjian1: '巧施间策，敌自乱矣。',
    zshy_fanjian2: '以真真假假之计，乱敌心智。',

    'zshy_AAZZluxunBZ:die': '我何以……至此？',
    zshy_qianxun1: '谦谦有礼，婉婉有仪。',
    zshy_qianxun2: '虚怀若谷，戒骄戒躁。',
    zshy_lianying1: '天下万物生于有，有生于无。',
    zshy_lianying2: '失之东隅，收之桑榆。',

    'zshy_AAZZhuatuoBZ:die': '可叹我毕生医术，无人可继。',
    zshy_jijiu1: '悬壶济世，妙手回春。',
    zshy_jijiu2: '鬼门关前能救死，奈何桥上可扶伤。',
    zshy_qingnang1: '医疑难之症，必以非常之法。',
    zshy_qingnang2: '待老夫抽丝剥茧，便可安然无恙。',

    'zshy_AAZZsimayiBZ:die': '天煞孤星，这都是命中注定的吧。',
    zshy_guicai1: '煞星聚顶，你死到临头了！',
    zshy_guicai2: '天狼星光大盛，天下易主可期。',
    zshy_fankui1: '天狼加身之人，从不会甘居人下！',
    zshy_fankui2: '贪狼有吞天之力，吞你，还不是易如反掌？',

    'zshy_AAZZguojiaBZ:die': '天煞孤星，这都是命中注定的吧。',
    zshy_tiandu1: '木秀于林，风必摧之。',
    zshy_tiandu2: '虽为神兽，亦须循天道而行。',
    zshy_yiji1: '大道至理，只可意会，不可言传。',
    zshy_yiji2: '我已，有所顿悟。',

};
const 巾帼红颜 = {
    'zshy_AAZZhuangyueyingBZ:die': '浮云蔽白日，轻纱遮白发。',
    zshy_jizhi1: '得此良智，解夫君烦扰。',
    zshy_jizhi2: '睿智深邃，远见卓越。',

    'zshy_AAZZdaqiaoBZ:die': '忆君如流水，日夜无歇时……',
    zshy_guose1: '溪边坐流水，与君共清欢。',
    zshy_guose2: '衣带逐水去，绿川盼君留。',
    zshy_liuli1: '此生逢伯符，足以慰平生。',
    zshy_liuli2: '所幸遇郎君，流离得良人。',

    'zshy_AAZZzhenjiBZ:die': '风袅袅兮目渺渺，余怅视兮莫言。',
    zshy_luoshen1: '水裔兮芳馨，似杜蘅兮芳缭。',
    zshy_luoshen2: '雨飞兮烟树，雪霏霏兮如霜。',
    zshy_qingguo1: '置樽兮骊殇，酹杜康兮璚浆。',
    zshy_qingguo2: '星辰见兮忽黯，何失色兮顾蒐。',

    'zshy_AAZZdiaochanBZ:die': '巍巍大汉，终非貂蝉可救……',
    zshy_lijian1: '呜呜，若非太师至此，妾已被吕布所侮。',
    zshy_lijian2: '将军！只恨貂蝉缘浅，愿一死以证清白。',
    zshy_biyue1: '丹唇带笑斟美酒，美目含情送秋波。',
    zshy_biyue2: '英雄轻抚素手，小女既怯且羞。',

    'zshy_AAZZsunshangxiangBZ:die': '哥哥，你怎可如此……',
    zshy_xiaoji1: '配干将莫邪之利器，擅龙泉秋水之嘉名。',
    zshy_xiaoji2: '本小姐有清歌妙舞，不妨与长铗一齐献上。',
    zshy_jieyin1: '愿做比翼鸟，与君相和鸣。',
    zshy_jieyin2: '欣之燕尔，白首永偕。',

};
const SP系列 = {
    'zshy_AAZZguanyuSP:die': '忠节一世，死战不降！',
    zshy_wusheng_zshy_AAZZguanyuSP1: '誓会兄长，不惧血战！',
    zshy_wusheng_zshy_AAZZguanyuSP2: '武定乱世，圣绝一心！',
    zshy_danji1: '桃园义犹在，千里又何妨？',
    zshy_danji2: '纵然单刀一骑，亦可破敌千里！',

    '#zshy_AAZZjiangweiSP:die': '蜀军大势已去，空留麒麟之殇。',
    zshy_kunfen1: '潜麟虽困，其志犹宏！',
    zshy_kunfen2: '困守非良策，奋战突险围！',
    zshy_fengliang1: '恩逢义师，得展宏图！',
    zshy_fengliang2: '皓月出山，引凤投灵！',
    zshy_tiaoxin_zshy_AAZZjiangweiSP1: '撤营百步，汝敢来追？',
    zshy_tiaoxin_zshy_AAZZjiangweiSP2: '藏头露尾，可是大丈夫所为？',

    'zshy_AAZZjiaxuSP:die': '唉，站错队伍，才是根本问题……',
    zshy_jianshu1: '我当静观其变，坐收渔翁之利。',
    zshy_jianshu2: '再好的关系，也能生出嫌隙。',
    zshy_yongdi1: '吾观君雄才伟略。乃真命之主。',
    zshy_yongdi2: `这世子之位，非你莫属。`,

    'zshy_AAZZmachaoSP:die': '血仇犹在，奈何青锋已残……',
    zshy_shichou1: '父仇在胸，国恨在目，西凉马超，誓杀曹贼！',
    zshy_shichou2: '不枭曹贼之首祀于父前，吾枉为人子。',

    'zshy_AAZZpangtongSP:die': '雏凤未飞已先陨……',
    zshy_guolun1: '表虽言过其实，实则引人向善。',
    zshy_guolun2: '吾与卿之才干，孰高孰低？',
    zshy_songsang1: '公瑾新丧，我当扶灵而还。',
    zshy_songsang2: '昔人乘鹤去，我执魂幡来。',
    zshy_zhanji1: '吾非百里才，必有千里之行。',
    zshy_zhanji2: '展吾骥足，施吾羽翅！',

    'zshy_AAZZsunshangxiangSP:die': '魂牵皇叔，梦断矣……',
    zshy_liangzhu1: '献绵薄之力，安夫君之心。',
    zshy_liangzhu2: '良君如有愿，助尔三军前！',
    zshy_fanxiang1: '提剑斩姻缘，今启赴归程。',
    zshy_fanxiang2: '本夫人回乡探母、有何不可？！',
    zshy_xiaoji_zshy_AAZZsunshangxiangSP1: '自幼习武，犹善弯弓弄弩！',
    zshy_xiaoji_zshy_AAZZsunshangxiangSP2: '裁胄为琴，弹剑为曲。',

    'zshy_AAZZzhangheSP:die': '主公自折庭柱，何异引火烧身？',
    zshy_zhouxuan1: '秉破军之利，怀扶危之义，柱千里之庭。',
    zshy_zhouxuan2: '怀怒于心，奋威于刃，斩吞天之蟒、据地之魍。',

    'zshy_AAZZzhaoyunSP:die': '这杳杳乱世，何处可寻得明主。',
    zshy_longdan_zshy_AAZZzhaoyunSP1: '忠肝义胆，辗转千里之境，坚贞不移。',
    zshy_longdan_zshy_AAZZzhaoyunSP2: '白马银枪，纵横万军之中，游刃有余。',
    zshy_chongzhen1: '策马冲阵，义贯金石之间。',
    zshy_chongzhen2: '一骑当先，气冲斗牛之宵。',

};
const 魔乱九州 = {
    'zshy_AAZZlvbuMO:die': `人间无敌，该去地狱挑战了。`,
    zshy_duoqi1: `你的胆气，一文不值！`,
    zshy_duoqi2: `你的脊梁，不堪一击！`,
    zshy_kuangmo1: `草芥，也配呼吸？`,
    zshy_kuangmo2: `哼，蝼蚁，杀了解闷。`,
    zshy_kuangmo3: `骄狂纵意，天地唯我！`,
    zshy_gangquan1: `罡风贯耳，为我战歌！`,
    zshy_gangquan2: `用这拳头，打破一切！`,

};

let origintaici = {
    ...蜀汉虎将, ...贤君明主, ...勇冠三军, ...帷幄千里, ...巾帼红颜,
    ...SP系列,
    ...魔乱九州,
};
function getVoice(obj) {
    let result = {};
    for (let key in obj) {
        const value = obj[key];
        let newkey = '';
        if (key.includes(':die')) {
            newkey = `#ext:诸神寰宇/audio/character/${key.replace('#', '')}`;
        } else {
            newkey = `#ext:诸神寰宇/audio/character/${key.replace('#', '')}`;
        }
        result[newkey] = value;
    }
    return result;
}
const voice = getVoice(origintaici);;
export default voice;
