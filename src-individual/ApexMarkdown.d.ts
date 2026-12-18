/**
 * Parse Markdown to HTML using [Apex](https://apexmarkdown.org).
 *
 * @example
 * 
 * ```javascript
 * let inputString = "# Header\n\nMy **markdown** text";
 * let md = new ApexMarkdown();
 * 
 * let outputString = md.render(inputString);
 * ```
 */
declare class ApexMarkdown {
    /**
     * Takes Markdown string passed and processes it with Apex Markdown parser based on the property selections on the object.
     * @category Rendering
     */
    render(markdownStr: string): string

    /**
     * Takes Markdown string passed and processes it with Apex Markdown parser based on the property selections on the object, outputting a Rich-Text Format (RTF) string, suitable for writing to a `.rtf` file.
     * @category Rendering
     */
    renderToRTF(markdownStr: string): string
    
    /**
     * Provide pretty-printing HTML output.
     * @category Options
     */
    pretty: boolean
    /**
     * Generate complete HTML5 document
     * @category Options
     */
    standalone: boolean
    /**
     * Treat newlines as hard breaks
     * @category Options
     */
    hardBreaks: boolean
    /**
     * Generate IDs for headers
     * @category Options
     */
    generateHeaderIDs: boolean
    /**
     * Allow raw HTML in output
     * @category Options
     */
    unsafe: boolean
    /**
     * Generate anchor tags instead of header IDs
     * @category Options
     */
    headerAnchors: boolean
    /**
     * Obfuscate email links using HTML entities
     * @category Options
     */
    obfuscateEmails: boolean
    /**
     * Embed local images as base64 data URLs
     * @category Options
     */
    embedImages: boolean
    /**
     * Autolink bare URLs and emails.
     * @category Options
     */
    enableAutolink: boolean

    /**
     * create a new object.
     */
    static create(): ApexMarkdown

    /**
     * Create new instance.
     */
    constructor()

}
