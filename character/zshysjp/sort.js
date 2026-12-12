import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
import {
    始计篇仁, 始计篇智, 始计篇信, 始计篇勇, 始计篇严,
} from './character.js';

export const characterSort = {
    zshy_sjpr: Object.keys(始计篇仁),
    zshy_sjpz: Object.keys(始计篇智),
    zshy_sjpx: Object.keys(始计篇信),
    zshy_sjpy: Object.keys(始计篇勇),
    zshy_sjpa: Object.keys(始计篇严),
};

function style(str) {
    return `<span style='font-family:xinwei' data-nature='shenmm'><font color='#000000'>${str}</font></span>`
};
export const characterSortTranslate = {
    zshy_sjpr: style(`始计篇·仁`),
    zshy_sjpz: style(`始计篇·智`),
    zshy_sjpx: style(`始计篇·信`),
    zshy_sjpy: style(`始计篇·勇`),
    zshy_sjpa: style(`始计篇·严`),
};
export const characterSortInfo = {};