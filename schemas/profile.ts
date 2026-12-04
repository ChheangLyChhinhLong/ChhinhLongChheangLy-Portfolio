import { defineField } from "sanity";
import { BiUser } from "react-icons/bi";

const profile = {
  name: "profile",
  title: "Profile",
  type: "document",
  icon: BiUser,
  fields: [
    defineField({
      name: "fullName",
      title: "Full Name",
      type: "string",
      initialValue: "ChhinhLong ChheangLy",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      description: "In one short sentence, what do you do?",
      validation: (Rule) => Rule.required().min(40).max(80),
    }),
    defineField({
      name: "profileImage",
      title: "Profile Image",
      type: "image",
      description: "Upload a profile picture",
      options: {
        hotspot: true,
        metadata: ["lqip"], // "blurhash", "palette", etc
      },
      fields: [
        {
          name: "alt",
          title: "Alt",
          type: "string",
        },
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "shortBio",
      title: "Short Bio",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "email",
      title: "Email Address",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "array",
      description: "Manage the social profiles shown across the portfolio.",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "platform",
              title: "Platform",
              type: "string",
              options: {
                list: [
                  { title: "GitHub", value: "github" },
                  { title: "LinkedIn", value: "linkedin" },
                  { title: "Facebook", value: "facebook" },
                  { title: "Instagram", value: "instagram" },
                  { title: "YouTube", value: "youtube" },
                  { title: "TikTok", value: "tiktok" },
                  { title: "X", value: "x" },
                  { title: "Telegram", value: "telegram" },
                  { title: "Sanity", value: "sanity" },
                  { title: "Spotify", value: "spotify" },
                  { title: "Apple Music", value: "apple-music" },
                  { title: "Dev.to", value: "devto" },
                  { title: "Hashnode", value: "hashnode" },
                  { title: "Medium", value: "medium" },
                  { title: "Discord", value: "discord" },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "username",
              title: "Username or profile URL",
              type: "string",
              description: "Enter a username or the full profile URL.",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "platform",
              subtitle: "username",
            },
          },
        },
      ],
      validation: (rule) =>
        rule.custom((links) => {
          if (!Array.isArray(links)) return true;
          const platforms = links
            .map((link) =>
              typeof link === "object" && link !== null && "platform" in link
                ? link.platform
                : undefined,
            )
            .filter((platform): platform is string => typeof platform === "string");
          return new Set(platforms).size === platforms.length
            ? true
            : "Add each platform only once.";
        }),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "fullBio",
      title: "Full Bio",
      type: "blockContent",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "resumeURL",
      title: "Upload Resume",
      type: "file",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "usage",
      title: "Usage",
      type: "blockContent",
      validation: (rule) => rule.required(),
    }),
  ],
};

export default profile;
