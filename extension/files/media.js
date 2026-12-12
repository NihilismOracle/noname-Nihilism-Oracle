import { EXT_PATH } from '../utils.js';

// 背景音乐：配置值 → 文件名
export const BGM_LIST = {
    2: '无感.mp3',
    3: '孙尚香-空气凝、洛天依、乐正绫.mp3',
    4: '忆红莲-洛天依.mp3',
    5: '白石溪-洛天依、乐正绫.mp3',
    6: '没有选择-封茗囧菌.mp3',
    7: '霜雪千年-洛天依、乐正绫.mp3',
    8: '操戈天下2.0-洛天依.mp3',
};

// 背景图片随机池
export const WALLPAPER_LIST = [
    '洛天依-海洋精灵',
    '乐正绫-惊鸿一舞',
    '鲍三娘-飒沓绯霜',
    '谋孙坚-横刀立马',
    '孙寒华-月照琉璃',
    '白龙-背',
    '白龙-侧',
    '黑龙',
    '苍澜',
    '罪恋',
    '娘化钟会',
    '娘化姜维',
    '娘化马超',
    '娘化文鸯',
    '洛天依',
];

/**
 * 卡背/立绘选择菜单的通用渲染。
 * @param {HTMLElement} node 菜单节点
 * @param {string} link 选项值（文件名）
 * @param {{ folder: string, heightRatio: number, className: string }} options
 */
export function renderBackgroundMenu(node, link, { folder, heightRatio, className }) {
    node.style.height = `${node.offsetWidth * heightRatio}px`;
    node.style.backgroundSize = '100% 100%';
    node.className = className;
    node.setBackgroundImage(`${EXT_PATH}Picture/${folder}/${link}.jpg`);
}
