import { lib, game, ui, _status } from '../../../../noname.js';
import { BGM_LIST, WALLPAPER_LIST } from '../files/media.js';
import { EXT_PATH, applyBackgroundStyle, exposeContext } from '../utils.js';
import { installSoulAvatarGuard } from './soulAvatar.js';

export function installBackgrounds() {
    // 卡面背景
    game.zshyApplyCardback = (item) => applyBackgroundStyle('zshyKPcss', '.card:empty,.card.infohidden', item, 'Cardback');
    game.zshyApplyCardback(lib.config.extension_诸神寰宇_KPBJ);
    window.kpimport = exposeContext;

    // 武将背景
    game.zshyApplyRoleback = (item) => applyBackgroundStyle('zshyWJcss', '#window .player', item, 'Roleback');
    game.zshyApplyRoleback(lib.config.extension_诸神寰宇_WJBJ);
    window.wjimport = exposeContext;

    // 魂的还魂武将图保护：本体把立绘重置回角色自身武将牌时（化身等 flashAvatar 结束）改回本局武将图
    lib.arenaReady.push(installSoulAvatarGuard);

    // 背景音乐：ended 监听器只挂一次，避免每次切换都叠加
    game.zshyHookBackgroundMusic = () => {
        if (ui.backgroundMusic.zshyEndedHooked) return;
        ui.backgroundMusic.addEventListener('ended', game.zshyplayBackgroundMusic);
        ui.backgroundMusic.zshyEndedHooked = true;
    };
    game.zshyplayBackgroundMusic = () => {
        let temp = lib.config.extension_诸神寰宇_BJYY;
        if (!temp || temp === '1') return; // 默认音乐交还本体循环
        if (temp === '0') temp = Object.keys(BGM_LIST).randomGet();
        ui.backgroundMusic.pause();
        const file = BGM_LIST[temp];
        if (file) ui.backgroundMusic.src = `${lib.assetURL}${EXT_PATH}Music/${file}`;
        else game.playBackgroundMusic();
    };
    if (lib.config.extension_诸神寰宇_BJYY && lib.config.extension_诸神寰宇_BJYY !== '1') {
        lib.arenaReady.push(() => {
            game.zshyHookBackgroundMusic();
            game.zshyplayBackgroundMusic();
        });
    }

    // 背景图片
    game.zshyplayBackgroundPicture = () => {
        if (_status.zshyplayBackgroundPicture_timeout) {
            clearTimeout(_status.zshyplayBackgroundPicture_timeout);
            delete _status.zshyplayBackgroundPicture_timeout;
        }
        let temp = lib.config.extension_诸神寰宇_BJTP;
        if (temp === '0') {
            const list = [...WALLPAPER_LIST];
            if (_status.zshyplayBackgroundPicture) list.remove(_status.zshyplayBackgroundPicture);
            temp = list.randomGet();
        }
        _status.zshyplayBackgroundPicture = temp;
        const url = temp !== '1'
            ? `${EXT_PATH}Picture/Wallpaper/${temp}.jpg`
            : `image/background/${lib.config.image_background}.jpg`;
        game.broadcastAll((imageUrl) => {
            ui.background.setBackgroundImage(imageUrl);
        }, url);
        if (lib.config.extension_诸神寰宇_BJTP === '0') {
            const autotime = Number.parseInt(lib.config.extension_诸神寰宇_QTSJ, 10);
            let timeout = Number.isFinite(autotime) ? autotime : 30000;
            if (!(timeout > 0)) timeout = 30000;
            _status.zshyplayBackgroundPicture_timeout = setTimeout(() => {
                game.zshyplayBackgroundPicture();
            }, timeout);
        }
    };
    if (lib.config.extension_诸神寰宇_BJTP && lib.config.extension_诸神寰宇_BJTP !== '1') {
        lib.arenaReady.push(() => {
            game.zshyplayBackgroundPicture();
        });
    }
}
