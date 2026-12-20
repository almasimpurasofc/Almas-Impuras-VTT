# Registro do VTT

## 2026-12-20 · 0.1.0 Alpha · Codex · main

- Primeira etapa funcional. Câmera 2D e 2.5D sobre o mesmo mapa, zoom ancorado, pinça, movimento em grade, retratos com aros e projeção vertical com bases e sombras. Desenho por demanda com Canvas 2D. A projeção é ortográfica e comprime a profundidade ao inclinar. Não há cenário 3D nesta versão.
- Cena inicial Santuário Perdido com cinco participantes e seis retratos disponíveis. As artes são originais para o VTT. Tema inspirado na Ficha, com marca própria de espada alada.
- Grade, tamanho do mapa, seleção de imagens, importação e exportação de cena, desfazer, persistência local e preferências de visão. Mantida a regra de 1,5 m por casa e diagonais alternadas do Owlbear. A régua e a medição durante o movimento somem ao soltar.
- Primeira parte da etapa de multiplayer. Node e ws, mestre com a cena local, link por token ou observador. A sala depende da conexão do mestre. Testes Chromium locais com três clientes, expiração de convites, movimento permitido e bloqueado, troca de turno, toque e pinça, troca do mapa e persistência.
- Importação parcial do JSON de mesa da Ficha e do Bestiário, sem escrita nas contas existentes. PV e PM editáveis, iniciativa manual e dados simples. Sem dano automático.
- Edição portátil em arquivo único. O Chromium gerenciado bloqueou a navegação file://. O teste entregou o HTML sob uma origem simulada, bloqueou recursos externos e comprovou o carregamento do mapa, a criação de peça e a exportação de cena. Validar ainda em celulares reais.
- Verificados npm test, npm run offline, teste/mesa.py, teste/visual.py e teste/portatil.py. A prévia pessoal não permite validar uma partida externa entre contas. O repositório do VTT é independente dos demais.

## Próximas etapas

1. Validar a primeira mesa com o autor, inclusive em tela pequena. Aprofundar a etapa 2 com hospedagem compartilhada, autenticação, retomada e permissões por jogador. Definir quais atributos devem ficar ocultos antes de levar fichas completas à rede.
2. Etapa 3. Sincronizar Ficha e Bestiário pelas contas, preservando permissões e dados privados. Suportar tokens animados. Hoje imagens são estáticas.
3. Etapa 4. Completar combate, condições, terreno, voo, habilidades, custos e conjuração. Consultar o livro atual antes de automatizar regras.
4. Etapa 5. Paredes, luzes, visão individual e névoa. Etapa 6 adaptada ao pedido de limitar a mesa ao 2D e 2.5D, com camadas e editor de mapas.
5. Etapas 7 e 8. Efeitos, áudio, perfis de desempenho e pacotes Android e Windows após validação.
