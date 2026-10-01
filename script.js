/* =====================================================
   EXAM COUNTDOWN
===================================================== */

const examDate = new Date("May 15, 2027 09:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const difference = examDate - now;


    // If exam date has passed
    if (difference <= 0) {

        document.getElementById("days").textContent = "0";
        document.getElementById("hours").textContent = "0";
        document.getElementById("minutes").textContent = "0";
        document.getElementById("seconds").textContent = "0";

        return;
    }


    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );


    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}


updateCountdown();

setInterval(updateCountdown, 1000);



/* =====================================================
   DEFAULT TASKS
===================================================== */

const defaultTasks = [

    {
        id: 1,
        text: "Complete Mathematics revision",
        subject: "math",
        completed: false
    },

    {
        id: 2,
        text: "Revise Physics formulas",
        subject: "physics",
        completed: false
    },

    {
        id: 3,
        text: "Solve 20 Chemistry questions",
        subject: "chemistry",
        completed: false
    }

];



/* =====================================================
   LOAD TASKS FROM LOCAL STORAGE
===================================================== */

let tasks =
    JSON.parse(localStorage.getItem("examTasks"))
    || defaultTasks;



/* =====================================================
   LOAD PROGRESS
===================================================== */

let progress =
    JSON.parse(localStorage.getItem("examProgress"))
    || {

        math: 70,

        physics: 50,

        chemistry: 60

    };



/* =====================================================
   SAVE EVERYTHING
===================================================== */

function saveData() {

    localStorage.setItem(
        "examTasks",
        JSON.stringify(tasks)
    );

    localStorage.setItem(
        "examProgress",
        JSON.stringify(progress)
    );

}



/* =====================================================
   DISPLAY TASKS
===================================================== */

function displayTasks() {

    const taskList =
        document.getElementById("taskList");


    // Clear old tasks
    taskList.innerHTML = "";


    tasks.forEach(function(task) {

        const taskDiv =
            document.createElement("div");


        taskDiv.className = "task";


        // Add completed class
        if (task.completed) {

            taskDiv.classList.add("completed");

        }


        /* =========================
           CHECKBOX
        ========================= */

        const checkbox =
            document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.className = "task-checkbox";

        checkbox.checked = task.completed;


        checkbox.addEventListener(
            "change",
            function() {

                toggleTask(task.id);

            }
        );


        /* =========================
           TASK TEXT
        ========================= */

        const taskText =
            document.createElement("span");

        taskText.className = "task-text";

        taskText.textContent = task.text;


        /* =========================
           SUBJECT LABEL
        ========================= */

        const subjectLabel =
            document.createElement("span");

        subjectLabel.className =
            "subject-label";


        if (task.subject === "math") {

            subjectLabel.textContent =
                "Mathematics";

        }

        else if (task.subject === "physics") {

            subjectLabel.textContent =
                "Physics";

        }

        else {

            subjectLabel.textContent =
                "Chemistry";

        }



        /* =========================
           EDIT BUTTON
        ========================= */

        const editButton =
            document.createElement("button");

        editButton.className =
            "edit-task";

        editButton.textContent =
            "✏️ Edit";


        editButton.addEventListener(
            "click",
            function() {

                editTask(task.id);

            }
        );



        /* =========================
           DELETE BUTTON
        ========================= */

        const deleteButton =
            document.createElement("button");

        deleteButton.className =
            "delete-task";

        deleteButton.textContent =
            "🗑️";


        deleteButton.addEventListener(
            "click",
            function() {

                deleteTask(task.id);

            }
        );



        /* =========================
           ADD EVERYTHING
        ========================= */

        taskDiv.appendChild(checkbox);

        taskDiv.appendChild(taskText);

        taskDiv.appendChild(subjectLabel);

        taskDiv.appendChild(editButton);

        taskDiv.appendChild(deleteButton);


        taskList.appendChild(taskDiv);

    });


    updateTaskCount();

}



/* =====================================================
   COMPLETE / UNCOMPLETE TASK
===================================================== */

