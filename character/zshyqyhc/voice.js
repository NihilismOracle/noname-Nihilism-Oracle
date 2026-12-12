import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
const 绕庭之鸦 = {
    'zshy_AAZZsunchenJMGX:die': '臣为大吴立过功，臣为陛下流过血！',
    zshy_zigu1: '既得一世之富贵，管甚国家洪水滔天？',
    zshy_zigu2: '江东六十四郡，我欲取之，谁不予之？',
    zshy_zuowei1: '君上吾之小辈也，尔等见我当如见天子。',
    zshy_zuowei2: '吾威如斯，戏天子如操傀偶，杀将相如屠豕犬。',
};
const 芝兰玉树 = {
    'zshy_AAZZlvlingqiJMGX:die': '雪漫黄金甲，温侯继无人。',
    zshy_guowu1: '青丝白雪红缨枪，万里江山待清扬。',
    zshy_guowu2: '凿冰作镜照玉容，爵中清酒冷如霜。',
    zshy_zhuangrong1: '寒山归鸿，撷沧澜之雪衣覆万里江山。',
    zshy_zhuangrong2: '暮雪千山，此处良辰可妆千秋之佳色。',
    zshy_LLQshenwei1: '数九之风，汇铸雪缨，可寒天下之冬。',
    zshy_LLQshenwei2: '霜天神女降九州，瑞雪晶莹透钰秀！',
    zshy_LLQwushuang1: '白霜拂面冷坚铠，红袖执戟傲寒风。',
    zshy_LLQwushuang2: '宇内寒气惊金柝，白雪释冷千丈冰。',
};

let origintaici = {
    ...绕庭之鸦, ...芝兰玉树,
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
