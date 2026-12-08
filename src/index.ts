import "dotenv/config";
import Fastify from "fastify";

const app = Fastify({
  logger: true,
});

app.get("/", () => {
  return {
    message: "Hello World",
  };
});

const start = async () => {
  try {
    await app.listen({ port: Number(process.env.PORT) });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