function toggleTask(id) {

    const task =
        tasks.find(function(task) {

            return task.id === id;

        });


    if (!task) return;


    // Mark completed
    if (!task.completed) {

        task.completed = true;


        // Increase subject progress by 5%
        progress[task.subject] += 5;


        // Maximum 100%
        if (progress[task.subject] > 100) {

            progress[task.subject] = 100;

        }

    }


    // Mark incomplete
    else {

        task.completed = false;


        // Decrease progress by 5%
        progress[task.subject] -= 5;


        // Minimum 0%
        if (progress[task.subject] < 0) {

            progress[task.subject] = 0;

        }

    }


    saveData();

    updateProgress();

    displayTasks();

}



/* =====================================================
   ADD NEW TASK
===================================================== */

document
    .getElementById("addTaskButton")
    .addEventListener(
        "click",
        addTask
    );



function addTask() {

    const input =
        document.getElementById("newTask");


    const subject =
        document.getElementById("taskSubject");


    const taskText =
        input.value.trim();


    // Don't allow empty task
    if (taskText === "") {

        alert("Please enter a task.");

        return;

    }


    const newTask = {

        id: Date.now(),

        text: taskText,

        subject: subject.value,

        completed: false

    };


    tasks.push(newTask);


    input.value = "";


    saveData();

    displayTasks();

}



/* =====================================================
   EDIT TASK
===================================================== */

function editTask(id) {

    const task =
        tasks.find(function(task) {

            return task.id === id;

        });


    if (!task) return;


    // Ask user for new task
    const newText =
        prompt(
            "Update your task:",
            task.text
        );


    // Cancel button
    if (newText === null) {

        return;

    }


    const updatedText =
        newText.trim();


    // Empty text
    if (updatedText === "") {

        alert("Task cannot be empty.");

        return;

    }


    task.text = updatedText;


    saveData();

    displayTasks();

}



/* =====================================================
   DELETE TASK
===================================================== */

function deleteTask(id) {

    const task =
        tasks.find(function(task) {

            return task.id === id;

        });


    if (!task) return;


    const confirmation =
        confirm(
            "Are you sure you want to delete this task?"
        );


    if (!confirmation) {

        return;

    }


    /*
       If the task was already completed,
       remove its 5% contribution.
    */

    if (task.completed) {

        progress[task.subject] -= 5;


        if (progress[task.subject] < 0) {

            progress[task.subject] = 0;

        }

    }


    // Remove task
    tasks =
        tasks.filter(function(task) {

            return task.id !== id;

        });


    saveData();

    updateProgress();

    displayTasks();

}



/* =====================================================
   UPDATE PROGRESS BARS
===================================================== */

function updateProgress() {


    /* =========================
       MATHEMATICS
    ========================= */

    document.getElementById(
        "mathProgress"
    ).style.width =
        progress.math + "%";


    document.getElementById(
        "mathPercentage"
    ).textContent =
        progress.math + "%";



    /* =========================
       PHYSICS
    ========================= */

    document.getElementById(
        "physicsProgress"
    ).style.width =
        progress.physics + "%";


    document.getElementById(
        "physicsPercentage"
    ).textContent =
        progress.physics + "%";



    /* =========================
       CHEMISTRY
    ========================= */

    document.getElementById(
        "chemistryProgress"
    ).style.width =
        progress.chemistry + "%";


    document.getElementById(
        "chemistryPercentage"
    ).textContent =
        progress.chemistry + "%";

}



/* =====================================================
   UPDATE TASK COUNTER
===================================================== */

function updateTaskCount() {

    const completedTasks =
        tasks.filter(function(task) {

            return task.completed;

        }).length;


    const totalTasks =
        tasks.length;


    document.getElementById(
        "taskCount"
    ).textContent =
        completedTasks;


    document.getElementById(
        "totalTasks"
    ).textContent =
        totalTasks;

}



/* =====================================================
   ENTER KEY = ADD TASK
===================================================== */

document
    .getElementById("newTask")
    .addEventListener(
        "keypress",
        function(event) {

            if (event.key === "Enter") {

                addTask();

            }

        }
    );



/* =====================================================
   START WEBSITE
===================================================== */

displayTasks();

updateProgress();
