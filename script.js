
const workoutList = document.getElementById("workoutList");
const addWorkoutBtn = document.getElementById("addWorkoutBtn");
const emptyMessage = document.getElementById("emptyMessage");

let workouts = [];

try {
    workouts = JSON.parse(localStorage.getItem("gymWorkouts")) || [];
} catch {
    workouts = [];
}

function saveWorkouts() {
    localStorage.setItem("gymWorkouts", JSON.stringify(workouts));
}

function getToday() {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    return new Date(now.getTime() - offset * 60000)
        .toISOString().split("T")[0];
}

function createWorkout() {
    return {
        id: Date.now() + Math.random(),
        date: getToday(),
        name: "Chest & Tricep",
        expanded: true,
        exercises: Array.from({ length: 15 }, () => ({
            exercise: "",
            sets: "",
            reps: "",
            weight: ""
        }))
    };
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
}

function renderWorkouts() {
    workoutList.replaceChildren();
    emptyMessage.style.display = workouts.length ? "none" : "block";

    workouts.forEach(workout => {
        const card = createElement("div", "workout-card");

        // Workout header
        const header = createElement("div", "workout-header");

        const toggle = createElement(
            "button",
            "toggle-btn",
            workout.expanded ? "−" : "+"
        );

        toggle.type = "button";

        toggle.addEventListener("click", () => {
            workout.expanded = !workout.expanded;
            saveWorkouts();
            renderWorkouts();
        });

        const info = createElement("div", "workout-info");

        const name = createElement("input");
        name.type = "text";
        name.value = workout.name;
        name.placeholder = "Workout name";

        name.addEventListener("input", () => {
            workout.name = name.value;
            saveWorkouts();
        });

        const date = createElement("input");
        date.type = "date";
        date.value = workout.date;

        date.addEventListener("change", () => {
            workout.date = date.value;
            saveWorkouts();
        });

        info.append(name, date);

        const remove = createElement("button", "delete-btn", "Delete");
        remove.type = "button";

        remove.addEventListener("click", () => {
            if (confirm("Delete this workout?")) {
                workouts = workouts.filter(w => w.id !== workout.id);
                saveWorkouts();
                renderWorkouts();
            }
        });

        header.append(toggle, info, remove);
        card.appendChild(header);

        // Exercise rows
        if (workout.expanded) {
            const table = createElement("div", "exercise-table");

            const heading = createElement("div", "table-row table-heading");

            heading.append(
                createElement("span", "", "Exercise"),
                createElement("span", "", "Sets"),
                createElement("span", "", "Reps"),
                createElement("span", "", "Weight (kg)")
            );

            table.appendChild(heading);

            workout.exercises.forEach((exercise, index) => {
                const row = createElement("div", "table-row");

                const exerciseInput = createElement("input");
                exerciseInput.type = "text";
                exerciseInput.placeholder = "Exercise";
                exerciseInput.value = exercise.exercise;

                const setsInput = createElement("input");
                setsInput.type = "number";
                setsInput.min = "0";
                setsInput.placeholder = "Sets";
                setsInput.value = exercise.sets ?? "";

                const repsInput = createElement("input");
                repsInput.type = "number";
                repsInput.min = "0";
                repsInput.placeholder = "Reps";
                repsInput.value = exercise.reps;

                const weightInput = createElement("input");
                weightInput.type = "number";
                weightInput.min = "0";
                weightInput.step = "0.5";
                weightInput.placeholder = "Kg";
                weightInput.value = exercise.weight;

                exerciseInput.addEventListener("input", () => {
                    workout.exercises[index].exercise = exerciseInput.value;
                    saveWorkouts();
                });

                setsInput.addEventListener("input", () => {
                    workout.exercises[index].sets = setsInput.value;
                    saveWorkouts();
                });

                repsInput.addEventListener("input", () => {
                    workout.exercises[index].reps = repsInput.value;
                    saveWorkouts();
                });

                weightInput.addEventListener("input", () => {
                    workout.exercises[index].weight = weightInput.value;
                    saveWorkouts();
                });

                row.append(
                    exerciseInput,
                    setsInput,
                    repsInput,
                    weightInput
                );

                table.appendChild(row);
            });

            card.appendChild(table);
        }

        workoutList.appendChild(card);
    });
}

// Add a new workout
addWorkoutBtn.addEventListener("click", () => {
    workouts.unshift(createWorkout());
    saveWorkouts();
    renderWorkouts();
});

// Display saved workouts
renderWorkouts();
