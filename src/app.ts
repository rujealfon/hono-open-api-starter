import configureOpenAPI from "@/config/openapi";
import createApp from "@/lib/create-app";
import { authMiddleware } from "@/app/http/middleware/auth";
import auth from "@/routes/auth";
import tasks from "@/routes/tasks";
import profiles from "@/routes/profiles";

const app = createApp();

configureOpenAPI(app);

app.route("/v1", auth);

app.use("/v1/tasks/*", authMiddleware());
app.use("/v1/profiles/*", authMiddleware());
app.route("/v1", tasks);
app.route("/v1", profiles);

export type AppType = typeof app;

export default app;
