try {
  x + 1;
} catch (e) {
  console.log("Error:", e.message);
} finally {
  console.log("Finally executed");
}