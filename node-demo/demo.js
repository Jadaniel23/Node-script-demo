// ==========================================
// Subtask 3.1: Import the File System Module
// ==========================================
// 'fs' is a built-in Node module, so we don't even need to use npm install!
const fs = require('fs');

// ==========================================
// Subtask 3.2: Define Content and Write File
// ==========================================
// The text we want to save into our new file
const myText = "Order up! Serving the best hot pares and garlic rice for the late-night shift.";

// fs.writeFile takes 3 things: the file name, the data, and a callback function
fs.writeFile('message.txt', myText, (err) => {
    if (err) {
        console.error("❌ Error writing file:", err);
    } else {
        console.log("✅ File saved successfully! Check your folder.");
    }
});