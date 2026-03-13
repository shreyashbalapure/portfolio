const fs = require('fs');
const pdf = require('pdf-parse');

let dataBuffer = fs.readFileSync('./ShreyashBalapure0601.pdf');

pdf(dataBuffer).then(function(data) {
    fs.writeFileSync('./resume_parsed.txt', data.text);
    console.log("Parsed OK!");
}).catch(err => {
    console.error("Error reading PDF:", err);
});
