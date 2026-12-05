# Chess Coach

Site estático para analisar partidas PGN com Stockfish no navegador.

## Publicar no GitHub Pages

1. Crie um repositório público chamado `chess-coach`.
2. Envie **todo o conteúdo desta pasta** para a branch `main` (incluindo `.github`).
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **GitHub Actions**.
5. Abra a aba **Actions** e aguarde o fluxo `Deploy Chess Coach to GitHub Pages` terminar.
6. O GitHub mostrará o endereço público do site na configuração de Pages.

O workflow instala as dependências, copia os arquivos do Stockfish 19 Lite single-threaded para `public/vendor` e gera o site. Não é necessário configurar servidor próprio.

## Executar localmente

Requer Node.js 22 ou superior:

```bash
npm install
npm run dev
```

## Observações

- O motor roda localmente no navegador; a primeira análise baixa cerca de 1,7 MB do Stockfish Lite.
- O modo single-threaded evita exigir cabeçalhos especiais de isolamento entre origens e é adequado para hospedagem estática.
- As classificações de lance são heurísticas deste protótipo, não equivalem às classificações oficiais do Chess.com.
- Stockfish.js é distribuído sob GPL-3.0; chess.js sob BSD-2-Clause. Consulte os projetos originais para os textos integrais das licenças.
