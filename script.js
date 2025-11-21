const buttonBackground = document.getElementById("button-background");
const imgBackground = document.getElementById("background");

buttonBackground.oninput = ()=>{
  imgBackground.style.fill = buttonBackground.value;
}

const buttonJersey = document.getElementById("button-Jersey");
const Jersey = document.getElementById("Jersey");

buttonJersey.oninput = ()=>{
  Jersey.style.fill = buttonJersey.value;
}

const buttonstripes = document.getElementById("button-stripes");
const stripes = document.getElementById("stripes");

buttonstripes.oninput = ()=>{
  stripes.style.fill = buttonstripes.value;
}

const buttonhair = document.getElementById("button-hair");
const hair = document.getElementById("hair");

buttonhair.oninput = ()=>{
  hair.style.fill = buttonhair.value;
}

const buttonface = document.getElementById("button-face");
const face = document.getElementById("face");

buttonface.oninput = ()=>{
  face.style.fill = buttonface.value;
}

const buttonbeard = document.getElementById("button-beard");
const beard = document.getElementById("beard");

buttonbeard.oninput = ()=>{
  beard.style.fill = buttonbeard.value;
}

const buttontext = document.getElementById("button-text");
const text = document.getElementById("text");

buttontext.oninput = ()=>{
  text.style.fill = buttontext.value;
}