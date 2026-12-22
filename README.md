# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## AWS Setup (S3, API Gateway + Lambda + DynamoDB, SES, Amplify)

1. **Deploy the Serverless Backend (`apps/api`)**:
   ```bash
   cd apps/api
   npm install
   sam build
   sam deploy --guided
   ```
   Copy the `ApiUrl` output from `sam deploy`.

2. **Configure Frontend (`apps/web`)**:
   Create `apps/web/.env` from `apps/web/.env.example`:
   ```env
   VITE_API_URL=https://your-api-id.execute-api.us-east-1.amazonaws.com/prod
   ```

3. **Deploy Frontend on AWS Amplify**:
   Connect this GitHub repository in AWS Amplify Console (uses root `amplify.yml`) and add `VITE_API_URL` under Amplify Environment Variables.
