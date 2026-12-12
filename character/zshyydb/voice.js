import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
const 袖里乾坤 = {
    'zshy_AAZZsimazhaoLXXH:die': '锋芒毕露．野心昭彰，竟有此果……',
    'zshy_AAZZsimazhaoLXXH_shadow:die': '王权崩坏，此罪弥天……',

    zshy_xiezheng1: '臣请陛下亲讨乱贼，以昭帝威！',
    zshy_xiezheng2: '天子亲征，淮南之乱，不日可平！',
    zshy_xiezheng_zshy_AAZZsimazhaoLXXH_shadow1: '吾今大权独揽，何可再予他人？',
    zshy_xiezheng_zshy_AAZZsimazhaoLXXH_shadow2: '吾领三军于外，岂容陛下收政于京！',
    zshy_qiantun1: '天下未定，吾当辞邑修身，何敢冒僭？',
    zshy_qiantun2: '统摄朝野，威加海内，此皆陛下恩德！',
    zshy_qiantun3: '满朝尽忠天子，何有不臣之人？',
    zshy_qiantun4: '九辞封赐，足见臣一片忠心。',
    zshy_zhaoxiong1: '天下名为曹姓，实归吾司马一族！',
    zshy_zhaoxiong2: '陛下有罪，吾当治之以对天下！',
    zshy_weisi1: '众将平乱所获，皆为陛下所赐！',
    zshy_weisi2: '城破之日，定诛此逆贼三族！',
    zshy_weisi3: '平叛淮南，吾司马氏当再立不世之功！',
    zshy_dangyi1: '徒生逆心，未有其力，破之易如反掌！',
    zshy_dangyi2: '司马氏江山，自不容怀异之徒！',
};

const 龙血玄黄 = {
    'zshy_AAZZcaomaoLXXH:die': '纵不成身死，朕亦为太祖子孙，大魏君王……',
    'zshy_AAZZcaomaoLXXH_shadow:die': '纵不成身死，朕亦为太祖子孙，大魏君王……',
    'zshy_AAZZcaomaoLXXH_dead:die': '纵不成身死，朕亦为太祖子孙，大魏君王……',
    zshy_qianlong1: '朕为天子，岂忍威权日去！',
    zshy_qianlong2: '朕行之决矣，正使死又何惧！',
    zshy_qianlong3: '权臣震主，竟视天子于无物！',
    zshy_qianlong4: '假以时日，必讨司马一族！',
    zshy_qianlong5: '若安司马于外，或则皇权可收。',
    zshy_qianlong6: '暗恤忠君之士，以待破局之机。',
    zshy_weitong1: '手无实权难卫统，朦胧成睡，睡去还惊。',
    zshy_qingzheng1: '朕虽不德，昧于大道，思与宇内共臻兹路。',
    zshy_qingzheng2: '愿遵前人教诲，为一国明帝贤君。',
    zshy_jiushi_zshy_AAZZcaomaoLXXH1: '心忿无所表，下笔即成篇。',
    zshy_jiushi_zshy_AAZZcaomaoLXXH2: '气幽但求醉，醒后寻复来。',
    zshy_fangzhu_zshy_AAZZcaomaoLXXH1: '卿当竭命纳忠，何为此逾矩之举！',
    zshy_fangzhu_zshy_AAZZcaomaoLXXH2: '朕继文帝风流，亦当效其权略。',
    zshy_juejin1: '朕宁拼一死，逆贼安敢一战！',
    zshy_juejin2: '朕安可坐受废辱，今日当与卿自出讨之！',
};

let origintaici = {
    ...袖里乾坤, ...龙血玄黄,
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
