// LOGIN
function login(){

    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if(user === "admin" && pass === "admin123"){
        window.location.href = "dashboard.html";
    }
    else{
        document.getElementById("error").innerText = "Invalid Credentials";
    }
}

// LOGOUT
function logout(){
    window.location.href = "login.html";
}


// ADD CONTENT
function addContent(){

    let text = document.getElementById("contentText").value;
    let duration = document.getElementById("duration").value || 3;
    let file = document.getElementById("imageInput").files[0];
    let time = document.getElementById("startTime").value;

    let contents = JSON.parse(localStorage.getItem("contents")) || [];

    if(!text && !file){
        alert("Add text or image");
        return;
    }

    // IMAGE
    if(file){

        let reader = new FileReader();

        reader.onload = function(e){

            contents.push({
                type: "image",
                data: e.target.result,
                duration: duration,
                time: time
            });

            localStorage.setItem("contents", JSON.stringify(contents));
            displayList();

            document.getElementById("imageInput").value = "";
        };

        reader.readAsDataURL(file);
    }

    // TEXT
    else{

        contents.push({
            type: "text",
            data: text,
            duration: duration,
            time: time
        });

        localStorage.setItem("contents", JSON.stringify(contents));
        displayList();
    }

    document.getElementById("contentText").value = "";
    document.getElementById("duration").value = "";
    document.getElementById("startTime").value = "";
}


// DISPLAY LIST
function displayList(){

    let contents = JSON.parse(localStorage.getItem("contents")) || [];
    let list = document.getElementById("contentList");

    if(!list) return;

    list.innerHTML = "";

    contents.forEach((item, index) => {

        let li = document.createElement("li");

        if(item.type === "text"){
            li.innerText = "TEXT: " + item.data;
        } 
        else {
            li.innerHTML = `<img src="${item.data}" width="120">`;
        }

        let btn = document.createElement("button");
        btn.innerText = "Delete";

        btn.onclick = function(){
            deleteContent(index);
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}


// DELETE CONTENT
function deleteContent(index){

    let contents = JSON.parse(localStorage.getItem("contents")) || [];

    contents.splice(index,1);

    localStorage.setItem("contents", JSON.stringify(contents));

    displayList();
}


// LOAD CONTENT LIST
displayList();