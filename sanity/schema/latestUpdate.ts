// Place this in your Studio repo (e.g., /schemas/latestUpdate.ts) and include it in schema types.
import { defineField, defineType } from "sanity"

export default defineType({
  name: "latestUpdate",
  title: "Latest Update",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required().min(3).max(120),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required().min(10),
    }),
    defineField({
      name: "link",
      title: "Link",
      type: "url",
      validation: (Rule) =>
        Rule.uri({
          scheme: ["http", "https"],
          allowRelative: false,
        }),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "link" },
  },
})
