import configureOpenAPI from "@/config/openapi";
import createApp from "@/lib/create-app";
import index from "@/routes/index";
import tasks from "@/routes/tasks";

const app = createApp();

configureOpenAPI(app);

app.route("/", index);
app.route("/v1", tasks);

export type AppType = typeof app;

export default app;
