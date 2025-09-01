let delid=document.getElementById("delid")
let delbt=document.getElementById("delbt")
delbt.addEventListener("click",Deldata)

const Baseurl="http://localhost:3000"
const endpoint="Employee"


async function Deldata()
{
   let value=delid.value
   try{
     await fetch(`${Baseurl}/${endpoint}/${value}`,
        
        {
            method:"DELETE"
        }
     )
     alert("Data Deleted Successfully!!")
   }
   catch(e)
   {
    console.log(e)
   }

   
}