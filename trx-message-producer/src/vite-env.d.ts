/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AI_API_SERVICE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
