"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DNACodeLanguage = void 0;
class DNACodeLanguage {
    _charset = new Set(['A', 'C', 'G', 'T']);
    get charset() {
        return this._charset;
    }
    isCompatibleToCharset(message) {
        const messageArr = message.split('');
        const charsetArr = Array.from(this.charset.values());
        return messageArr.every(ch => charsetArr.includes(ch));
    }
}
exports.DNACodeLanguage = DNACodeLanguage;
//# sourceMappingURL=DNACodeLanguage.js.map