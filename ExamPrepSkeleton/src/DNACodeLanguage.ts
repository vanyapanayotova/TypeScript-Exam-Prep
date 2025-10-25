import { DnaCharSet } from "./contracts/implemented/types";
import { Language } from "./contracts/language";

export class DNACodeLanguage implements Language {
    private _charset: Set<DnaCharSet> = new Set(['A','C','G','T']);

      get charset() {
        return this._charset;
      }

    isCompatibleToCharset(message: string): boolean {
        const messageArr = message.split('');
        const charsetArr: string[] = Array.from(this.charset.values());

        return messageArr.every(ch => charsetArr.includes(ch));
    }
}