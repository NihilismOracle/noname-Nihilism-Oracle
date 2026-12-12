import { lib } from '../../../../noname.js';

/**
 * 「魂」的还魂武将图保护。
 *
 * 还魂开局把「魂」（zshy_AAYBhun）的立绘换成所选武将图（character/zshyjmgy/skill.js 的 initHuanhun）。
 * 本体化身类技能展示新化身后会走 flashAvatar → setAvatarQueue，在 1 秒后执行
 * setAvatar(player.name, player.name)，把立绘设回角色自己的武将牌；对「魂」来说这一步会把
 * 武将图换回魂的默认图。这里拦住「把立绘设回自己的武将牌」这一种调用，改设为本局武将图。
 *
 * 只对「魂」且还魂存储已初始化时生效；开局设图、换魂闪现、其他角色与副将槽都原样透传。
 */
const HUN_ID = 'zshy_AAYBhun';
const STORAGE_KEY = 'zshy_Hhuanhun';

export function installSoulAvatarGuard() {
    const backupKey = 'zshySoulAvatarSetAvatar';
    if (!lib[backupKey]) {
        if (typeof lib.element.player.setAvatar !== 'function') return;
        lib[backupKey] = lib.element.player.setAvatar;
    }
    lib.element.player.setAvatar = new Proxy(lib[backupKey], {
        apply(target, thisArg, args) {
            if (args[0] === HUN_ID && args[1] === HUN_ID) {
                const storage = thisArg?.storage?.[STORAGE_KEY];
                if (storage?.initialized && storage.avatar) args[1] = storage.avatar;
            }
            return Reflect.apply(target, thisArg, args);
        },
    });
}
