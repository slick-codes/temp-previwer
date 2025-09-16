import handlebars from "handlebars"
import * as codemirror from "codemirror"
import { json } from "@codemirror/lang-json"
import { html } from "@codemirror/lang-html"
import { Compartment } from "@codemirror/state"
import { editorTemplate, jsonTemplate } from "./default";
import { getTheme, theme, type ThemeFields } from "./theme";


const preview = document.querySelector(".preview") as HTMLElement
const editor = document.querySelector(".editor div") as HTMLElement
const jsonEditor = document.querySelector("div.json-editor") as HTMLElement
const reloadBtn = document.querySelector("button.reload-btn") as HTMLElement
const autoRunBtn = document.querySelector(".autorun-btn") as HTMLElement
const select = document.querySelector("select[id=theme]") as HTMLInputElement

interface Init {
     colorscheme: keyof typeof theme,
     autorun: boolean,
     window?: {
          editorY: number,
          editorX: number
     }
}


function cleanup(elemParent: string) {
     const elem = (document.querySelector(`${elemParent} > *`) as HTMLElement)
     if (elem) elem.remove()
}

function updateUiTheme(colorscheme: ThemeFields) {
     const { config } = getTheme(colorscheme)
     jsonEditor.style.backgroundColor = config.background;
     // nav.style.backgroundColor = config.background;
     (document.querySelector(".editor") as HTMLElement).style.backgroundColor = config.background
}


export function init(initData: Init) {

     // perform dom cleanup
     cleanup(".editor > .code-content")
     cleanup(".json-editor")

     // set color scheme select
     select.value = initData.colorscheme
     reloadBtn.onclick = updatePreview;
     const { theme } = getTheme(initData.colorscheme)
     updateUiTheme(initData.colorscheme)

     if (initData.window && initData.window.editorY) {
          (document.querySelector(".editor") as HTMLElement).style.height = `${initData.window.editorY}%`;
          (document.querySelector(".json-editor") as HTMLElement).style.height = `${100 - initData.window.editorY}%`
     }

     if (initData && initData.window?.editorX) {
          (document.querySelector(".editor-container") as HTMLElement).style.width = `${initData.window.editorX}%`;
          (document.querySelector(".preview") as HTMLElement).style.width = `${100 - initData.window.editorX}%`
     }

     const themeCompartment = new Compartment()

     const jsonData = new codemirror.EditorView({
          parent: jsonEditor,
          doc: jsonTemplate,
          extensions: [
               codemirror.basicSetup,
               json(),
               // [theme],
               themeCompartment.of(theme)
          ],
     })

     const editorData = new codemirror.EditorView({
          parent: editor,
          doc: editorTemplate,
          extensions: [
               codemirror.basicSetup,
               html(),
               themeCompartment.of(theme),
               [theme]
          ],
     })

     let debounceInstance: number;
     function debouncing() {
          clearTimeout(debounceInstance)
          debounceInstance = setTimeout(function() {
               updatePreview()
          }, 500)
     }

     editor.onkeydown = initData.autorun ? debouncing : null
     jsonEditor.onkeydown = initData.autorun ? debouncing : null

     autoRunBtn.onclick = function() {
          initData.autorun = !initData.autorun;
          autoRunBtn.classList[initData.autorun ? "add" : "remove"]("active")
          editor.onkeydown = initData.autorun ? debouncing : null
          jsonEditor.onkeydown = initData.autorun ? debouncing : null
     }


     // setup theme selection
     select.oninput = function(event: Event) {
          initData.colorscheme = (event.target as EventTarget & { value: ThemeFields }).value
          const { theme } = getTheme(initData.colorscheme)
          jsonData.dispatch({ effects: themeCompartment.reconfigure(theme) })
          editorData.dispatch({ effects: themeCompartment.reconfigure(theme) })
          updateUiTheme(initData.colorscheme)
     }

     function updatePreview() {
          let payload;
          try {
               console.log(jsonData.contentDOM.innerText)
               payload = JSON.parse(jsonData.contentDOM.innerText)
          } catch (error) {
               let err = error as unknown as { name: string }
               return preview.innerHTML = `
                    <div style="color: red; padding: 1em;">
                         <h3>${err.name} : Error with parsed data</h3>
                         <br/>
                         ${error}
                    </div>
               `
          }

          try {
               if (preview && editor) {
                    const content = editorData.state.doc.toString()
                    const template = handlebars.compile(content)(
                         payload
                    );

                    const iframe = preview.querySelector("iframe") as HTMLIFrameElement
                    // input it to iframe 
                    iframe.src = `data: text/html; charset=utf-8, ${encodeURIComponent(template)} `
               }
          } catch (error) {
               console.log(error)
          }
     }

     // load updatePreview when iframe is ready
     updatePreview()
}
