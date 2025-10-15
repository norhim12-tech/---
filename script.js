const list = document.querySelector("#list")
const theList = document.querySelector(".theList")
const exit = document.querySelector("#exit")
const header = document.querySelector("header")
console.log(header)

list.onclick = function list(){
    theList.style.right = "0"
    header.style.position = "absolute"
}
exit.onclick = function exit(){
    theList.style.right = "-200px"
    header.style.position = "fixed"
}