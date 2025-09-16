const editor = document.querySelector(".editor") as HTMLElement
const bottomBorder = document.createElement("div")
const sideResizer = document.createElement("div")
const jsonEditor = document.querySelector("div.json-editor") as HTMLElement
const editorContainer = document.querySelector(".editor-container") as HTMLElement
const previewer = document.querySelector(".preview") as HTMLElement

editor.append(bottomBorder)
editorContainer.prepend(sideResizer)
bottomBorder.classList.add("bottom-resizer")
sideResizer.classList.add("side-resizer")

bottomBorder.onmousedown = function(_event) {
     (document.querySelector(".iframe-cover") as HTMLElement).style.pointerEvents = "initial"
     const totalHeight = editorContainer.clientHeight
     const rect = editorContainer.getBoundingClientRect();

     window.onmousemove = function(event) {
          (document.querySelector("body") as HTMLElement).style.cursor = "n-resize"
          const offsetY = event.clientY - rect.top;

          const percentage = Math.max(20, Math.min(
               80, (offsetY / totalHeight) * 100
          ))

          editor.style.height = `${percentage}%`
          jsonEditor.style.height = `${100 - percentage}%`
     };
};

sideResizer.onmousedown = function(_event) {
     const totalWidth = (document.querySelector("body") as HTMLElement).clientWidth
     const rect = (document.querySelector("body") as HTMLElement).getBoundingClientRect();
     (document.querySelector(".iframe-cover") as HTMLElement).style.pointerEvents = "initial"

     window.onmousemove = function(event) {
          (document.querySelector("body") as HTMLElement).style.cursor = "w-resize"
          const offsetX = event.clientX - rect.left

          const percentage = Math.max(20, Math.min(
               80, (offsetX / totalWidth) * 100
          ))

          editorContainer.style.width = `${percentage}%`
          previewer.style.width = `${100 - percentage}%`

     }
}


window.onmouseup = function(_event) {
     (document.querySelector(".iframe-cover") as HTMLElement).style.pointerEvents = "none";
     (document.querySelector("body") as HTMLElement).style.cursor = "initial";
     window.onmousemove = null;
};

