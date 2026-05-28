const fs = require('fs');
let c = fs.readFileSync('index.html', 'utf8');
c = c.replace('<a href="#process">Process</a>', '<a href="#process">Process</a>\n                <a href="#team">Team</a>\n                <a href="#faq">FAQ</a>');
fs.writeFileSync('index.html', c);
console.log("Nav updated");
