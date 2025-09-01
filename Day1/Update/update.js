let uid=document.getElementById("uid")

let upbt=document.getElementById("upbt")
upbt.addEventListener("click",GetData)

let upform=document.getElementById("upform")
upform.addEventListener("submit",Newdata)
const Baseurl="http://localhost:3000"
const endpoint="Employee"

async function GetData()
{
    let value=uid.value
    try{
        let res= await fetch(`${Baseurl}/${endpoint}/${value}`)
        let actualdata=await res.json()
        console.log(actualdata)

        upform.uid.value=actualdata.id
         upform.uname.value=actualdata.name
          upform.uemail.value=actualdata.email
            upform.uimage.value=actualdata.image
            upform.udesignation.value=actualdata.designation
           upform.udepartment.value=actualdata.department
          
    }
    catch(e)
    {
        console.log(e)
    }

}


async function Newdata()
{
   event.preventDefault()
   let id=upform.uid.value
   let name=upform.uname.value
   let email=upform.uemail.value
   let image=upform.uimage.value
   let designation=upform.udesignation.value
   let department=upform.udepartment.value

   let obj={
    id,name,email,image,designation,department
   }
   console.log(obj)
  
try{
       let rr=await fetch(`${Baseurl}/${endpoint}/${uid.value}`,
        {
            method:"PATCH",
            body:JSON.stringify(obj),
            headers:{
                  "Content-Type":"apllication/json"
            }
        }
       )
alert("Data Update successfully")
    
}
catch(e)
{
    console.log(e)
}
}
