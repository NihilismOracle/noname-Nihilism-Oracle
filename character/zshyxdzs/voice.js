import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
const 百战虎贲 = {
    'zshy_AAZZwenyangJMGX:die': '百年一遇文次骞，千古艰难寿春城。',
    zshy_lvli1:  '以战养战，所向披靡！',
    zshy_lvli2:  '战不旋踵，横扫千军！',
    zshy_WYchoujue1:  '国仇未报，奋决死之意、执无生继前！',
    zshy_WYchoujue2:  '家恨当雪，提三尺之剑、斩宵小仇雠！',
    zshy_beishui1:  '背水立阵仿韩信，破釜沉舟学霸王！',
    zshy_beishui2:  '将抱必死之心，士无偷生之意！',
    zshy_qingjiao1:  '此战，不成功，便成仁！',
    zshy_qingjiao2:  '狭路相逢，勇进者胜，怯战者亡！',

};
const 奇人异士 = {
    'zshy_AAZZzhangyuJMGX:die': `不可争汉中，军必不利。`,
    zshy_xiangchen1: `将军目藏北斗，奈何，呵呵，潞涿无毛。`,
    zshy_xiangchen2: `品貌知命途，一语解百忧。`,
    zshy_mingding1: `举镜视面，自知刑死，唯叹造化弄人。`,
    zshy_mingding2: `阻门之芳兰，敬待潞涿君锄之。`,
};

const 武庙 = {
    'zshy_AAZZhuangfusongWMXL:die': `此心向汉，罪复何言。`,
    zshy_chaozhen1:  '青锋出鞘，唤起金乌啼，且以剑光洗长天。',
    zshy_chaozhen2:  '嵩有命，欲投之于渊，如石激水，惊赤螭于长眠。',
    zshy_lianjie1:  '千军犁庭，定一十五州、夷三十六方。',
    zshy_lianjie2:  '潜夜勒兵，鸡鸣驰阵，不破敌军，誓不回转！',
    zshy_jiangxian1:  '沙场百战，忆龙城飞将，万骑长驱玉门关。',
    zshy_jiangxian2:  `士有其心，饲鹿非射，当止天下倒悬。`,

    'zshy_AAZZluxunWMXL:die': '清翠白鹿隐，寻踪不知归。',
    zshy_xiongmu1:  '天下扰扰，英雄欲定乾坤，非一人之力可成。',
    zshy_xiongmu2:  '子衿乘风，欲访东翁，仿青梅煮酒，论天下英雄。',
    zshy_zhangcai1:  '何日试青锋？匣中长剑夜夜鸣。',
    zshy_zhangcai2:  '江东山河甫定，正乃用武之时。',
    zshy_ruxian1:  '辅君以礼，匡国以行，泽民以仁，此为大道。',
    zshy_ruxian2:  '万卷书，千里路，文如引帆之风，可至梦日之处。',

    'zshy_AAZZzhugeliangWMXL:die': '一别隆中三十载，归来犹唱梁甫吟。',
    zshy_jincui1:  '此身抱薪，可付丹鼎，五十四年春秋昭炎汉长明。',
    zshy_jincui2:  '南征北伐，誓还旧都，二十四代王业不偏安一隅。',
    zshy_qingshi1:  '平二川，定三足，恍惚草堂梦里，挥斥千古风流。',
    zshy_qingshi2:  '战群儒，守空城，今摆乱石八阵，笑谈将军死生。',
    zshy_zhizhe1:  '三顾之谊铭心，隆中之言在耳，请托臣讨贼兴复之效。',
    zshy_zhizhe2:  '著大义于四海，揽天下之弼士，诚如是，则汉室可兴。',

};

const 皇家贵胄 = {
    'zshy_AAZZcaofangJMGX:die': '恨无魏武之能，恨与献帝同伍。',
    zshy_zhimin1: '朕当筑万千广厦，为天下人遮风挡雨。',
    zshy_zhimin2: '朕乃天下之主，四海黎庶皆朕之子民。',
    zshy_CFjujian1: '狼在前，虎在后，徒玉玺在手，令止于方寸。',
    zshy_CFjujian2: '朕如牵丝之偶，行止由人，徒增天下之笑尔。',
};

