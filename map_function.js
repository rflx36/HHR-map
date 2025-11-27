
var z1 = document.getElementById("z-1");

var z2 = document.getElementById("z-2");

var z3 = document.getElementById("z-3");
var areas = document.getElementById('areas');
var monsters = document.getElementById('monsters');
var scale = 0.07,
  panning = false,
  pointX = window.innerWidth * scale;
  pointY = 400,
  start = { x: 0, y: 0 },
  zoom = document.getElementById("zoom"),
  controlsArea = document.getElementById("controls-area"),
  loc_info = document.getElementById('loc-info'),
  screenX = 0,
  screenY = 0;

var PosX=0, PosY=0;
var PosStart= {x:0,y:0};
var client_x = 0;
var client_y = 0;
var r = document.querySelector(':root');
window.onload = function(){
zoom.style.transform = "  translate(" + pointX + "px, " + pointY + "px) scale(" + scale + ")";
    r.style.setProperty('--scale',Math.round(scale * 100) / 100);
};
function setTransform() {


  let temp_scale = 1 / scale;
 // console.log("temp:"+temp_scale+":"+scale);
 console.log("t:"+temp_scale);
 console.log("p:("+pointX * temp_scale+ ","+pointY * temp_scale+")");
 //console.log("s:("+screenX * scale+","+screenY *scale+")");
 //console.log("e:("+client_x+","+client_y+")");
  zoom.style.transform = "  translate(" + pointX + "px, " + pointY +"px) scale(" + scale + ")";
  r.style.setProperty('--scale',Math.round(scale * 100) / 100);
  var abs_pos={
    x:pointX * temp_scale,
    y:Math.round(pointY * temp_scale)
  };
  
 // loc_info.innerHTML = "("+abs_pos.x+","+abs_pos.y+ ")";
  if (scale > 0.3) {
    z1.style = "display:block;";
    z2.style = "display:none;";
    z3.style = "display:none;";
    areas.style = "opacity:0;";
    
    monsters.style = "display:block;";
  //  console.log("z1");
    abs_pos.y = pointY
  }
  else if (scale > 0.1) {
    z1.style = "display:none;";
    z2.style = "display:block;";
    z3.style = "display:none;";
    areas.style = "opacity:0;";
    
    monsters.style = "display:block;";

//    console.log("z2");
  }
  else {
    z1.style = "display:none;";
    z2.style = "display:none;";
    z3.style = "display:block;";
    areas.style = "opacity:1;";
    
    monsters.style = "display:none;";
   // console.log("z3");
  }

  //console.log("pos:("+abs_pos.x *scale+","+abs_pos.y /scale+")");
 // if (abs_pos.x * scale)

}
controlsArea.onmousedown = function (e) {
  e.preventDefault();
  start = { x: e.clientX - pointX, y: e.clientY - pointY };
  panning = true;
 // console.log(pointX + ":" + pointY);
 // console.log(e.clientX + ":" + e.clientY);

  PosStart.x = e.clientX - PosX;
  PosStart.y = e.clientY - PosY;
  
  screen_start  = { x: e.screenX - screenX, y: e.screenY - screenY};

  

}
controlsArea.onmouseup = function (e) {
  panning = false;


}
controlsArea.onmouseleave = function(e){
  panning = false;
}

controlsArea.onmousemove = function (e) {
  e.preventDefault();
  if (!panning) {
    return;
  }
  pointX = (e.clientX - start.x);
  pointY = (e.clientY - start.y);
  PosX = (e.clientX - PosStart.x );
  PosY = (e.clientY - PosStart.y) ;
  screenX = e.screenX - screen_start.x;
  screenY = e.screenY - screen_start.y;
  client_x = e.screenX;
  client_y = e.screenY;
  setTransform();
  //UpdateImage();
}

var scrollRange = 200;
controlsArea.onwheel = function (e) {
  e.preventDefault();
  var xs = (e.clientX - pointX) / scale,
    ys = (e.clientY - pointY) / scale,
    delta = (e.wheelDelta ? e.wheelDelta : -e.deltaY);
  if (delta > 0) {
    if (scale < 1) {
      scale *= 1.2;
    }
  }
  else {
    if (scale > 0.07) {

      scale /= 1.2;
    }
  }

  if (scale > 1){
    scale = 1;
  }
  // (delta > 0) ? (scale *= 1.2) : (scale /= 1.2);
  pointX = e.clientX - xs * scale;
  pointY = e.clientY - ys * scale;
  PosX = e.clientX -( e.clientX - PosX);
  PosY = e.clientY - (e.clientY - PosY);
  
  setTransform();

}
let Hidden_area = ['2_1_04','2_1_05','2_2_10','2_3_23','2_4_22','2_4_23','2_4_32','2_4_33','2_4_42','2_4_43','2_5_28','2_5_29','1_1_08','1_1_09','1_1_10','1_2_08','1_2_09','1_2_10','1_3_19','1_3_20','1_6_45','1_6_46','1_7_43','1_7_44','1_7_45','1_7_46','1_7_64','1_7_65','1_7_84','1_7_85','1_8_44','1_8_45','1_8_64','1_8_65','1_8_84','1_8_85','1_9_56','1_9_57'];
let X_count = [90, 45, 23];
let Y_count = [10, 5, 3];
let Hidden_area_prog = 0;
for (var z = 3; z >=1 ; z--) {

  var tilesZ = document.getElementById("z-" + z);
  if (z!=3){
  tilesZ.style="display:none";
  }
  for (var i = 1; i <= 10; i++) {
    var TileY = document.createElement("tr");
    TileY.style ="opacity:0";
    for (var j = 1; j <= X_count[z - 1]; j++) {

      var TileX = document.createElement("td");
    
        var img = document.createElement("img");

        img.setAttribute('onerror', 'this.style="display:none";');
      //  img.setAttribute('loading', 'lazy');
        if (i <= Y_count[z-1]) {
        var zyx = z + "_" + i + "_" + (j < 10 ? '0' + j : j);
        var imgPath = "./Images/MAP_Tiles/" + zyx + ".png";
        
       // console.log(zyx+":"+Hidden_area[Hidden_area_prog]);
        if (zyx == Hidden_area[Hidden_area_prog]){
          Hidden_area_prog++;
          img.setAttribute('class','area-unhidden');
          var imgH = document.createElement("img");
          imgH.setAttribute('class','area-hidden');
          imgH.setAttribute('loading', 'lazy');
          imgH.src = "./Images/MAP_Tiles/" + zyx + "_H.png";
          TileX.appendChild(imgH);
        }
     //   var tempp = document.createElement('p');//
      //  tempp.innerHTML = zyx;//
    //    tempp.setAttribute('class','temppp');

        img.src = imgPath;
        TileY.style ="opacity:1";
      }
      
        TileX.appendChild(img);
     //   TileX.appendChild(tempp);//
     
      TileX.setAttribute('id', z + "_" + j + "_" + (i < 10 ? '0' + i : i));

      TileY.appendChild(TileX);
      
    }
    // tilesZ.appendChild(TileY);
    tilesZ.insertBefore(TileY, tilesZ.firstChild);
  }

}







