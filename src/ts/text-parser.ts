



import { marked } from "marked";

export async function updateText(): Promise<void>
{
    const typingWindowTextArea = document.getElementById("user-text-area") as HTMLTextAreaElement;
    const markdownTextDisplay = document.getElementById("markdown-text-display");
    
    if (!markdownTextDisplay || !typingWindowTextArea) {
        console.error("updateText() >> Markdown Window or Typing Window is undefined");
        return;
    }

    console.log("updateText() >> Attempting to update text with new markdown syntax");
    const markdownText = await marked.parse(typingWindowTextArea?.value ?? "");
    markdownTextDisplay.innerHTML = markdownText;
}