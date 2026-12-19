

let text = document.querySelector("textarea")
let postsContainer = document.querySelector(".posts-container")
let sizeInput = document.querySelector(".size")
let colorInput = document.querySelector(".color")

let boldBtn = document.querySelector(".bold")
let italicBtn = document.querySelector(".italic")

let centerBtn = document.querySelector(".center")
let rightBtn = document.querySelector(".right")
let leftBtn = document.querySelector(".left")

let boldValue = "normal"
let italicValue = "normal"
let alignValue = "left"

function createPost(){
    let d = document.createElement("div")
    d.textContent = text.value
    d.classList.add("post-card")
    text.value = ""
    FontSize(d)
    changeBG(d)
    d.style.fontWeight = boldValue
    boldValue = "normal"

    d.style.fontStyle = italicValue
    italicValue = "normal"

    d.style.textAlign = alignValue
    alignValue = "left"

    let del = document.createElement("button")
    del.textContent = "Delete"
    d.append(del)

    del.onclick = function(){
        d.remove()
    }

    postsContainer.append(d)

    text.style.fontWeight = "normal"
    text.style.fontStyle = "normal"
    
}



function FontSize(element) {
    if (sizeInput.value != "") {
        element.style.fontSize = sizeInput.value+"px"
    }
    else{
        element.style.fontSize = "30px"
    }
    sizeInput.value = ""
    
}
function changeBG(element){
    element.style.backgroundColor = colorInput.value
    colorInput.value = "#fff"
}

 boldBtn.onclick = function () {
    text.style.fontWeight = "bold"
    boldValue = "bold"
}
italicBtn.onclick = function(){
    text.style.fontStyle = "italic"
    italicValue = "italic"
}
rightBtn.onclick = function(){
    alignValue = "right"
}
centerBtn.onclick = function(){
    alignValue = "center"
}
leftBtn.onclick = function(){
    alignValue = "left"
}