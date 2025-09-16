import * as codemirror from "codemirror"
import { HighlightStyle, tags as t } from "@codemirror/highlight";
import dracula from "./theme/dracula.json"
import githubLight from "./theme/github-light.json"


export const theme = {
     "dracula": dracula,
     "github-light": githubLight
}

export type ThemeFields = keyof typeof theme


export function getTheme(themeKey: ThemeFields) {
     const choosenTheme = theme[themeKey]
     return {
          config: choosenTheme,
          theme: codemirror.EditorView.theme(
               {
                    "&": {
                         color: choosenTheme.foreground,
                         backgroundColor: choosenTheme.background,
                    },

                    ".cm-content": {
                         caretColor: choosenTheme.cursor,
                    },

                    "&.cm-focused .cm-cursor": {
                         borderLeftColor: choosenTheme.cursor,
                    },

                    "&.cm-focused .cm-selectionBackground, ::selection": {
                         backgroundColor: choosenTheme.selection,
                    },
                    ".cm-gutters": {
                         backgroundColor: choosenTheme.background,
                         color: choosenTheme.comment,
                         border: "none",
                    },
                    ".cm-matchingBracket": {
                         color: choosenTheme.bracket
                    },
                    ".cm-cursor": {
                         // borderLeft: "none !important"
                    },
                    ".cm-activeLine": {
                         backgroundColor: "transparent"
                    },
                    ".ͼe": {
                         color: choosenTheme.string
                    },
                    ".ͼi": {
                         color: choosenTheme.tag
                    },
                    ".ͼd": {
                         color: choosenTheme.number
                    },
                    ".ͼb": {
                         color: choosenTheme.cb
                    },
                    ".ͼc, .ͼg": {
                         color: choosenTheme.ͼc
                    }
               },
               { dark: true }
          ),
          highlightTheme: HighlightStyle.define([
               { tag: t.keyword, color: choosenTheme.keyword },
               { tag: [t.name, t.deleted, t.character, t.macroName], color: choosenTheme.variableName },
               { tag: [t.propertyName], color: choosenTheme.property },
               { tag: [t.function(t.variableName), t.labelName], color: choosenTheme.function },
               { tag: [t.color, t.constant(t.name), t.standard(t.name)], color: choosenTheme.number },
               { tag: [t.string, t.special(t.string)], color: choosenTheme.string },
               { tag: t.number, color: choosenTheme.number },
               { tag: t.comment, color: choosenTheme.comment, fontStyle: "italic" },
               { tag: t.operator, color: choosenTheme.operator },
          ])
     }
}
