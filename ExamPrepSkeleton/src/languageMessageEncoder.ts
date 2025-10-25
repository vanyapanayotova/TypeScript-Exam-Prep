import { Cipher } from "./contracts/cipher";
import { PartialMessageEncoder } from "./contracts/implemented/partialMessageEncoder";
import { processType } from "./contracts/implemented/types";
import { Language } from "./contracts/language";
import { MessageEncoder } from "./contracts/messageEncoder";

export class LanguageMessageEncoder<TLang extends Language, TCipher extends Cipher<TLang>> extends PartialMessageEncoder implements MessageEncoder {

    // private language:TLang;
    // private cipher:TCipher;
    private encodedSymbolsCount: number = 0;
    private decodedSymbolsCount: number = 0;

    constructor(language: TLang, cipher: TCipher) {
        super(language, cipher);
        // this.language = language;
        // this.cipher = cipher;
    }

    public encodeMessage(secretMessage: unknown): string {
        if (typeof secretMessage !== 'string' || secretMessage.length === 0) {
            return 'No message.';
        }

        let stripped = this.stripForbiddenSymbols(secretMessage);
        let messageCompatible: boolean = this.language.isCompatibleToCharset(stripped);

        if (!messageCompatible) {
            return "Message not compatible.";
        }

        let encodedMessage = this.cipher.encipher(stripped);
        this.encodedSymbolsCount += encodedMessage.length;
        return encodedMessage;
    }

    public decodeMessage(secretMessage: unknown): string {
        if (typeof secretMessage !== 'string' || secretMessage.length === 0) {
            return 'No message.';
        }
        let messageCompatible: boolean = this.language.isCompatibleToCharset(secretMessage);

        if (!messageCompatible) {
            return "Message not compatible.";
        }
        let decodedMessage = this.cipher.decipher(secretMessage);
        this.decodedSymbolsCount += decodedMessage.length;
        return decodedMessage;
    }

    public totalProcessedCharacters(type: processType): string {
        if (type === 'Encoded') {
            return `Total processed characters count: ${this.encodedSymbolsCount}`;
        } else if (type === 'Decoded') {
            return `Total processed characters count: ${this.decodedSymbolsCount}`;
        }
        
        return `Total processed characters count: ${this.encodedSymbolsCount + this.decodedSymbolsCount}`;
    }

    protected stripForbiddenSymbols(message: string) {
        let forbiddenSymbols = PartialMessageEncoder.forbiddenSymbols;
        forbiddenSymbols.forEach(x => message = message.replaceAll(x, ''));
        return message;
    }
}