const 锦瑟良缘 = {
    'zshy_AAZZcaojinyuJMGX:die': '余香空留此，玉指轻揉散。',
    'zshy_AAZZwenyuanJMGX:die': '秋风起，天意凉，独立黄昏愁满肠。',
    'zshy_AAZZsunyiJMGX:die': '吾竟死于此等小人之手，恨哉！恨哉！',
    zshy_yuqi1: '泪眼婆娑泣，伊人憔悴消。',
    zshy_yuqi2: '柔情愁肠断，寂寞梧桐落。',
    zshy_shanshen1: '天子之家，需守心静身。',
    zshy_shanshen2: '心清则明，积善则安。',
    zshy_xianjing1: '娴雅淑静，冰清玉洁。',
    zshy_xianjing2: '媖娴美好，典雅温蕴。',
    zshy_kengqiang1: '青鸟啼银杏，子规还巢，落叶沾满离人泪。',
    zshy_kengqiang2: '我夫战沙场，金柝未闻，北雁何时寄锦书？',
    zshy_kuichi1: '秋霜寒千山，虽此时胜火，转瞬则归于寂寥。',
    zshy_kuichi2: '叶落方寸地，挽指绕青丝，欲曳春风绿江南。',
    zshy_shangjue1: '秋叶别古木，无边潇潇，化作江河万古流。',
    zshy_shangjue2: '伊人赴戎机，关山难度，古卷青灯话别离。',
    zshy_kunli1: '落花无意随流水，莫道落花总无情。',
    zshy_kunli2: '秋叶落，冰封寒，待画卷徐展，必世间回暖。',
    zshy_jiqiao1: '大丈夫行事，理应如火如荼！',
    zshy_jiqiao2: '真男儿性情，当如烈火轰雷！',
    zshy_xiongyi1: '继吾遗志者，当报吾之血仇！',
    zshy_xiongyi2: '求田问舍非良策，功业何须与命偕？',
    zshy_hunzi_zshy_AAZZsunyiJMGX1: '江东虎子，怎会亡于小人之手！',
    zshy_hunzi_zshy_AAZZsunyiJMGX2: '危难之时，当效父兄，振奋而起！',
    zshy_yingzi_zshy_AAZZsunyiJMGX1: '勇壮豪烈，效先父长兄，驰骋江东，快意行事！',
    zshy_yinghun_zshy_AAZZsunyiJMGX1: '助我者待之如手足，阻我者攻之若仇雠！',
};


const 祈福 = {
    'zshy_AAZZxurongJMGX:die': '吾血战沙场，少有败绩，却落魄至此。',
    zshy_xionghuo1: '哈哈哈哈，尝尝如镬亨之刑的厉害吧！',
    zshy_xionghuo2: '这就是，你们要经历的镬汤地狱！',
    zshy_shajue1: '除根斩尽，以绝后顾。',
    zshy_shajue2: '此敌，断不可留一人。',
};

const 笔舌如椽 = {
    'zshy_AAZZzhongyuJMGX:die': `狝猴骑土牛，人生何迟也！`,
    zshy_zhidui1: '雷霆起于青萍之末，智者见于未萌之时。',
    zshy_zhidui2: '智生于急，言出于敏，君子不讷于大方。',
    zshy_jiesi1: '臣心如潭，报君以明月，潭愈深、月愈明。',
    zshy_jiesi2: '智者千虑而有一失，吾之失，焉知非福？',
};

