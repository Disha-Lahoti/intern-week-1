const app = require("./app");

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Employee API running at http://localhost:${PORT}`);
});
