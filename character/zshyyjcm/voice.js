import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
const 一将成名2011 = {
    'zshy_AAZZcaozhiYJCM:die': '昔年端阳多好友，今岁重五唯一人。',
    zshy_luoying1: '沐花芳，沁竹香，煎柏撷桃浴兰汤。',
    zshy_luoying2: '扎艾叶，悬菖蒲，蒲龙艾虎迎端午。',
    zshy_jiushi1: '酒醴号星辰，辞赋为君子，个中佳恶吾自得。',
    zshy_jiushi2: '雄黄冷酒清滋味，敬蛇虫沉醉，话鬼魅酩酊。',

    'zshy_AAZZgaoshunYJCM:die': '陷阵千回杀无数，黄泉我赴斩阎罗。',
    zshy_xianzhen1: '入此营者，禁饮酒，禁受馈，身为刃，死方休。',
    zshy_xianzhen2: '扬旌奋武，血刃群敌。',
    zshy_jinjiu1: '军威既盛，无需借酒壮势。',
    zshy_jinjiu2: '战前贪杯，莫若渴饮敌血。',

    'zshy_AAZZchengongYJCM:die': '逆贼曹操，何等明公！（蛐蛐声）',
    zshy_mingce1: '外牵其锋，内扼其喉，曹贼不战自走。',
    zshy_mingce2: '谁忍坐视桑梓之地，一朝化为虎狼之穴？',
    zshy_zhichi1: '我这蛐蛐尚且有义，那曹操何其无情。',
    zshy_zhichi2: '若从吾言，未必被擒也。',

    'zshy_AAZZlingtongYJCM:die': '公绩之犬子，就托于主公了。',
    zshy_xuanfeng1: '短兵相接，教尔等片甲不留。',
    zshy_xuanfeng2: '急军先行，斩将，夺城，再败军。',
    zshy_yongjin1: '虎贲奋勇，城虽坚亦可一鼓而下！',
    zshy_yongjin2: '一鼓奋勇，二鼓进击，三鼓破敌！',

    'zshy_AAZZxushengYJCM:die': '来世……愿再为我江东之臣！',
    zshy_pojun1: '战将临阵，斩关刈城！',
    zshy_pojun2: '区区数百魏军，看我一击灭之。',

    'zshy_AAZZyujinYJCM:die': '这漫天大雨，终究是忘不掉吗？',
    zshy_zhenjun1: '奉令无犯，当敌制决，靡有遗失！',
    zshy_zhenjun2: '军令在此，围而后降者皆不赦！',
    zshy_yizhong1: '在乱能整，讨暴克坚，此毅重也。',
    zshy_yizhong2: '质忠性一，守执节义，自当无坚不陷。',

    'zshy_AAZZzhangchunhuaYJCM:die': '霜封佳人面，雪覆好颜色。',
    zshy_jueqing1: '若无寒缨妆红袖，何来玉龙绕阑珊？',
    zshy_jueqing2: '赤澜兆丰年，今夕好风可借力，彩帛曳光转。',
    zshy_shangshi1: '歌一阙，酒一爵，与君同醉玉树梢。',
    zshy_shangshi2: '红玉帛，金剪蛟，此夜贺岁十二肖。',
    zshy_jianmie1: '春心绽繁花，驱尽数九寒，万千祥瑞映窗红。',
    zshy_jianmie2: '红袖泯去往日忧，青丝斩尽旧岁愁。',

};
const 一将成名2012 = {
    'zshy_AAZZxunyouYJCM:die': '十二奇策，未能与元常言完。',
    zshy_qice1: '奇招献策，愿助将军此仗得胜。',
    zshy_qice2: '计策出奇，此乃上法。',
    zshy_zhiyu1: '大智苦愚，修身明汙。',
    zshy_zhiyu2: '盛智若愚，谦如璞玉。',

    'zshy_AAZZbulianshiYJCM:die': '此生许君，愿生生亦如是。',
    zshy_anxu1: '妾不长文武，欲解君愁，唯献歌阙。',
    zshy_anxu2: '君远役劳苦，今借春风秋月以慰之。',
    zshy_zhuiyi1: '我本岸汀一浮萍，幸君采之、此生殊荣。',
    zshy_zhuiyi2: '此间草木多颜色，经年忆之、可解相思。',

    'zshy_AAZZzhonghuiYJCM:die': '千里之愿，竟止于半途……',
    'zshy_AAZZzhonghuiYJCM_shadow:die': '夺取天下之机，尔等竖子竟弃如敝履！啊！',
    zshy_quanji1: '莽行轻进，不如缓进徐图。',
    zshy_quanji2: '谋谟帷幄之间，定断未来之局。',
    zshy_quanji_zshy_AAZZzhonghuiYJCM_shadow1: '以吾与伯约之智，必可无虞。',
    zshy_quanji_zshy_AAZZzhonghuiYJCM_shadow2: '吾画无遗策，和须忧患小挫。',
    zshy_zili1: '哼，司马氏可为，吾如何不可为？',
    zshy_zili2: '这天下，未必不能姓钟！',
    zshy_paiyi1: '汝居功自傲，致有吾施谋之机。',
    zshy_paiyi2: '天下唾手可得，岂容宵小妄为？',

    'zshy_AAZZwangyiYJCM:die': '忠义立于身，丧子不足为重。',
    zshy_zhenlie1: '尔等刀虽利，却斩不断我的骨头！',
    zshy_zhenlie2: '凌强而不屈，巾帼之志不可夺。',
    zshy_miji1: '你我姐妹情深，必不以言相欺。',
    zshy_miji2: '昔管仲入齐，立九合之功，治乱在于得人！',

};
const 一将成名2013 = {
    'zshy_AAZZcaochongYJCM:die': '父亲，冲儿再不能承欢膝下了。',
    zshy_chengxiang1: '若以冲所言行事，则此象之重可称也。',
    zshy_chengxiang2: '以船载象，以石易象，称石则可得象斤重。',
    zshy_renxin1: '冲愿以此仁心消弭杀机，保将军周全。',
    zshy_renxin2: '阁下罪不至死，冲愿施以援手相救。',

    'zshy_AAZZguohuaiYJCM:die': '万策俱全，却没料到这步…….',
    zshy_jingce1: '北原乃敌我必争之地，宜先据之。',
    zshy_jingce2: '此乃明攻西围，暗袭阳燧之策也。',

    'zshy_AAZZliruYJCM:die': '不舍一女子，可舍天下乎？',
    zshy_mieji1: '百姓杀得，公卿杀得，这皇帝亦杀得！',
    zshy_mieji2: '听闻陛下有恙，某特进佳酿相慰。',
    zshy_fencheng1: '苍生为薪，洛城为炉，且烹天地为食！',
    zshy_fencheng2: '观焰为舞，长明暗夜，但博美人一笑尔。',
    zshy_juece1: '既敢徒手而战，想必也不辞黄泉之远。',
    zshy_juece2: '匹夫家徒四壁，徒留贱命待宰。',

};
const 一将成名2014 = {

    'zshy_AAZZchenqunYJCM:die': '终于可休息了。',
    zshy_pindi1: '诸英志录，自判品第。',
    zshy_pindi2: '品第族姓，皆得命议。',
    zshy_faen1: '宽宏大量，以存忠厚之意。',
    zshy_faen2: '法外之恩，网开一面。',

    'zshy_AAZZjushouYJCM:die': '志坚心定，岂可与汉贼同谋？',
    zshy_jianying1: '徐徐图之，曹军难挡。',
    zshy_jianying2: '缓进渐行，敌军定可不战而退。',
    zshy_shibei1: '北归无望，亦不会与那曹贼共图。',
    zshy_shibei2: '北渡难回，清云不降。',

    'zshy_AAZZcaifurenYJCM:die': '背后伤人刘玄德，言而无信曹孟德……',
    zshy_qieting1: '府中一切风吹草动，都休想瞒过我。',
    zshy_qieting2: '哼，竟敢在背后说我儿坏话。',
    zshy_xianzhou1: '若我母子得活，荆州给丞相便是。',
    zshy_xianzhou2: '识时务者为俊杰，吾等献州以迎曹公。',

};
const 一将成名2015 = {
};
const 原创之魂2016 = {
    'zshy_AAZZguohuanghouYJCM:die': '先帝所托，妾不敢负。',
    zshy_jiaozhao1: '凡有益我朝着，皆允！',
    zshy_jiaozhao2: '腐蚁生銮殿，哀家宁折一柱。',
    zshy_danxin1: '侫臣凶衅，社稷难复泰宁。',
    zshy_danxin2: '尔等谗佞之臣，莫非欲效莽卓故态？',

    'zshy_AAZZzhangrangYJCM:die': '尽失权柄，我等难容于天下！',
    zshy_taoluan1: '汉室动荡？莫来妖言惑众！',
    zshy_taoluan2: '自打洒家进宫以来，就独得皇上恩宠。',

};
const 原创之魂2017 = {
    'zshy_AAZZxushiYJCM:die': '唯恨不能雪耻。',
    zshy_wengua1: '卜筮者尚其占，言者尚其辞。',
    zshy_wengua2: '观变于阴阳而立卦。',
    zshy_fuzhu1: '大逆不道，罪当伏诛！',
    zshy_fuzhu2: '足消仇佞，以雪遗恨！',

    'zshy_AAZZqinmiYJCM:die': '当此乱世，文人无用啊。',
    zshy_jianzhen1: '冒死劝谏，杀身事小，国体事大。',
    zshy_jianzhen2: '还望陛下能收回成命，再做计议。',
    zshy_zhuandui1: '公，尚不如蜀地小儿乎？',
    zshy_zhuandui2: '无礼之徒，我亦无礼待之。',
    zshy_tianbian1: '此番之理，古往今来，亘古不变。',
    zshy_tianbian2: '万物有理，天数无常。',

};

let origintaici = {
    ...一将成名2011, ...一将成名2012, ...一将成名2013, ...一将成名2014, ...一将成名2015, ...原创之魂2016, ...原创之魂2017,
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
