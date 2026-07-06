const { app } = require("./app");
const { connectDatabase } = require("./config/db");
const { env } = require("./config/env");
const { seedDefaults } = require("./services/stateStore");

async function bootstrap() {
  await connectDatabase();
  await seedDefaults();

  app.listen(env.PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on http://localhost:${env.PORT}`);
  });
}

bootstrap().catch((error) => {
  // eslint-disable-next-line no-console
  console.error("Failed to start server", error);
  process.exit(1);
});
