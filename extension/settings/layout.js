import { lib, game } from '../../../../noname.js';
import { menuStyles } from './styles.js';

const preference = 'extension_诸神寰宇_menuSections';

function expanded(key, fallback = key === 'updates') {
    return lib.config[preference]?.[key] ?? fallback;
}

function remember(key, open, fallback) {
    if (expanded(key, fallback) === open) return;
    game.saveConfig(preference, { ...lib.config[preference], [key]: open });
}

// 本体从字符串生成信息栏。原生 toggle 不冒泡，捕获时只处理本扩展的详情。
export function installMenuLayout() {
    if (typeof document === 'undefined' || document.getElementById('zshy-menu-style')) return;
    const style = document.createElement('style');
    style.id = 'zshy-menu-style';
    style.textContent = menuStyles;
    document.head.append(style);
    document.addEventListener('toggle', event => {
        const details = event.target;
        if (details.matches?.('.zshy-info details[data-zshy-info]')) {
            remember(details.dataset.zshyInfo, details.open);
        }
    }, true);
}

export function disclosure(key, title, body) {
    const open = expanded(key) ? ' open' : '';
    return `<details data-zshy-info="${key}"${open}><summary>${title}</summary><section>${body}</section></details>`;
}

// 本体按顺序创建扁平配置行。显式标记成员，不依赖标题文字、行号或相邻菜单项。
export function section(key, title, items, initiallyOpen = false) {
    const isOpen = () => expanded(key, initiallyOpen);
    const result = {
        [key]: {
            clear: true,
            get name() {
                return `<span class="zshy-section" aria-expanded="${isOpen()}"><span>${title}</span></span>`;
            },
            onclick() {
                const header = this.querySelector('.zshy-section');
                const open = header.getAttribute('aria-expanded') !== 'true';
                remember(key, open, initiallyOpen);
                header.setAttribute('aria-expanded', String(open));
                for (const label of this.parentElement.querySelectorAll(`[data-zshy-section="${key}"]`)) {
                    label.hidden = !open;
                }
                return false;
            },
        },
    };
    for (const [id, item] of Object.entries(items)) {
        const { name, kind = '', ...option } = item;
        result[id] = {
            ...option,
            get name() {
                const hidden = isOpen() ? '' : ' hidden';
                return `<span data-zshy-section="${key}" data-zshy-id="${id}" class="zshy-label ${typeof kind === 'function' ? kind() : kind}"${hidden}>${name}</span>`;
            },
        };
    }
    return result;
}
