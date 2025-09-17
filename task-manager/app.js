// app.js
const taskManager = require('./taskManager');
const fileHandler = require('./fileHandler');
const path = require('path');

const tasksFilePath = path.join(__dirname, 'tasks.json');       //define the file path for tasks

let tasks = fileHandler.loadTasks(tasksFilePath);       //load existing tasks from file
console.log('Loading existing tasks...');

console.log('\nAdding new tasks...');       //add new tasks to the list
taskManager.addTask(tasks, 'Complete Node.js project');
taskManager.addTask(tasks, 'Review error handling concepts');
taskManager.addTask(tasks, 'Practice modular programming');

console.log('\n');      //list all tasks
taskManager.listTasks(tasks);

console.log('\nSaving tasks to file...');      //save the updated task list back to the file
fileHandler.saveTasks(tasksFilePath, tasks);