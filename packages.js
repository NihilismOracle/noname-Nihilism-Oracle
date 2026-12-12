import { updateInfo } from './extension/updateInfo.js';
import { buildIntro } from './extension/help/intro.js';

const author = '云烫半月霞';

export const packages = {
    author: `<span class="zshy-author" style="font-family:xinwei" data-nature="shenmm"><font color="#000000">${author}</font></span>`,
    get intro() { return buildIntro(author); },
    diskURL: '',
    forumURL: '',
    version: updateInfo.version,
};
