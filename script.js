let btn = document.querySelector("button")

const colors = ["red", "blue", 'white', "black", "yellow", "green", "purple"]

btn.addEventListener("click", () => {
    let randomcolor = Math.floor(Math.random() * colors.length)
    document.getElementById("crl1").style.backgroundColor = colors[randomcolor]
    randomcolor = Math.floor(Math.random() * colors.length)
    document.getElementById("crl2").style.backgroundColor = colors[randomcolor]
    randomcolor = Math.floor(Math.random() * colors.length)
    document.getElementById("crl3").style.backgroundColor = colors[randomcolor]
})

  