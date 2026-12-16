/// <reference types="vite/client" />
interface ImportMetaEnv { readonly VITE_BRAND_NAME?: string; readonly VITE_BRAND_MARK?: string; readonly VITE_GOOGLE_CLIENT_ID?: string }
interface ImportMeta { readonly env: ImportMetaEnv }
