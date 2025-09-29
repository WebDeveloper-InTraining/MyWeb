function next () {
    document.getElementById("content").style.display = "none"
    document.getElementById("content2").style.display = "block"
}
function back () {
    document.getElementById("content").style.display = "block"
    document.getElementById("content2").style.display = "none"
}

function home () {
    document.getElementById("aboutContainer").style.display = "none"
    document.getElementById("container").style.display = "block"
    document.getElementById("contactContainer").style.display = "none"

    document.getElementById("Home").style.background = "gray"
    document.getElementById("About").style.background = "none"
    document.getElementById("Contact").style.background = "none"
}
function about () {
    document.getElementById("aboutContainer").style.display = "block"
    document.getElementById("container").style.display = "none"
    document.getElementById("contactContainer").style.display = "none"

    document.getElementById("Home").style.background = "none"
    document.getElementById("About").style.background = "gray"
    document.getElementById("Contact").style.background = "none"
}
function contact () {
    document.getElementById("aboutContainer").style.display = "none"
    document.getElementById("container").style.display = "none"
    document.getElementById("contactContainer").style.display = "block"

    
    document.getElementById("Home").style.background = "none"
    document.getElementById("About").style.background = "none"
    document.getElementById("Contact").style.background = "gray"
}