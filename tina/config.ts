import { defineConfig } from "tinacms";

export default defineConfig({
  branch: process.env.GITHUB_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || "main",
  clientId: process.env.TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },

  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public",
    },
  },

  schema: {
    collections: [
      {
        name: "proyecto",
        label: "Proyectos",
        path: "content/proyectos",
        format: "mdx",
        fields: [
          {
            type: "string",
            name: "titulo",
            label: "Título",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "descripcion",
            label: "Descripción",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "image",
            name: "imagen",
            label: "Imagen",
          },
          {
            type: "string",
            name: "url",
            label: "URL del sitio",
          },
          {
            type: "string",
            name: "tags",
            label: "Tags",
            list: true,
          },
          {
            type: "boolean",
            name: "destacado",
            label: "Destacado",
          },
          {
            type: "rich-text",
            name: "body",
            label: "Contenido",
          },
        ],
      },
      {
        name: "articulo",
        label: "Blog",
        path: "content/blog",
        format: "mdx",
        fields: [
          {
            type: "string",
            name: "titulo",
            label: "Título",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "excerpt",
            label: "Extracto",
            ui: {
              component: "textarea",
            },
          },
          {
            type: "datetime",
            name: "fecha",
            label: "Fecha",
            required: true,
          },
          {
            type: "image",
            name: "imagen",
            label: "Imagen de portada",
          },
          {
            type: "string",
            name: "tags",
            label: "Tags",
            list: true,
          },
          {
            type: "rich-text",
            name: "body",
            label: "Contenido",
          },
        ],
      },
    ],
  },
});
