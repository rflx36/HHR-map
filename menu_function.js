
let monsters_list = [];

fetch("Infos/monsters_info.json")
  .then(response => response.json())
  .then(data => {
    console.log(data);

    for (let monster of data) {
      console.log(monster.name);
    }

    let monsterContainer = document.getElementById('monster-container');
    let out = "";
    for (let monster of data) {
      if (monster.is_variant) {
        continue;
      }
      monsters_list.push(monster.name);
      var temp_id = "m-"+monster.name.toLowerCase();
      out += `
        <div class="m-container-set" onclick='ToggleMonster("${monster.name}","");' id="`+temp_id+`">
            <img class="monster-image" src='${monster.image_url}'>
            <p class="monster-name">${monster.name}</p>
        </div>
      `;
    }
    monsterContainer.innerHTML = out;
  })
  .catch(error => {
    console.log("Error:", error);
  });


function SelectAllMonster(){
  for (let i = 0 ; i < monsters_list.length;i++){
    ToggleMonster(monsters_list[i],"all");
  }
}
function ClearAllMonster(){
  for (let i = 0 ; i < monsters_list.length; i++){
    ToggleMonster(monsters_list[i],"clear");
  }
}

function ToggleMonster(monster_name,oper) {
  var div_name = monster_name.toLowerCase();
  var monster_toggle_div = document.getElementById("m-"+div_name);
  console.log('monsters-' + div_name.replace(/\s/g, '-'));
  var Monster_div = document.getElementById('monsters-' + div_name.replace(/\s/g, '-'));
  if (Monster_div == null){
    return;
  }
  if (oper == "all"){
    Monster_div.style.display = 'block';
  // monster_toggle_div.style.background = "#95d719";
   monster_toggle_div.classList.add("m-selected");
  }
  else if (oper == "clear"){
   Monster_div.style.display = 'none';
//    monster_toggle_div.style.background = "#95DF91";
monster_toggle_div.classList.remove("m-selected");
  }
  else if (Monster_div.style.display == 'block' ) {
   Monster_div.style.display = 'none';
  //  monster_toggle_div.style.background = "#95DF91";
  monster_toggle_div.classList.remove("m-selected");
  }
  else {
    Monster_div.style.display = 'block';
  //  monster_toggle_div.style.background = "#95d719";
  monster_toggle_div.classList.add("m-selected");
  }
}


let variant_checkbox = document.getElementById('checkbox-variants');
let variant_state = true;
function ToggleVariant() {

  var variants_div = document.getElementsByClassName('marker-loc m-variant');
  for (let i = 0; i < variants_div.length; i++) {
    variants_div[i].style.display =(variant_state)? "none":"flex";
  }

  if (variant_state) {
    variant_state = false;
    variant_checkbox.style.backgroundImage = ' url("./Images/UI/checkbox.png")';
  } else {
    variant_state = true;
    variant_checkbox.style.backgroundImage = ' url("./Images/UI/checkbox_checked.png")';
  }
  console.log(variant_state);
}
let areas_checkbox = document.getElementById('checkbox-areas');
let areas_state = false;
function ToggleAreas(toggle){
  var unhidden =  document.getElementsByClassName('area-unhidden');
  var hidden = document.getElementsByClassName('area-hidden');
  if (toggle == "hide"){
    areas_state = false;
    
    areas_checkbox.style.backgroundImage = ' url("./Images/UI/checkbox.png")';
  }
  else if (toggle == "show"){

    areas_state = true;
    
    areas_checkbox.style.backgroundImage = ' url("./Images/UI/checkbox_checked.png")';
  }
  else if (areas_state){
    areas_state = false;
    
    areas_checkbox.style.backgroundImage = ' url("./Images/UI/checkbox.png")';
  }else{
    areas_state = true;
    
    areas_checkbox.style.backgroundImage = ' url("./Images/UI/checkbox_checked.png")';
  }
  for (let i = 0 ; i < unhidden.length;i++){
    
      unhidden[i].style.display = (areas_state)?"none":"block";
      hidden[i].style.display = (areas_state)?"block":"none";  
  
    
  }
}

let Sidebar = document.getElementById('sidebar');
let Showmap = document.getElementById('show-map');
function CloseSidebar(){
  Sidebar.style.display = "none";
  Showmap.style.display = "block";
}

function OpenSidebar(){
  Sidebar.style.display = "block";
  Showmap.style.display ="none";
}



let currentCategory = document.getElementById("category-monsters");
let currentContainer = document.getElementById("container-monsters");
currentCategory.classList.add("c-selected");
function ToggleCategory(c){
  
  let selectedCategory = document.getElementById("category-"+c);
  if (selectedCategory.classList.contains("c-selected")){
    return;
  }
  currentCategory.classList.remove("c-selected");
  currentCategory = selectedCategory;
  currentCategory.classList.add("c-selected");

  currentContainer.style.display = "none";
  currentContainer = document.getElementById("container-"+c);
  currentContainer.style.display = "flex";
 
}