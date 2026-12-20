# Almas Impuras · Mesa Virtual

Primeira versão jogável, 0.1.0 Alpha. A mesma mesa tem vista de cima em 2D e vista inclinada em 2.5D. Em ambas, cada casa mede 1,5 m.

![Mesa do Santuário Perdido em 2D](docs/mesa.webp)

[Ver a cena em 2.5D](docs/mesa-25.webp) · [Histórico de desenvolvimento](MUDANCAS.md)

## Primeira partida

1. Abra o **Santuário Perdido**. Toque no nome do cenário para trocar o mapa e ajustar a grade. Os quatro atalhos da parte inferior esquerda mudam o zoom, centralizam a câmera e enquadram o mapa.
2. Arraste um token para mover ou toque nele para editar o retrato, aro, tamanho, PV, PM e iniciativa. O mestre pode desfazer ações com Ctrl+Z.
3. Em **Adicionar token → Importar Ficha ou Bestiário**, escolha um JSON de mesa de Almas Impuras. A cópia inclui nome, retrato disponível, PV e PM. A ficha de origem fica intacta. Informe o resultado da iniciativa na edição do token.
4. Use as setas da iniciativa para mudar de turno. Um toque na linha de um personagem centraliza a câmera nele.
5. Troque entre **2D** e **2.5D** na parte inferior. A câmera e a grade de cada pessoa são independentes. No celular, faça pinça para aproximar e afastar. Arraste o chão para explorar a cena.

| Tecla | Ação |
|---|---|
| V ou Esc | Selecionar e mover |
| H | Arrastar a câmera até sobre um token |
| R | Medir enquanto arrasta. As diagonais alternam 1,5 m e 3 m |
| D | Desenhar |
| P | Sinalizar um ponto para o grupo |
| G | Mostrar ou esconder a grade |
| F | Tela cheia, quando disponível |

A última cena do mestre fica no navegador. Use **Exportar cena** antes de trocar de navegador, dispositivo ou endereço. A cena exportada inclui também imagens personalizadas e os dados das peças.

## Usar no computador

Use Node.js 24 com npm. Na raiz do projeto, execute

```sh
npm ci
npm run offline
npm start
```

Abra http://localhost:3000. A compilação também produz `dist/Almas-Impuras-VTT.html` para uso local em navegadores com suporte a arquivos HTML. Abra esse arquivo para jogar sem servidor. Os convites precisam do servidor.

## Sala temporária

Em **Convidar → Abrir sala**, escolha uma peça ou o modo observador, gere o link e entregue-o à pessoa correspondente. Todos os convidados verão o mapa e os atributos de todas as peças. Apenas o mestre edita a cena. O link de uma peça permite movimentá-la. Não exponha informações secretas nem publique links de jogadores. Encerrar a sala ou perder a conexão do mestre invalida os convites.

Use um servidor Node acessível por todos, com HTTPS e WebSocket no caminho `/mesa` para jogar pela internet. Um endereço localhost funciona apenas na própria máquina. A prévia pessoal do ambiente de desenvolvimento é restrita ao titular. A hospedagem estática sozinha só permite a mesa local. Esta versão de testes usa convites temporários, sem contas, retomada de salas ou armazenamento remoto. Ainda precisa de revisão para hospedagem pública permanente.

## Desenvolvimento

- `npm run dev` inicia o Vite para trabalhar na interface local.
- `npm run build` verifica o TypeScript e monta a versão web. `npm start` serve a compilação e abre o canal das salas. A porta padrão é 3000 e pode ser definida com PORT.
- `npm test` verifica medição, projeções e turnos.
- Depois de `npm run offline` e com o servidor aberto, rode `python teste/mesa.py` e `python teste/portatil.py`. Usam Playwright para Python e o Chromium em /usr/bin/chromium. `python teste/visual.py` gera capturas no diretório acima do projeto.
- Mapa e retratos de demonstração criados para esta mesa. Fontes Cinzel, Montserrat e Marcellus do acervo do projeto. Licenças em `public/fontes` e `public/lucide-LICENSE.txt`.
