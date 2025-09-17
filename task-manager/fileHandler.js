// fileHandler.js
const fs = require('fs');

function saveTasks(filePath, tasks) {
    try {
        const tasksString = JSON.stringify(tasks, null, 2);
        fs.writeFileSync(filePath, tasksString);
        console.log('Tasks saved successfully!');
    } catch (error) {
        console.error('Error saving tasks:', error.message);
    }
}

function loadTasks(filePath) {
    try {
        if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, 'utf8');
            return JSON.parse(data);
        } else {
            return [];
        }
    } catch (error) {
        console.error('Error loading tasks:', error.message);
        return [];
    }
}

module.exports = {
    saveTasks,
    loadTasks
};