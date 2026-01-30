setTimeout(() => console.log("Timeout"), 1000);

let interval = setInterval(() => console.log("Interval"), 2000);
setTimeout(() => clearInterval(interval), 6000);