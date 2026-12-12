import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
const 蜀汉虎将 = {
    zshy_AAZZguanyuBZ: '汜水摧锋',
    zshy_AAZZzhangfeiBZ: '烈将咆疆',
    zshy_AAZZzhaoyunBZ: '勇战佑龙',
    zshy_AAZZmachaoBZ: '铁骑烈焰',
};
const 贤君明主 = {
    zshy_AAZZliubeiBZ: '双剑引龙',
    zshy_AAZZsunquanBZ: '松翠常青',
    zshy_AAZZcaocaoBZ: '魏武东临',
    zshy_AAZZyuanshuBZ: '机缘得玺',
};
const 勇冠三军 = {
    zshy_AAZZganningBZ: '虚拟天团',
    zshy_AAZZlvmengBZ: '天江锋刃',
    zshy_AAZZhuanggaiBZ: '破天焚舰',
    zshy_AAZZxiahoudunBZ: '开疆烈血',
    zshy_AAZZzhangliaoBZ: '奋勇破敌',
    zshy_AAZZxuzhuBZ: '雄毅勇力',
    zshy_AAZZlvbuBZ: '如火燎原',
    zshy_AAZZhuaxiongBZ: '威掠沙场',
};
const 帷幄千里 = {
    zshy_AAZZzhugeliangBZ: '慧心精刻',
    zshy_AAZZzhouyuBZ: '雄姿英发',
    zshy_AAZZluxunBZ: '淑人君子',
    zshy_AAZZhuatuoBZ: '鹿林圣手',
    zshy_AAZZsimayiBZ: '谋定天下',
    zshy_AAZZguojiaBZ: '谋定天下',
};
const 巾帼红颜 = {
    zshy_AAZZhuangyueyingBZ: '智心巧手',
    zshy_AAZZdaqiaoBZ: '衣垂绿川',
    zshy_AAZZzhenjiBZ: '牛年限定',
    zshy_AAZZdiaochanBZ: '舞惑群心',
    zshy_AAZZsunshangxiangBZ: '前后两难',
};
const SP系列 = {
    zshy_AAZZguanyuSP: '怒斩颜良',
    zshy_AAZZjiangweiSP: '护战天水',
    zshy_AAZZjiaxuSP: '冥夜引念',
    zshy_AAZZmachaoSP: '炽炎流焰',
    zshy_AAZZpangtongSP: '夜思故知',
    zshy_AAZZsunshangxiangSP: '好观武事',
    zshy_AAZZzhangheSP: '龙骧赫天',
    zshy_AAZZzhaoyunSP: '龙战于渊',
};
const 魔乱九州 = {
    zshy_AAZZlvbuMO: `荡宇捷拳`,
};

function setTitle(object) {
    if (object && typeof object === 'object') {
        const keys = Object.keys(object);
        for (let key of keys) {
            const string = object[key];
            if (string && typeof string === 'string') {
                object[key] = `<span style='font-family:xinwei' data-nature='shenmm'><font color='#000000'>${string}</font></span>`;
            }
        }
    }
    return object;
}
const characterTitle = {
    ...蜀汉虎将, ...贤君明主, ...勇冠三军, ...帷幄千里, ...巾帼红颜,
    ...SP系列,
    ...魔乱九州,
};
setTitle(characterTitle);
export default characterTitle;
