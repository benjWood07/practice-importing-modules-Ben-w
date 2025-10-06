// taskManager.js
function addTask(tasks, task) {
    tasks.push(task);
    //return tasks;
    console.log(`Task "${task}" added!`);
}

function listTasks(tasks) {
    console.log('Current Tasks:');
    if (tasks.length === 0) {
        console.log('No tasks found.');
    } else {
        tasks.forEach((task, index) => {
            console.log(`${index + 1}. ${task}`);
        });
    }
}

module.exports = {
    addTask,
    listTasks
};