import { globalCss } from ".";

export const globalStyles = globalCss({
    "*, *::before, *::after": {
        margin: 0,
        padding: 0,

        boxSizing: "border-box",

        "-webkit-font-smoothing": "antialiased",
        "-moz-osx-font-smoothing": "grayscale"
    },

    "html, body": {
        backgroundColor: "$gray900",
        color: "$gray100",
    },

    'body, input, textarea, button': {
        fontFamily: "Roboto",
        fontWeight: 400,
    }
})