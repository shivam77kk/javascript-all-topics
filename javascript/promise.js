const promiseExample = new Promise((res) => {
  res("Promise resolved");
});
promiseExample.then(console.log);