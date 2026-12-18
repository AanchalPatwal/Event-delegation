const mainSection = document.querySelector(".mainSection");


const creatPeriodicElem = function(symbol, atomicNumber, name){
    const elem = document.createElement("div");
    elem.classList.add("element");
    elem.innerText = symbol;
    mainSection.append(elem);

    elem.setAttribute("data-atomic-number", atomicNumber);
    elem.setAttribute("data-name", name);

    return elem;

}


for(let i =1;i<=50;i++){
    const element = creatPeriodicElem(`Elem${i}`, i, `Elem ${i}`);
    // mainSection.append(element);
}

mainSection.addEventListener("click", (e) =>{
    target = e.target;

    if(target.classList.contains("element")){
        const atomicNum = target.getAttribute("data-atomic-number");
        const name = target.getAttribute("data-name");
        alert(`Atomic Number: ${atomicNum} \nElement Name: ${name}`);
    }
})