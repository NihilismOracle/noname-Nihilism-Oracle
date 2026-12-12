import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
const 千里单骑 = {
    'zshy_AAZZdufurenJMGX:die': '相守白头者，非我有情人。',
    zshy_yise1: '女为悦己者容，着胭之颜唯钟知己之人。',
    zshy_yise2: '素花独绽于紫园，人不谓之佳而谓之异。',
    zshy_shunshi1: '浮生若抱薪渡江，身不由己而由江海之所往。',
    zshy_shunshi2: '乱世女子似雨中浮萍，命河可顺而不可逆之。',
};
const 逐鹿天下 = {
    'zshy_AAZZbeimihuJMGX:die': '你们的力量，我认可了。',
    zshy_zongkui1: '你是我的人吗？',
    zshy_zongkui2: '向你的女王低头。',
    zshy_guju1: '看到黄泉比良坂了吗？',
    zshy_guju2: '我可行走在生死两界。',
    zshy_baijia1: '请重新认识一下我吧。',
    zshy_baijia2: '这力量，正在汇聚。',
    zshy_BMHcanshi1: '求饶吧，看看我会不会同意。',
    zshy_BMHcanshi2: '你在颤抖，你害怕我吗？',
};
const 文和乱武 = {
    'zshy_AAZZlijueJMGX:die': `若有文和在侧，吾不止如此。`,
    zshy_langxi1: `狼顾鸱张，群散各奔。`,
    zshy_langxi2: `炎狼奔袭，围攻灭敌。`,
    zshy_yisuan1: `文和虽智，吾亦善算。`,
    zshy_yisuan2: `文和之言，略有可用之处。`,
};
const 黄巾之乱 = {
    'zshy_AAZZxushaoJMGX:die': '乱世评荐难再续，唯有荷香夜夜长。',
    zshy_pingjian1: '千帆过尽，评枭雄之谋，论天下分合！',
    zshy_pingjian2: '三尺毛峰，引九天之水，濯一世功名！',
};

let origintaici = {
    ...千里单骑, ...逐鹿天下, ...文和乱武, ...黄巾之乱,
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
