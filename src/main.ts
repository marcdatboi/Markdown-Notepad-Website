



import { updateText } from "../src/ts/text-parser.ts";

async function main()
{
    const textArea = document.getElementById("user-text-area") as HTMLTextAreaElement;
    const textValue = document.getElementById("markdown-text-display");
    if (!textArea || !textValue) { return; }
    
    
    textArea.addEventListener("input", () => {
        
        updateText();
    });
}

main();