
# MERN App

Minimal MERN app where Express serves the React production build.

Project layout

```
/project
  /client         # React app (Create React App or Vite build output in client/build)
  server.js       # Express + Mongoose server (root)
  package.json    # root package.json (build + start + postinstall)
  .env.example    # local env example (DO NOT commit .env with secrets)
```

Local testing

1. Copy `.env.example` to `.env` and fill `MONGO_URI` with your Atlas connection string.
2. From project root (PowerShell):

```powershell
cd project
npm install
npm run client-install
cd client
npm install
cd ..
npm run client-build   # optional, postinstall also builds on deployment
npm start
# then open http://localhost:3000 and http://localhost:3000/api/ping
```

Azure deployment (summary)

- Ensure `MONGO_URI` is set in Azure Web App settings (do NOT store in repo).
- Root `package.json` contains `postinstall` which installs and builds the client during `npm install` on Azure.
- Use Azure CLI to create resource group, plan and webapp, then set app settings:

```powershell
az group create -n rg-mern-demo -l eastus
az appservice plan create -n plan-mern-demo -g rg-mern-demo --sku B1 --is-linux
az webapp create -n my-mern-app-xyz -g rg-mern-demo -p plan-mern-demo --runtime "NODE|18-lts"
az webapp config appsettings set -g rg-mern-demo -n my-mern-app-xyz --settings MONGO_URI="<your-connection-string>" NODE_ENV=production
```

Deployment options

- Local Git: `az webapp deployment source config-local-git` then `git push azure main`.
- GitHub: Use Deployment Center to connect GitHub and enable GitHub Actions.

Troubleshooting

- If site is blank, confirm `client/build` exists after deployment and `server.js` serves that folder.
- Check `az webapp log tail` for runtime logs and errors.

