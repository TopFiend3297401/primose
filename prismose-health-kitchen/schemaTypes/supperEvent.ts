import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'supperEvent',
  title: 'Supper Event',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'eventDate',
      title: 'Event date',
      type: 'date',
      options: { dateFormat: 'DD/MM/YYYY' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'isUpcoming',
      title: 'Is upcoming event?',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'seats',
      title: 'Seats',
      type: 'number',
      validation: (Rule) => Rule.min(1),
      hidden: ({ document }) => document?.isUpcoming !== true,
    }),
    defineField({
      name: 'price',
      title: 'Display price',
      description: 'Example: £55 per person',
      type: 'string',
      hidden: ({ document }) => document?.isUpcoming !== true,
    }),
    defineField({
      name: 'priceId',
      title: 'Stripe Price ID',
      description: 'Required for Book Now checkout',
      type: 'string',
      hidden: ({ document }) => document?.isUpcoming !== true,
    }),
    defineField({
      name: 'menuItems',
      title: 'Menu items',
      type: 'array',
      of: [{ type: 'string' }],
      hidden: ({ document }) => document?.isUpcoming !== true,
    }),
    defineField({
      name: 'description',
      title: 'Past event description',
      type: 'text',
      rows: 4,
      hidden: ({ document }) => document?.isUpcoming === true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      eventDate: 'eventDate',
      isUpcoming: 'isUpcoming',
    },
    prepare(selection) {
      const { eventDate, isUpcoming } = selection
      return {
        ...selection,
        subtitle: `${eventDate || 'No date'} • ${isUpcoming ? 'Upcoming' : 'Past'}`,
      }
    },
  },
})
