// Liga o servidor. Pare com Ctrl+C.
import { criarServidor } from "./servidor.mjs";

const servidor = criarServidor();
servidor.on("error", (erro) => {
  console.error(erro.code === "EADDRINUSE" ? "Essa porta já está em uso. Tente outra: PORT=3001 node exemplo/principal.mjs" : erro);
  process.exitCode = 1;
});
servidor.listen(Number(process.env.PORT ?? 3000), "127.0.0.1", () => console.log(`Abra http://127.0.0.1:${servidor.address().port}`));
