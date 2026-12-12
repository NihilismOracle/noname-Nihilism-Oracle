import { section } from './settings/layout.js';
import { tools } from './settings/tools.js';
import { characters } from './settings/characters.js';
import { play } from './settings/play.js';
import { appearance } from './settings/appearance.js';
import { media } from './settings/media.js';

// 分组只控制菜单显示，保留原配置键与已保存的值。
export const config = {
    ...section('toolsSection', '诸神工具', tools, true),
    ...section('AIconfig', '武将与选将', characters),
    ...section('Setconfig', '对局规则', play),
    ...section('appearanceSection', '界面与显示', appearance),
    ...section('mediaSection', '背景与音乐', media),
};
