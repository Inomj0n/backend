"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.locales = void 0;
exports.getLocale = getLocale;
exports.locales = ['ru', 'en', 'uz'];
function getLocale(value) {
    if (value === 'en' || value === 'uz') {
        return value;
    }
    return 'ru';
}
//# sourceMappingURL=locale.js.map