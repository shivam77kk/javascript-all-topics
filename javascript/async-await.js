async function fakeAPI() {
  return "API Data";
}
async function getData() {
  console.log(await fakeAPI());
}
getData();