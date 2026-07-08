export interface TextMateGrammar {
    name: string;
    scopeName: string;
    fileTypes?: string[];
    patterns: unknown[];
    repository: Record<string, unknown>;
}

export const classtweaker: TextMateGrammar;
export const accesswidener: TextMateGrammar;

export default classtweaker;