# Site Polo Frio

Site institucional estático em React + Vite, preparado para GitHub Pages.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```

O resultado fica em `dist/` e usa caminhos relativos, portanto pode ser publicado em qualquer repositório do GitHub Pages.

## Catálogo público

O catálogo é consumido de:

```text
https://polofriorefrigeracao.online/api/public/catalog/polo-frio
```

A API principal deve permitir a origem do GitHub Pages com a variável de ambiente:

```dotenv
CORS_ORIGINS=https://will2023a.github.io
```

## Avaliações do Google

O site consome `GET /api/public/google-reviews`. A chave da Google Places API fica somente na API Polo Frio, nunca no GitHub Pages. Para ativar a rota, configure na VPS:

```dotenv
GOOGLE_PLACES_API_KEY=sua_chave_restrita
GOOGLE_PLACES_PLACE_ID=seu_place_id
```

Restrinja a chave no Google Cloud à **Places API (New)** e ao IP público da VPS. A rota mantém as respostas em cache por 15 minutos e retorna apenas nota, total e comentários necessários ao site.

## Foto da equipe

Adicione o arquivo original da equipe em:

```text
public/equipe-polo-frio.jpg
```

Use uma foto horizontal com pelo menos 1200 pixels de largura.

## Publicação no GitHub Pages

O workflow `.github/workflows/deploy-pages.yml` publica automaticamente todo push para a branch `main`.

Depois de criar o repositório no GitHub, conecte-o e envie o projeto:

```bash
git remote add origin git@github.com:will2023a/site-polofrio.git
git push -u origin main
```

No GitHub, abra **Settings → Pages** e selecione **GitHub Actions** como fonte de publicação.