const 神·武 = {
    'zshy_AAZZshendengaiJMGX:die': '巨灵不屑顾魍魉，奈何反被宵小伤。',
    'zshy_AAZZshenhuangzhongLMGX:die': '今日力尽于此，无愧于天地。',
    'zshy_AAZZshenjiangweiJMGX:die': '残阳晦月映秋霜，天命不再计成空。',
    'zshy_AAZZshenmachaoJMGX:die': '以战入圣，贪战而亡。',
    'zshy_AAZZshenpangtongJMGX:die': '孔明，好酒，好酒！',
    'zshy_AAZZshenxuzhuJMGX:die': '黄泉闻战心犹喜，再与阎罗斗万年。',
    'zshy_AAZZshenzhangfeiJMGX:die': '愿舍神冕入轮回，与吾兄再结金兰。',
    'zshy_AAZZshenzhangjiaoJMGX:die': '书中皆记王侯事，青史不载人间名。',
    'zshy_AAZZshenzhonghuiJMGX:die': '世之疫，我之欲也！',
    'zshy_AAZZshencaopiJMGX:die': `千秋霸业，尽归尘土。`,
    zshy_yinzhi1: '帝王寡，帝王孤，帝王一怒万鬼哭！',
    zshy_yinzhi2: '夜色无边，没尽喧哗，明日朝升，唯见新碑林立！',
    zshy_keming1: '凡尘死生，录吾彀中，一笔朱砂落，千载风流空。',
    zshy_keming2: '天授汝命，亲授汝身，师授汝志，君授汝名！',
    zshy_tuoyu1: '巨灵之力盈身，曳金牛于高阙，惊蛟蟒于狂澜。',
    zshy_tuoyu2: '效五丁开山之旧事，全六合一统于天阙。',
    zshy_xianjin1: '敌备险拒我，我行险擒敌，勇者胜也。',
    zshy_xianjin2: '鸥鹭擒蚌，必以利喙击其坚甲，而后得脍。',
    zshy_qijing1: '世人皆寻已有之平路，独吾愿为开路之先锋。',
    zshy_qijing2: '纵尔匿离天之穹、九幽之渊，吾亦擒汝首而还。',
    zshy_cuixin1: '缚枷于颈，镇岳于魂，教汝死灰不燃、万劫不复！',
    zshy_cuixin2: '上军争功，夺三家之士气，击天下之雄兵。',
    zshy_lieqiong1: '皓首曳白羽，寒光霜天下！',
    zshy_lieqiong2: '青冥断七杀，赤澜缚天狼！',
    zshy_SHZzhanjue1: '脚踏风雨，手握雷霆，曳断九天银河！',
    zshy_SHZzhanjue2: '身拄长刀，兀立斜阳，何妨以血补天。',
    zshy_jiufa1: '担北伐重托，当兴复汉室，还于旧都。',
    zshy_jiufa2: '任将军之职，应厉兵秣马，军出陇右。',
    zshy_tianren1: '残兵盘据雄关险，独梁力支大厦倾！',
    zshy_tianren2: '雄关高岭壮英姿，一腔热血谱汉风。',
    zshy_pingxiang1: '此身独继隆中志，功成再拜五丈原！',
    zshy_pingxiang2: '平北襄乱之心，纵身加斧钺亦不改半分！',
    zshy_shouli1: '饲骊胡肉，饮骥虏血，一骑可定万里江山！',
    zshy_shouli2: '折兵为弭，纫甲为服，此箭可狩在野之龙！',
    zshy_hengwu1: '此身独傲，天下无不可敌之人，无不可去之地！',
    zshy_hengwu2: '神威天降，世间无不可驭之雷，无不可降之马！',
    zshy_luansuo1: '红鸾锁瞳日，三千练实腾空起，此物最相思！',
    zshy_luansuo2: '玉壶妆梧桐，醴泉映东风，火凤归来耀长安！',
    zshy_fengliao1: '灯火映阑珊，谁家麒麟入梦，吹落繁星如雨？',
    zshy_fengliao2: '长空琼宇飞玉屑，千树黄金缕，万里起福灯。',
    zshy_kunyu1: '歌一曲，酒一觞，邀君醉琼浆，东风盈暖房。',
    zshy_kunyu2: '醒又醉，醉复眠，迟日江山如画，何人不流连？',
    zshy_zhengqing1: '北马弄尘硝烟起，长刀试刃夷雍凉。',
    zshy_zhengqing2: '碎神威于沙场，曳天将军于黄泉。',
    zshy_zhuangpo1: '怀熊罴之勇，奋龙虎之威，有战则必胜。',
    zshy_zhuangpo2: '饮大江流水，观长安落日，天下自当纵横。',
    zshy_shencai1: '汝罪之大，似彻天之山、盈渊之海！',
    zshy_shencai2: '生犯贪嗔痴戾疑，死受鞭笞斧灼烹！',
    zshy_xunshi1: '此间不明我明之，此事不平我平之！',
    zshy_xunshi2: '长车琳、铁甲铮，桓侯既至百冤明！',
    zshy_yizhao1: '苍天离析，汉祚倾颓，逢甲子之岁可问道太平。',
    zshy_yizhao2: '紫微离北，七杀掠日，此天地欲复以吾为刍狗。',
    zshy_sanshou1: '贫道所求之道，匪富贵，匪长生，唯愿天下太平。',
    zshy_sanshou2: '诸君刀利，可斩百头、万头，然可绝太平于人间否？',
    zshy_sijun1: '苍天已被吾泪没，且看黄天昭太平！',
    zshy_sijun2: '黄巾覆首，联方数万，此击可撼百年之炎汉。',
    zshy_tianjie1: '雷池铸剑，今霜刃即成，当振天下于大白。',
    zshy_tianjie2: '汝辈食民脂、靡民膏，当受天劫而死！',
    zshy_linjie1: '地觞载魂浆，醉眠烛龙之目，敢教天下无火！',
    zshy_linjie2: '眸锋所指，江河凝滞，此界当立谁为王！',
    zshy_duzhang1: '扶摇而上九万里，吾视上士为鸠、匹夫为蜩。',
    zshy_duzhang2: '无法无天，无穷无尽，无友，无敌！',
    zshy_jianghuo1: '八骏失驰，冰棱裂地，多少年功业，怎肯付西风！',
    zshy_jianghuo2: '天地不仁，神祇不恤，众生不余！',
    zshy_lishi1: '天地无主，吾既至，九万里江山当跪迎！',
    zshy_lishi2: '天命命天，我于三十三重天上，如何命我？',
};

let origintaici = {
    ...百战虎贲, ...奇人异士, ...武庙, ...皇家贵胄, ...锦瑟良缘, ...祈福, ...笔舌如椽, ...神·武,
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
