import "dotenv/config";
import { createApp } from "./app.js";
import { createReply } from "./service.js";

const port = Number(process.env.PORT || 3002);
createApp(createReply()).listen(port, () => console.log("Listening on port", port));
