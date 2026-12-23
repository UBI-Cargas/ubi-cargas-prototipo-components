// Prepara a versão de /design-system. O Cloudflare Pages serve design-system.html nesse endereço.
// npm run build:prototipo -- ../ubi-cargas-prototipo   copia direto para o repositório do protótipo.
import { cpSync, existsSync, renameSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'dist-prototipo';
renameSync(join(OUT, 'index.html'), join(OUT, 'design-system.html'));
const alvo = process.argv[2];
if (!alvo) console.log(`${OUT} pronto: copie o conteúdo para a raiz do protótipo`);
else {
  if (!existsSync(join(alvo, 'scripts/build-homologacao.py'))) throw new Error(`${alvo} não parece o repositório do protótipo`);
  // Os nomes em design-system-assets mudam a cada versão, por isso a pasta é refeita.
  for (const pasta of ['design-system-assets', 'marca', 'exemplos']) rmSync(join(alvo, pasta), { recursive: true, force: true });
  cpSync(OUT, alvo, { recursive: true });
  console.log(`/design-system atualizado em ${alvo}`);
}
