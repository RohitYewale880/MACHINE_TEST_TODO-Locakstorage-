let cl = console.log;

let todocontainer = document.getElementById('todocontainer');
let todoform = document.getElementById('todoform');
let todoitem = document.getElementById('todoitem');
let btnaddtodo = document.getElementById('btnaddtodo');
let btnupdatetodo = document.getElementById('btnupdatetodo');



let todoarr;
if (localStorage.getItem('todoarr')) {
    todoarr = JSON.parse(localStorage.getItem('todoarr'))
} else {
    todoarr = []
}

function addtodotolocalstorage() {
    localStorage.setItem('todoarr', JSON.stringify(todoarr));
}

function snakbar(msg, icon) {
    Swal.fire({
        text: msg,
        icon: icon,
        timer: 3000
    });
}

function createlist(arr) {
    let result = '<ul class="list-group">'

    arr.forEach((ele) => {
        result += `
                            <li id = "${ele.todoId}" class="list-group-item d-flex justify-content-between align-items-center">
                                <strong>${ele.todoItem}</strong>
                                <div>
                                    <i onclick = onEdit(this) class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                    <i onclick = onRemove(this) class="fa-solid fa-trash fa-2x text-danger"></i>
                                </div>
                            </li>
        `
    })
    result += `</ul>`
    todocontainer.innerHTML = result;
}

function ontodoadd(eve) {
    eve.preventDefault();

    let obj = {
        todoItem: todoitem.value,
        todoId: Date.now().toString()
    }
    todoform.reset();

    todoarr.push(obj);
    addtodotolocalstorage()

    let li = document.createElement('li');
    li.id = obj.todoId;
    li.className = 'list-group-item d-flex justify-content-between align-items-center'
    li.innerHTML = `
                                <strong>${obj.todoItem}</strong>
                                <div>
                                    <i onclick = onEdit(this) class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                    <i onclick = onRemove(this) class="fa-solid fa-trash fa-2x text-danger"></i>
                                </div>
    `

    let ul = document.querySelector('#todocontainer ul');
    ul.append(li);

    snakbar(`The todoitem ${obj.todoItem} is added successfully`, 'success');
}

function onRemove(eve){
    let remove_id = eve.closest('li').id
    cl(remove_id)
    let getconfirm = confirm('Are you sure do you want to delete this todo item...');

    if(getconfirm){
        let getindex = todoarr.findIndex((ele) => ele.todoId === remove_id)
        let todo = todoarr.splice(getindex, 1);
        addtodotolocalstorage();

        eve.closest('li').remove();

        snakbar(`The todoitem ${todo[0].todoItem} is Removed successfully`, 'error');
    }
}

function onEdit(eve){
    let edit_id = eve.closest('li').id
    localStorage.setItem('edit_id',edit_id)

    let edit_obj = todoarr.find((ele) => ele.todoId === edit_id)

    todoitem.value = edit_obj.todoItem;

    btnaddtodo.classList.add('d-none');
    btnupdatetodo.classList.remove('d-none');
}

function onupdatetodo(eve){
    let update_id = localStorage.getItem('edit_id');
    localStorage.removeItem('edit_id');
    
    let updated_obj = {
        todoItem: todoitem.value,
        todoId: update_id
    }

    todoform.reset();
    
    let getindex = todoarr.findIndex((ele) => ele.todoId === update_id);
    todoarr[getindex] = updated_obj;
    addtodotolocalstorage();

    let li = document.getElementById(update_id).firstElementChild;
    li.innerText = updated_obj.todoItem;

    btnaddtodo.classList.remove('d-none');
    btnupdatetodo.classList.add('d-none');

    snakbar(`The todoitem ${updated_obj.todoItem} is Updated successfully`, 'success');
}



createlist(todoarr)
todoform.addEventListener('submit', ontodoadd)
btnupdatetodo.addEventListener('click', onupdatetodo)