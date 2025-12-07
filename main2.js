// access to elements :
let _name = document.getElementById("name");
let price = document.getElementById("price");
let quantity = document.getElementById("quantity");
let button_create = document.getElementById("create");
let tbody = document.getElementsByTagName("tbody")[0];
let mode = "create";
let index ;
let articles = [];

button_create.addEventListener("click" , create);


// 1- validation :

function validation(){
    let v = true;
    if (_name.value.trim() === "" || price.value === "" || quantity.value === ""){
        alert("you must fill all form !");
        v = false ;}
    else if(!/^[A-Za-z]+$/.test(_name.value)){
        alert("name should be string !");
        v = false ;
    }
    else{
        v = true ;
    }
    return v;
}

// 2- create :

function create(){
    if(!validation()){return;}
    else{
        let article = {
            name : _name.value,
            price : price.value,
            quantity : quantity.value,
            sum_price : price.value * quantity.value
        };

        let row = document.createElement("tr");
        row.innerHTML = `
                                <td>${article.name}</td>
                                <td>${article.price}</td>
                                <td>${article.quantity}</td>
                                <td>${article.sum_price}</td>
                                <td>
                                    <button onclick="_delete(this)" id="delete">delete</button>
                                    <button onclick="_update(this)" id="update">update</button>
                                </td>
                    `;
        if(mode === "create"){
            articles.push(article);
            tbody.appendChild(row)
        }else if(mode === "update"){
            articles.splice(index,1,article);
            tbody.replaceChild(row,tbody.children[index]);
            button_create.value = "create";
            mode = "create";
        }
    }
}

// index :

function _index(button){
    let row = button.parentElement.parentElement;
    let rows = row.parentElement.children;
    for (let i = 0 ; i < rows.length ; i++){
        if(row === rows[i]){
            return i;
        }
    }
}
// delete :

function _delete(button){
    let row = button.parentElement.parentElement;
    let i = _index(button);
    tbody.removeChild(row);
    articles.splice(i,1);
}


// update : 

function _update(button){
    mode = "update";
    button_create.value = "update";
    index = _index(button);
    // fill elements
    let article = articles[index];
    _name.value = article.name;
    price.value = article.price;
    quantity.value = article.quantity; 
}

