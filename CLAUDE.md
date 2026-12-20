# Continuidade entre sessões

Responder em português do Brasil. Consultar MUDANCAS.md e README.md antes de editar. Registrar cada alteração, testes e limitações, com a versão mais recente no topo. Não remover recursos existentes ao otimizar.

- Escopo escolhido pelo autor em 20/12/2026. Usar 2D e 2.5D. O mapa é a mesma superfície nos dois modos. A câmera nunca altera a posição gravada do token. Sempre usar 1,5 m por casa e diagonais alternadas.
- src/model.ts contém a geometria, dados de demonstração, turnos e câmera. src/board.ts renderiza o Canvas e trata ponteiros. src/main.ts controla painéis, edição, histórico e eventos de rede. src/save.ts controla IndexedDB e importação.
- O servidor em server.mjs é separado do Vite. Sempre compilar antes de testar com npm start. Ele associa links temporários a peças. O mestre é a autoridade da cena. Manter o token autorizado no servidor e desconsiderar o identificador enviado pelo jogador. Não enviar notas privadas nem credenciais. As salas atuais não têm autenticação de conta e expiram ao desconectar o mestre.
- Arquivos de mesa de ambos os aplicativos usam t igual a ficha-almas-impuras, com ficha.f, ou um dicionário fichas. Preservar os arquivos originais. Não importar notas do mestre. O adaptador atual copia somente os campos básicos.
- standalone.mjs lê dist depois da compilação e produz o HTML portátil. Não versionar dist ou node_modules. Nunca gravar links de convidado ativos nos exemplos.
- Sem alterações nos repositórios da Ficha, Owlbear e Bestiário nesta etapa. Para retomar, consultar o roteiro no fim de MUDANCAS.md.
