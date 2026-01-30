function fetchData(cb) {
  setTimeout(() => cb("Data received"), 1000);
}
fetchData(console.log);
