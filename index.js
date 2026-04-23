
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors"; // 1. Import CORS
import connectMongodb from "./dbConnect/mongoose.connect.js";
import userRoutes from "./src/routes/user.route.js";
import hirerRoutes from "./src/routes/hirer.route.js";
import seekerRoutes from "./src/routes/seeker.route.js";


import {
  checkforAuthentication,
  checkforAuthorization
} from "./src/middlewares/authCheck.middleware.js";

await connectMongodb();

const port = 8080;
const app = express();

// --- CRITICAL ORDER START ---

// 1. Enable CORS for Hoppscotch/Frontend access
app.use(cors({
  origin: true, // Allow all origins (for any frontend)
  credentials: true // If cookies/credentials are used
}));

// 2. Parse JSON (Must be before Auth)
app.use(express.json());

// 3. Parse URL Encoded
app.use(express.urlencoded({ extended: true }));

// 4. Parse Cookies
app.use(cookieParser());

// app.use((req, res, next) => {
//   console.log("--- Header Check ---");
//   console.log("Raw Cookie Header:", req.headers.cookie); // What the browser actually sent
//   console.log("Parsed Cookies:", req.cookies);           // What cookie-parser created
//   next();
// });

// // 5. Debugging Log (Now req.body should exist)
// app.use((req, res, next) => {
//   console.log("Method:", req.method, " | Path:", req.path);
//   console.log("Raw Body:", req.body); 
//   next();
// });

// 6. Run Auth (Now it has access to parsed body/cookies)
app.use(checkforAuthentication);

// --- CRITICAL ORDER END ---

app.use("/user", 
  userRoutes
);

app.use("/hirer",
  checkforAuthorization(["hirer"]),
  hirerRoutes
);

app.use("/seeker",
  checkforAuthorization(["seeker"]),
  seekerRoutes
);

app.listen(port, () => console.log(`backend is live on http://localhost:${port}`));