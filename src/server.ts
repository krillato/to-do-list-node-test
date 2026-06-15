import { createApp } from "./app";

const PORT = Number(process.env.PORT) || 3000;

const app = createApp();
app.listen(PORT, () => {
  console.log(` Todo API running at http://localhost:${PORT}`);
  console.log(` API docs at http://localhost:${PORT}/docs`);
});
