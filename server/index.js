import express from "express";
import cors from "cors";

const app = express();
 
app.use(cors(
  {
    origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
  ],
    credentials: true,
  }),
);

app.use(express.json());
app.get("/api/message", (req, res) => {
  res.json({ message: "Hello KIRTI!" })
});

const PORT = 3000
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`)
});