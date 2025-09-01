let addform=document.getElementById("addform")
addform.addEventListener("submit",Getdata)

const Baseurl="http://localhost:3000"
const endpoint="Employee"
function Getdata()
{
    event.preventDefault()
   let id=addform.id.value
   let name=addform.name.value
   let email=addform.email.value
   let image=addform.image.value
   let designation=addform.designation.value
   let department=addform.department.value

   let obj={
    id,name,email,image,designation,department
   }
   console.log(obj)
   PostData(obj)
addform.reset()   
}

async function PostData(obj)
{
    try{
   await fetch(`${Baseurl}/${endpoint}`,
    {
        method:"Post",
        body:JSON.stringify(obj),
        headers:
        {
           "Content-Type": "application/json"
        }
    }
   )
   alert("data Post Successfully")
}
catch(e)
{
    console.log(e)
}

}

