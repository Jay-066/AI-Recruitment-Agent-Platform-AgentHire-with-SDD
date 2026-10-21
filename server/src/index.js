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

    if (env.SEED_DEMO_DATA) {
      // Goes through the real API so the demo data is produced by the agent pipeline.
      const { seedDemo } = require("../scripts/seed-demo");
      seedDemo({ apiUrl: `http://127.0.0.1:${env.PORT}` }).catch((error) => {
        // eslint-disable-next-line no-console
        console.error("Demo data seeding failed:", error.message);
      });
    }
  });
}

bootstrap().catch((error) => {
  // eslint-disable-next-line no-console
  console.error("Failed to start server", error);
  process.exit(1);
});
