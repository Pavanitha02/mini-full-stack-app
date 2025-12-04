import {url} from './metadata.js'
const nameInput=document.getElementById("name");
const addBtn=document.getElementById("addBtn");
const list=document.getElementById("list");


////creation
addBtn.onclick=function(){
    const n=nameInput.value;
    fetch(`${url}.json`,{method:"Post",
        body:JSON.stringify({name})
    }).then(()=>{nameInput.value="";
    localData();

    });
};

 function loadData(){
    fetch(`${url}`.json)
    .then(res=>res.json())
    .then(data=>{
        list.innerHTML="";
        for(let key in data){
            list.innerHTML+=`<li>${data[key].name}</li>`
        }
    });
}
