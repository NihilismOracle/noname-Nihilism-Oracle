import { captureProtectedSkills } from './rules/skillProtection.js';
/**
 * 各武将包的注册入口。
 * 注意顺序：后加载的包可能会复用前面已注册的武将/技能数据（例如 zshygxzd 会合并其他包的技能）。
 */
export async function precontent() {
    captureProtectedSkills((await import('../character/Nihilism/skill.js')).default);
    await import('../character/Nihilism/index.js');
    captureProtectedSkills((await import('../character/zshyjmgy/skill.js')).default);
    await import('../character/zshyjmgy/index.js');
    captureProtectedSkills((await import('../character/zshygxzd/skill.js')).default);
    await import('../character/zshygxzd/index.js');
    captureProtectedSkills((await import('../character/zshyshzl/skill.js')).default);
    await import('../character/zshyshzl/index.js');
    captureProtectedSkills((await import('../character/zshyyjcm/skill.js')).default);
    await import('../character/zshyyjcm/index.js');
    captureProtectedSkills((await import('../character/zshyccxh/skill.js')).default);
    await import('../character/zshyccxh/index.js');
    captureProtectedSkills((await import('../character/zshywdwb/skill.js')).default);
    await import('../character/zshywdwb/index.js');
    captureProtectedSkills((await import('../character/zshymfsz/skill.js')).default);
    await import('../character/zshymfsz/index.js');
    captureProtectedSkills((await import('../character/zshysbfm/skill.js')).default);
    await import('../character/zshysbfm/index.js');
    captureProtectedSkills((await import('../character/zshyxlzs/skill.js')).default);
    await import('../character/zshyxlzs/index.js');
    captureProtectedSkills((await import('../character/zshyqyhc/skill.js')).default);
    await import('../character/zshyqyhc/index.js');
    captureProtectedSkills((await import('../character/zshyxdzs/skill.js')).default);
    await import('../character/zshyxdzs/index.js');
    captureProtectedSkills((await import('../character/zshyydb/skill.js')).default);
    await import('../character/zshyydb/index.js');
    captureProtectedSkills((await import('../character/zshysjp/skill.js')).default);
    await import('../character/zshysjp/index.js');
    captureProtectedSkills((await import('../character/zshybsp/skill.js')).default);
    await import('../character/zshybsp/index.js');

    // 与「十周年UI」联动的前缀角标：改由 content 阶段的 ui/decadePrefix.js 统一登记
    // （window.decadeModule 在十周年UI 的 precontent 末尾才创建，precontent 阶段顺序不保证）。
}
