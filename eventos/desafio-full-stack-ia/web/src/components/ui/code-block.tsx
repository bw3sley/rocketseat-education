import { useEffect, useState, type ComponentProps } from "react";

import { codeToHtml } from "shiki";

import { twMerge } from "tailwind-merge";

interface CodeBlockProps extends ComponentProps<"div"> {
    code: string | null,
    language?: string,
}

export function CodeBlock({ className, code, language= "json", ...props }: CodeBlockProps) {
    const [parsedCode, setParsedCode] = useState("");

    useEffect(() => {
        if (code) {
            codeToHtml(code, { lang: language, theme: "vesper" }).then(setParsedCode);
        }
    }, [code, language]);

    return (
        <div className={twMerge("relative rounded border border-zinc-700 overflow-x-auto", className)} {...props}>
            <div className="[&_pre]:p-4 [&_pre]:text-sm [&_pre]:font-mono [&_pre]:leading-relaxed" dangerouslySetInnerHTML={{ __html: parsedCode }} />
        </div>
    )
}