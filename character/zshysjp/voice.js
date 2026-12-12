import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
const 始计篇智 = {
    'zshy_AAZZbianfurenSJP:die': `悼痛酷楚，情自不胜。`,
    zshy_wanwei1: '曹君吉凶未可知，诸君岂可还家。',
    zshy_wanwei2: '明日若再，何面目复相见也？',
    zshy_yuejian1: '居处当务节俭，不当望赏赐。',
    zshy_yuejian2: '取其上者为贪，取其下者为伪。',

    'zshy_AAZZduyuSJP:die': '吾勤加追琢，然终未有圭璋之期……',
    zshy_wuku1: '人非生而知之，但敏而求之也。',
    zshy_wuku2: '广习经籍，只为上能弼国，下可安民。',
    zshy_wuku_zshy_AAZZduyuSJP_shadow1: '千计万策，随江即来也。',
    zshy_wuku_zshy_AAZZduyuSJP_shadow2: '万结之绳，不过一剑即解。',
    zshy_DYsanchen1: '今便可荡平吴都，陛下何舍而不取？',
    zshy_DYsanchen2: '天下思定已久，陛下当成四海之愿。',
    zshy_miewu1: '驭虬吞江为平地，剑指东南定吴夷。',
    zshy_miewu2: '九州从来向一统，岂容伪朝至两分？',

    'zshy_AAZZluotongSJP:die': '至尊若纳统之言，统余愿足矣……',
    zshy_qinzheng1: '君恃民者有六，民赖君者惟宁。',
    zshy_qinzheng2: '衆非后无能胥以宁，后非衆无以辟四方。',

    'zshy_AAZZshenguojiaSJP:die': '未及引动天能，竟已要坠入轮回……',
    zshy_ghuishi1: '观滴水而知沧海，窥一举而察人心。',
    zshy_ghuishi2: '察才识贤，以翊公之事。',
    zshy_ghuishi_zshy_AAZZshenguojiaSJP_shadow1: '人心所向，未来之事皆一睹而尽知。',
    zshy_ghuishi_zshy_AAZZshenguojiaSJP_shadow2: '笑揽世间众生，坐观天行定数。',
    zshy_huishi1: '人亦如星，或居空而渺然，或为彗而明夜。',
    zshy_huishi2: '纵殒身祭命，亦要助明公大业。',
    zshy_huishi_zshy_AAZZshenguojiaSJP_shadow1: '寿数长短不足与明公大事相较。',
    zshy_huishi_zshy_AAZZshenguojiaSJP_shadow2: '目下万物皆为成吾等之愿。',
    zshy_SGJtianyi1: '明主既现，吾定极尽所能。',
    zshy_SGJtianyi2: '今九州纷乱，当祈天翊佑。',
    zshy_zuoxing1: '借天秘力，佐公之事，感有荣焉。',
    zshy_zuoxing2: '且为明公巧借天时。',

    'zshy_AAZZshenxunyuSJP:die': '曹公初心既忘，恕彧再难相随……',
    zshy_tianzuo1: '明公举义兵扶汉，此顺天之意也。',
    zshy_tianzuo2: '从民望而为顺，扶弘义以为德！',
    zshy_lingce1: '锻身成策，图布天下之局！',
    zshy_lingce2: '化敌计为吾用，则可出奇胜于未兆。',
    zshy_dinghan1: '伐贼众方止播越，奉天子始作建安。',
    zshy_dinghan2: '守尚书而秉节，持矜重以定汉！',

};
const 始计篇信 = {
    'zshy_AAZZzhouchuSJP:die': '只愿今日之行，可偿昔日之孽……',
    zshy_xianghai1: '今时和岁丰，何苦而不乐耶？',
    zshy_xianghai2: '始闻三害之名，不知此何谓也？',
    zshy_chuhai1: '尔等为祸乡里，当知有此一劫。',
    zshy_chuhai2: '既悔前事之祸，今唯律己改之。',
    zshy_chuhai_fail1: '额啊，蛟虎力猛，终非凡夫可敌。',
    zshy_zhangming1: '射虎搏蛟，可知我除害之勇。',
    zshy_zhangming2: '笃学克己，足证吾归正之坚。',

    'zshy_AAZZshensunceSJP:die': '尔等宵小！穷极龌龊之能事……',
    zshy_yingba1: '江东有吾足矣，余者俱听命称臣！',
    zshy_yingba2: '今不俯首系颈，明日便尸骨无存！',
    zshy_fuhai1: '吾掌中之物，尔等安敢染指！',
    zshy_fuhai2: '有违吾意者，此子便是下场！',
    zshy_pinghe1: '敌胆裂之不暇，吾岂可不攻而退！',
    zshy_pinghe2: '师出之日，有死而荣，无生而辱！',

    'zshy_AAZZshentaishiciSJP:die': `胜负兵家常事，何可自隳其志……`,
    zshy_powei1: `惑敌以散其阵，适时上马出击！`,
    zshy_powei2: `吾心所向，天亦难挡，更况尔等！`,
    zshy_powei3: `此番破围不成，实乃预之不周！`,
    zshy_dulie1: `水背源则川竭，人背信则名裂！`,
    zshy_dulie2: `善不由外来，名不可虚作！`,
    zshy_shenzhuo1: `弓矢既调，只待此夭！`,
    zshy_shenzhuo2: `拈弓搭箭，舍矢如破！`,


};
const 始计篇仁 = {

};
const 始计篇勇 = {
    'zshy_AAZZwenyangSJP:die': '洛阳宫前屈枉冢，乐嘉城上凄然风……',
    zshy_quedi1: '乐嘉风起残云散，万钧雷震万千军！',
    zshy_quedi2: '进袭如惊涛，破围如落潮！',
    zshy_zhuifeng1: '淮南讨逆之役，次骞愿为先锋！',
    zshy_zhuifeng2: '吾枪之利？汝一试便知！',
    zshy_chongjian1: '奋六钧之力，破九天重云！',
    zshy_chongjian2: '攻敌营垒，不留一隅之地！',
    zshy_choujue1: '国仇家怨，汝搓骨难偿！',
    zshy_choujue2: '彻天盈海之仇，纵身死亦不绝！',

};
const 始计篇严 = {

};

let origintaici = {
    ...始计篇智, ...始计篇信, ...始计篇仁, ...始计篇勇, ...始计篇严,
};
function getVoice(obj) {
    let result = {};
    for (let key in obj) {
        const value = obj[key];
        let newkey = `#ext:诸神寰宇/audio/character/${key.replace('#', '')}`;
        result[newkey] = value;
    }
    return result;
}
const voice = getVoice(origintaici);
export default voice;