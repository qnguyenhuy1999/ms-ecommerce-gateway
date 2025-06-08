import cors from "cors";
import express from "express";
import helmet from "helmet";
import { config, corsOptions } from "./config";
import router from "./routes";

const app = express();
const port = config.port;

// Set security HTTP headers
app.use(helmet()); // Add Helmet middleware
app.use(cors(corsOptions)); // Enable CORS

app.use("", router);

app.use(express.json());

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
