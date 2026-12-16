/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_UMAMI_WEBSITE_ID?: string
  readonly VITE_UMAMI_SCRIPT_HOST?: string
  readonly VITE_BRIEF_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
