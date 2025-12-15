const button = document.querySelector("button")

function sortear (){
    const min = Math.ceil(document.querySelector (".entre").value)
    const max = Math.floor(document.querySelector (".e").value)
    const result = Math.floor(Math.random() * (max - min  + 1)) + min  
    const printResult = document.querySelector("span")

    printResult.innerHTML = result
    
    console.log(result)
}

button.addEventListener("click", sortear)