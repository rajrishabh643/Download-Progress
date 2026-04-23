var percent = document.querySelector("#percent")
var btn = document.querySelector("button")
var growth = document.querySelector("#growth")

var grow =0

btn.addEventListener("click",function(){
   var inti=  setInterval(function(){
    ++grow
    percent.innerHTML = grow+'%'
    growth.style.width = grow+'%'
                  
    },30)


    setTimeout(function(){
    clearInterval(inti)
    btn.style.opacity = 0.5
    btn.innerHTML = 'Downloaded'
    },3000)
})