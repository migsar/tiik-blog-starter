export const decapConfig = {
  localBackend: true,
  backend: {
    name: "proxy",
    proxy_url: "http://localhost:8081/api/v1",
  },
  load_config_file: false,
  media_folder: "/src/assets/images/uploads",
  collections: [
    {
      name: "posts",
      label: "Posts",
      folder: "src/data/blog",
      create: true,
      slug: "{{slug}}",
      fields: [
        { label: "Title", name: "title", widget: "string" },
        { label: "Author", name: "author", widget: "string" },
        { label: "Created", name: "created", widget: "datetime" },
        { label: "Cover Image", name: "coverImage", widget: "image", required: false },
        { label: "Cover Alt", name: "coverAlt", widget: "string", required: false },
        { label: "Description", name: "description", widget: "string", required: false },
        { label: "Tags", name: "tags", widget: "list", required: false },
        { label: "Body", name: "body", widget: "markdown" },
      ],
    },
  ],
};
