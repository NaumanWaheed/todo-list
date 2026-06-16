let tasks = []


// ================================
// STEP 2: Task Add Karo
// ================================

function addTask (){

    let input = document.getElementById("taskInput");

    let taskText = input.value.trim();

    if(taskText === ''){

        alert("Please enter a Task")
        return;

    }

    
    let newTask = {
        
        id : Date.now(),
        text : taskText,
        completed : false
        
        
    }
    
    // Array me push krna
    tasks.push(newTask);
    
    // tasks ko local storage me save krna
    saveTasks();
    
    // tasks ko screen pe show krna
    renderTasks();
    
    // input value khaali krna 
    input.value = '';
    
}


// ================================
// STEP 3: Tasks Screen Pe Dikha
// ================================


function renderTasks (){

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function(task){

        let li = document.createElement("li");
    
        li.className = "task-item";

        if ( task.completed ){
            li.className += " completed";
        }

        li.innerHTML = ` 
                         <span 
                              class='task-text'
                              onclick=" toggleTask(${task.id}) ">
                              ${task.text}
                              </span>

                              <button  
                                     class="delete-btn"
                                     onclick="deleteTask(${task.id})">
                                     ❌
                              </button>


                        `;

                        taskList.appendChild(li);

                        // APPENDCHILD MEANS : "Add this child element inside the parent element."

                        

    });




}

// ================================
// STEP 4: Task Complete/Incomplete
// ================================

function  toggleTask(id){

    tasks = tasks.map(function(task){ // map() goes through every task one by one.

        if(task.id === id ){
            task.completed = !task.completed
        }

        return task;
       
    })

    saveTasks();
    renderTasks();

    // it is called toggleTask because it toggles (switches) between two states.

}

// ================================
// STEP 5: Task Delete Karo
// ================================

function deleteTask(id){

    tasks = tasks.filter(function(task){    // filter() Jo task delete karna hai — uske alawa sab rakh lo!

        return task.id !== id;

    })

    saveTasks();
    renderTasks();

}

// ================================
// STEP 6: LocalStorage Me Save
// ================================

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}

// ================================
// STEP 7: LocalStorage Se Load
// ================================

function loadTasks(){

    let saved = localStorage.getItem("tasks");

    if(saved){

        tasks = JSON.parse(saved);

        renderTasks();

    }

}

// ================================
// STEP 8: Page Load Pe Run Karo
// ================================


loadTasks();


