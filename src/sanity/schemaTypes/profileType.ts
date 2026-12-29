import { defineArrayMember, defineField, defineType } from 'sanity'

export const profileType = defineType({
  name: 'profile',
  title: 'Profile',
  type: 'document',
  fields: [
    defineField({
      name: 'fullName',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'headline',
      type: 'string',
    }),
    defineField({
      name: 'shortBio',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'fullBio',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
    }),
    defineField({
      name: 'portrait',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'experience',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'experienceItem',
          title: 'Experience',
          fields: [
            defineField({
              name: 'company',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'role',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'period',
              type: 'string',
            }),
            defineField({
              name: 'description',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'attributionNote',
              type: 'string',
            }),
          ],
          preview: {
            select: {
              title: 'role',
              company: 'company',
              period: 'period',
            },
            prepare({ title, company, period }) {
              return {
                title: title || 'Role',
                subtitle: [company, period].filter(Boolean).join(' · '),
              }
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'services',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'tools',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'resumePdf',
      title: 'Resume (PDF)',
      type: 'file',
      options: {
        accept: 'application/pdf',
      },
    }),
    defineField({
      name: 'contact',
      type: 'object',
      fields: [
        defineField({
          name: 'email',
          type: 'string',
          validation: (rule) => rule.email(),
        }),
        defineField({
          name: 'phone',
          type: 'string',
        }),
        defineField({
          name: 'linkedinUrl',
          title: 'LinkedIn URL',
          type: 'url',
          validation: (rule) => rule.uri({ scheme: ['http', 'https'] }),
        }),
        defineField({
          name: 'instagramUrl',
          title: 'Instagram URL',
          type: 'url',
          validation: (rule) => rule.uri({ scheme: ['http', 'https'] }),
        }),
        defineField({
          name: 'location',
          type: 'string',
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'fullName',
      subtitle: 'headline',
      media: 'portrait',
    },
  },
})
