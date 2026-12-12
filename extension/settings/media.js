import { lib, game } from '../../../../noname.js';
import { BGM_LIST, WALLPAPER_LIST, renderBackgroundMenu } from '../files/media.js';

export const media = {
    BJTP: {
        name: '背景图片',
        intro: '搬运魔改自《时空枢纽》，特此致谢！<br>选择后，立即更换游戏背景图片。',
        init: lib.config.extension_诸神寰宇_BJTP === undefined ? '1' : lib.config.extension_诸神寰宇_BJTP,
        item: {
            '0': '随机',
            '1': '默认',
            ...Object.fromEntries(WALLPAPER_LIST.map(name => [name, name])),
        },
        onclick(item) {
            game.saveConfig('extension_诸神寰宇_BJTP', item);
            const interval = this.parentElement?.querySelector('[data-zshy-id="QTSJ"]');
            if (interval) interval.classList.toggle('unavailable', item !== '0');
            game.zshyplayBackgroundPicture();
        },
        visualMenu(node, link) {
            renderBackgroundMenu(node, link, { folder: 'Wallpaper', heightRatio: 0.67, className: 'button character zshyBackgroundname' });
        },
    },
    QTSJ: {
        name: '随机背景切换间隔',
        kind: () => lib.config.extension_诸神寰宇_BJTP === '0' ? '' : 'unavailable',
        intro: '当“背景图片”选择“随机”时，每隔多久自动切换一次。',
        init: '30000',
        item: {
            '15000': '15秒',
            '30000': '30秒',
            '60000': '1分钟',
            '120000': '2分钟',
        },
    },
    BJYY: {
        name: '背景音乐',
        intro: '搬运魔改自《倾国倾城》，特此致谢！<br>选择后，立即更换游戏背景音乐。',
        init: lib.config.extension_诸神寰宇_BJYY === undefined ? '1' : lib.config.extension_诸神寰宇_BJYY,
        item: {
            '0': '随机',
            '1': '默认',
            ...BGM_LIST,
        },
        onclick(item) {
            game.saveConfig('extension_诸神寰宇_BJYY', item);
            if (item === '1') game.playBackgroundMusic(); // 切回本体音乐
            else {
                game.zshyHookBackgroundMusic(); // ended 监听器只挂一次
                game.zshyplayBackgroundMusic();
            }
        },
    },
};
