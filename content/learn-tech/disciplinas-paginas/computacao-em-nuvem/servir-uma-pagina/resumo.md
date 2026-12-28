# Servir uma página

— Chega de serviço pronto — disse a Luzia. — Quero ver a página saindo da máquina, uma vez na vida.

Ligou uma máquina Linux pequena, entrou pelo terminal e instalou o Apache. Pôs a página no lugar. No navegador, apareceu: *Forbidden*, proibido.

O Biribinha espiou por cima do ombro.

— A porta do camarim está aberta. Mas a do corredor, você trancou.

**Para quem é.** Para quem já usou o terminal e quer entender o que um servidor web faz. **Para ir mais fundo:** [Quem pode o quê](/disciplinas/sistemas-operacionais-if/quem-pode-o-que), com as permissões do Linux; [Do clique à resposta](/disciplinas/desenvolvimento-web-ads/do-clique-a-resposta), sobre o pedido que chega; e o programa [Fundamentos de Back-end](https://learn-tech-pied.vercel.app/program/backend/301).

## A ideia central: do endereço ao arquivo

Um **servidor web** é um programa que fica esperando pedidos, acha o que foi pedido e devolve. Para uma página parada, são três perguntas:

| Pergunta | Quem responde | Se der errado |
|---|---|---|
| de qual site é este pedido? | o nome que veio no pedido | mostra o site errado |
| que arquivo é? | a pasta do site + o caminho | **404**, não achei |
| o programa pode ler? | as permissões, na pasta e em **todo o caminho** | **403**, proibido |

No Apache, a pasta do site se chama [`DocumentRoot`](https://httpd.apache.org/docs/2.4/getting-started.html). E uma máquina só pode servir vários sites: ele escolhe pelo [nome no pedido](https://httpd.apache.org/docs/2.4/vhosts/name-based.html).

## Exemplo completo: seguir um pedido

Aqui está um servidor de brinquedo, com as três perguntas. O programa do servidor roda com uma conta própria, sem poderes, que não é a da Luzia nem do grupo dela. Vale para ele a **última** trinca de cada permissão.

```js
const sites = { 'circo.test': '/srv/circo', 'escola.test': '/srv/escola' };
const disco = {                              // permissões em octal
  '/srv': 0o755, '/srv/circo': 0o755, '/srv/circo/index.html': 0o644,
  '/srv/circo/fotos': 0o750, '/srv/circo/fotos/leao.jpg': 0o644,
  '/srv/escola': 0o755, '/srv/escola/index.html': 0o600,
};
const LER = 4, ENTRAR = 1;
function atender(site, caminho) {
  const pasta = sites[site] ?? sites['circo.test'];           // nome desconhecido: o primeiro
  const arquivo = pasta + (caminho === '/' ? '/index.html' : caminho);
  const partes = arquivo.split('/').slice(1);
  let aqui = '';
  for (const [i, parte] of partes.entries()) {
    aqui += '/' + parte;
    if (!(aqui in disco)) return `404: não existe ${aqui}`;
    const falta = i < partes.length - 1 ? ENTRAR : LER;
    if (!(disco[aqui] & falta)) return `403: falta ${falta === LER ? 'ler' : 'entrar em'} ${aqui}`;
  }
  return `200: ${arquivo}`;
}
console.log(atender('circo.test', '/'));
console.log(atender('circo.test', '/fotos/leao.jpg'));
console.log(atender('circo.test', '/preco.html'));
console.log(atender('escola.test', '/'));
console.log(atender('outro.test', '/'));
```
```tela
200: /srv/circo/index.html
403: falta entrar em /srv/circo/fotos
404: não existe /srv/circo/preco.html
403: falta ler /srv/escola/index.html
200: /srv/circo/index.html
```

A foto do leão pode ser lida por todos. A **pasta** das fotos, não deixa entrar. É a porta do corredor. O conserto é dar a passagem na pasta, e não abrir tudo com `777`.

### No servidor de verdade

Os blocos abaixo **não foram executados aqui**: pedem uma máquina Linux com permissão de administrador. Os nomes são os do Debian e do Ubuntu; em outras distribuições, mudam.

> Primeiro, instalar, criar a pasta e um grupo para quem edita. Os editores gravam; o servidor só lê.

```text
sudo apt update
sudo apt install apache2
sudo groupadd editores
sudo usermod -aG editores luzia
sudo mkdir -p /srv/circo
sudo chown luzia:editores /srv/circo
sudo chmod 2775 /srv/circo
echo '<h1>Circo Estrela</h1>' | sudo -u luzia tee /srv/circo/index.html
```

O 775 deixa o grupo gravar, e o servidor continua só lendo. O 2 na frente faz os arquivos novos nascerem com o grupo `editores`. Para um editor mudar o arquivo de outro, o **arquivo** também precisa de gravação para o grupo (664).

O `-a` de `usermod -aG` quer dizer **acrescentar**. Sem ele, a Luzia sai de todos os outros grupos, e pode perder o direito de administrar a máquina. A troca de grupo vale a partir da próxima entrada.

> Depois, a configuração do site, em `/etc/apache2/sites-available/circo.conf`.

```text
<VirtualHost *:80>
    ServerName circo.test
    DocumentRoot /srv/circo
    <Directory /srv/circo>
        Options -Indexes
        Require all granted
    </Directory>
    ErrorLog ${APACHE_LOG_DIR}/circo-erros.log
</VirtualHost>
```

`Options -Indexes` impede que uma pasta sem página mostre a lista dos arquivos. `Require all granted` libera a pasta **no Apache**. As permissões do Linux são outra conferência, e as duas precisam dizer sim.

> Por fim, ligar o site, **testar a configuração** e recarregar.

```text
sudo a2ensite circo
sudo apache2ctl configtest
sudo systemctl reload apache2
curl -I -H "Host: circo.test" http://localhost/
```

O `curl` pede só o cabeçalho e diz o nome do site, sem depender do endereço na internet. Um `200` fecha o teste.

O brinquedo mostra o circo quando não conhece o nome. No Debian, o primeiro site costuma ser o de exemplo, que já vem ligado (`000-default`).

Alugou a máquina só para este teste? Apague a máquina **e o disco** no fim ([capítulo 6](/disciplinas/computacao-em-nuvem/a-conta-do-fim-do-mes)).

## Passo a passo: "proibido" ou "não achei"

1. Leia o número: 404 é caminho; 403 é permissão ou regra.
2. No 403, abra as últimas linhas do registro de erros. O 404 costuma ficar só no registro de **acessos**.
3. 404: junte `DocumentRoot` e o caminho. O arquivo existe, com as mesmas maiúsculas?
4. 403: confira cada pasta desde a raiz. `namei -l /srv/circo/fotos/leao.jpg` mostra todas de uma vez.
5. Permissões certas? Veja se a pasta tem `index.html` e, depois, a regra `Require`.
6. Mude **uma** coisa, teste a configuração e recarregue.
7. Antes de abrir ao público, ponha **HTTPS** e feche as portas que não usa.

## Para fazer hoje

- [ ] Abra as ferramentas do navegador num site qualquer, na aba de rede, e ache um número 200 e um 404.
