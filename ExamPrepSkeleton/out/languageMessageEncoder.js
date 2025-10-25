"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LanguageMessageEncoder = void 0;
const partialMessageEncoder_1 = require("./contracts/implemented/partialMessageEncoder");
class LanguageMessageEncoder extends partialMessageEncoder_1.PartialMessageEncoder {
    // private language:TLang;
    // private cipher:TCipher;
    encodedSymbolsCount = 0;
    decodedSymbolsCount = 0;
    constructor(language, cipher) {
        super(language, cipher);
        // this.language = language;
        // this.cipher = cipher;
    }
    encodeMessage(secretMessage) {
        if (typeof secretMessage !== 'string' || secretMessage.length === 0) {
            return 'No message.';
        }
        let stripped = this.stripForbiddenSymbols(secretMessage);
        let messageCompatible = this.language.isCompatibleToCharset(stripped);
        if (!messageCompatible) {
            return "Message not compatible.";
        }
        let encodedMessage = this.cipher.encipher(stripped);
        this.encodedSymbolsCount += encodedMessage.length;
        return encodedMessage;
    }
    decodeMessage(secretMessage) {
        if (typeof secretMessage !== 'string' || secretMessage.length === 0) {
            return 'No message.';
        }
        let messageCompatible = this.language.isCompatibleToCharset(secretMessage);
        if (!messageCompatible) {
            return "Message not compatible.";
        }
        let decodedMessage = this.cipher.decipher(secretMessage);
        this.decodedSymbolsCount += decodedMessage.length;
        return decodedMessage;
    }
    totalProcessedCharacters(type) {
        if (type === 'Encoded') {
            return `Total processed characters count: ${this.encodedSymbolsCount}`;
        }
        else if (type === 'Decoded') {
            return `Total processed characters count: ${this.decodedSymbolsCount}`;
        }
        return `Total processed characters count: ${this.encodedSymbolsCount + this.decodedSymbolsCount}`;
    }
    stripForbiddenSymbols(message) {
        let forbiddenSymbols = partialMessageEncoder_1.PartialMessageEncoder.forbiddenSymbols;
        forbiddenSymbols.forEach(x => message = message.replaceAll(x, ''));
        return message;
    }
}
exports.LanguageMessageEncoder = LanguageMessageEncoder;
//# sourceMappingURL=languageMessageEncoder.js.map