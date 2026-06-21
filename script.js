let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

function saveTasks(){
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function addTask(){

    const taskInput =
    document.getElementById("taskInput");

    const taskDate =
    document.getElementById("taskDate");

    const priority =
    document.getElementById("priority");

    if(taskInput.value.trim()===""){
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: taskInput.value,
        date: taskDate.value,
        priority: priority.value,
        completed:false
    });

    taskInput.value="";
    taskDate.value="";

    renderTasks();
}

function renderTasks(){

    const taskList =
    document.getElementById("taskList");

    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        const div =
        document.createElement("div");

        div.className =
        `task ${task.priority}
        ${task.completed ? "completed" : ""}`;

        div.innerHTML=`
            <div>
                <h3>${task.text}</h3>
                <small>${task.date || "No Date"}</small>
            </div>

            <div class="actions">

                <button
                class="complete-btn"
                onclick="toggleTask(${index})">
                ✓
                </button>

                <button
                class="edit-btn"
                onclick="editTask(${index})">
                Edit
                </button>

                <button
                class="delete-btn"
                onclick="deleteTask(${index})">
                Delete
                </button>

            </div>
        `;

        taskList.appendChild(div);
    });

    updateStats();
    saveTasks();
}

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    renderTasks();
}

function editTask(index){

    let updated =
    prompt(
        "Edit Task",
        tasks[index].text
    );

    if(updated){

        tasks[index].text =
        updated;

        renderTasks();
    }
}

function deleteTask(index){

    tasks.splice(index,1);

    renderTasks();
}

function updateStats(){

    const total =
    tasks.length;

    const completed =
    tasks.filter(
        task => task.completed
    ).length;

    document.getElementById(
        "total"
    ).textContent =
    `Total: ${total}`;

    document.getElementById(
        "completed"
    ).textContent =
    `Completed: ${completed}`;

    const percent =
    total === 0
    ? 0
    : (completed/total)*100;

    document.getElementById(
        "progressBar"
    ).style.width =
    percent + "%";
}

document
.getElementById("search")
.addEventListener(
"keyup",
function(){

    const value =
    this.value.toLowerCase();

    document
    .querySelectorAll(".task")
    .forEach(task=>{

        task.style.display =
        task.innerText
        .toLowerCase()
        .includes(value)
        ? "flex"
        : "none";

    });

});

document
.getElementById("themeBtn")
.addEventListener(
"click",
()=>{
document.body.classList.toggle("dark");
});

renderTasks();