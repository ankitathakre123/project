let container=document.getElementById("container")

let sortdep=document.getElementById("sortdep")
sortdep.addEventListener("change",SortbyDep)
let sortdesig=document.getElementById("sortdesig")
sortdesig.addEventListener("change",SortbyDesig)


const Baseurl="http://localhost:3000"
const endpoint="Employee"

let data=[]

async function LoadData()
{
let categories=["Employee"]
let alldata=[]
for(let i=0;i<=categories.length-1;i++)
    {
        let res=await fetch(`${Baseurl}/${categories[i]}`)
        let actualdata= await res.json()
        alldata=alldata.concat(actualdata)
    }
        data=alldata
        Putdata(data)
    }

LoadData()


function Putdata(arr)
{
    container.innerHTML=""
    arr.forEach(Makecard)
}

function Makecard(el)
{
//      let obj={
//     id,name,email,image,designation,department
//    }
let div=document.createElement("div")
div.setAttribute("class","card")

let name=document.createElement("h3")
name.innerText=el.name
let email=document.createElement("h4")
email.innerText=`Email:${el.email}`
let image=document.createElement("img")
image.src=el.image
let designation=document.createElement("h4")
designation.innerText=`Desgnation:${el.designation}`
let department=document.createElement("h4")
department.innerText=`Department:${el.department}`

div.append(image,name,email,designation,department)
container.append(div)

}


function SortbyDep()
{
    let value=sortdep.value
   let fildata= data.filter(function(el)
{
    return el.department==value
})
container.innerHTML=""
Putdata(fildata)
}

function SortbyDesig()
{
    let option=sortdesig.value
    let Desigdata= data.filter(function(el)
{
    return el.designation==option
})

container.innerHTML=""
Putdata(Desigdata)
}