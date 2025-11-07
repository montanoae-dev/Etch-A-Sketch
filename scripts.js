console.log("cargado")

const contenedor = document.querySelector('.container');
const lienso = document.querySelector('.btn');
const input = document.createElement('input')
lienso.addEventListener('click', ()=>{
       let size =  prompt();
       size = parseInt(size);
        if (size > 100  || size <= 0 || isNaN(size) ){
            alert("Numero invalido, ingrese uno menor a 100");
        }
        generateDiv(size);
    })

    function randomColor(){
        return `#${Math.floor(Math.random()*16777215).toString(16)}`;
    }
function generateDiv(size){
    contenedor.innerHTML = "";
    const pixelDiv = 500 /size;
   
    for (let i=0; i < size * size; i++)
        {
        const newDiv = document.createElement('div');
        contenedor.style.width = size;
        contenedor.style.height = size;
        newDiv.style.width = `${pixelDiv}px`;
        newDiv.style.height = `${pixelDiv}px`;
        /*newDiv.style.border = '1px solid black';*/
       newDiv.addEventListener('mouseover',() =>{
        newDiv.style.backgroundColor = randomColor();
       })
        contenedor.appendChild(newDiv);
        console.log(i)
    }
}



