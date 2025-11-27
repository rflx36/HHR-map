
dragElement(document.getElementById("marker-temp"));
let whole = document.getElementById("parent-temp");
let t = document.getElementById("temp-display");
function dragElement(elmnt) {
  var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  
    elmnt.onmousedown = dragMouseDown;
  console.log(elmnt);
  
  function dragMouseDown(e) {
    e = e || window.event;
    e.preventDefault();
    // get the mouse cursor position at startup:
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    // call a function whenever the cursor moves:
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    // calculate the new cursor position:
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    var s = 1/scale;
    // set the element's new position:
    //elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
    //elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
    whole.style.top =  (whole.offsetTop - pos2 ) + "px";
    whole.style.left = (whole.offsetLeft - pos1) + "px";
   // whole.style.width = ((whole.width - pos1)*2) + "px";
   // 2362
   t.innerHTML = "("+((whole.offsetLeft - pos1 +1)*2)  +","+(((whole.offsetTop*-1) - pos2 ) +895) +")";
  }

  function closeDragElement() {
    // stop moving when mouse button is released:
    document.onmouseup = null;
    document.onmousemove = null;
  }
}





