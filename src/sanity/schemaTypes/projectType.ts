import { defineArrayMember, defineField, defineType } from 'sanity'

export const projectType = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      type: 'string',
      options: {
        list: [
          { title: 'Residential', value: 'residential' },
          { title: 'Retail', value: 'retail' },
          { title: 'Office', value: 'office' },
          { title: 'Hospitality', value: 'hospitality' },
          { title: 'Competition', value: 'competition' },
          { title: 'Furniture', value: 'furniture' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'affiliation',
      type: 'string',
      options: {
        list: [
          { title: 'Dekoruma', value: 'dekoruma' },
          { title: 'Bobos Design', value: 'bobos-design' },
          { title: 'Freelance', value: 'freelance' },
          { title: 'BINUS University', value: 'binus-university' },
          { title: 'Competition', value: 'competition' },
          { title: 'Personal', value: 'personal' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      type: 'string',
      initialValue: 'completed',
      options: {
        list: [
          { title: 'Completed', value: 'completed' },
          { title: 'Ongoing', value: 'ongoing' },
          { title: 'Conceptual', value: 'conceptual' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      type: 'number',
      validation: (rule) => rule.integer().min(2000).max(2100),
    }),
    defineField({
      name: 'location',
      type: 'string',
    }),
    defineField({
      name: 'areaSqm',
      title: 'Area (sqm)',
      type: 'number',
      validation: (rule) => rule.positive(),
    }),
    defineField({
      name: 'style',
      type: 'string',
    }),
    defineField({
      name: 'role',
      type: 'string',
    }),
    defineField({
      name: 'clientLabel',
      type: 'string',
      description: 'Anonymized client label (e.g. "Company A", "Mr E", "Mrs J")',
    }),
    defineField({
      name: 'award',
      type: 'string',
      description: 'Optional recognition (e.g. "Best Design Award 2024")',
    }),
    defineField({
      name: 'attributionNote',
      type: 'string',
      description:
        'Studio/employer attribution or supervision notice (e.g. "Designed during tenure at Dekoruma")',
    }),
    defineField({
      name: 'coverImage',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          validation: (rule) =>
            rule.warning('Alt text improves accessibility and SEO.'),
        }),
      ],
    }),
    defineField({
      name: 'gallery',
      type: 'array',
      of: [
        defineArrayMember({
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
            defineField({
              name: 'caption',
              type: 'string',
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'brief',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'concept',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
    }),
    defineField({
      name: 'deliverables',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'externalUrl',
      type: 'url',
      validation: (rule) => rule.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'featured',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'displayOrder',
      type: 'number',
      validation: (rule) => rule.integer(),
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'displayOrderAsc',
      by: [
        { field: 'displayOrder', direction: 'asc' },
        { field: 'year', direction: 'desc' },
      ],
    },
    {
      title: 'Year (Newest)',
      name: 'yearDesc',
      by: [{ field: 'year', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      affiliation: 'affiliation',
      year: 'year',
      media: 'coverImage',
    },
    prepare({ title, category, affiliation, year, media }) {
      const meta = [category, affiliation, year].filter(Boolean).join(' · ')
      return {
        title: title || 'Untitled Project',
        subtitle: meta || undefined,
        media,
      }
    },
  },
})
