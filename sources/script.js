const searchbox=document.getElementById("input-data");
const task=document.getElementById("container-task");
function addTask()
{
    if(searchbox.value==='')
    {
        alert("enter something");
        }
        else{
            let li=document.createElement("li");
            li.innerHTML=searchbox.value;
            task.appendChild(li);
            let span=document.createElement("span");
            span.innerHTML="\u00d7";
            li.appendChild(span);
        }
        SaveData();
        
}
task.addEventListener("click",function(e)
{
    if(e.target.tagName==="LI")
    {
        e.target.classList.toggle("checked");
        SaveData();
    }
    else if(e.target.tagName==="SPAN")
    {
        e.target.parentElement.remove();
        SaveData();
    }
},false);

function SaveData()
{
    localStorage.setItem("data",task.innerHTML);
}
function showData()
{
    task.innerHTML=localStorage.getItem("data");
}
showData()