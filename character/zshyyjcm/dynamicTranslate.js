import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
const dynamicTranslate = {
    zshy_jiaozhao(player) {
        const stage = player.storage.zshy_jiaozhao_mod;
        if (stage >= 2) return '出牌阶段，你可视为使用一张基本牌或普通锦囊牌，若非本回合首次使用，则你摸一张牌，然后你弃置两张牌或令〖矫诏〗失效至本回合结束。';
        if (stage == 1) return '出牌阶段，你可将一张牌当任意基本牌或普通锦囊牌使用。';
        return '出牌阶段，你可将一张牌当本轮未有角色使用过的基本牌或普通锦囊牌使用。';
    },
};
export default dynamicTranslate;
