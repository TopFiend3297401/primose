import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'chaletMeal',
  title: 'Chalet Meal',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Ready Meals', value: 'Ready Meals' },
          { title: 'Cheese Boards', value: 'Cheese Boards' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'serves',
      title: 'Serves',
      description: 'Example: 4 or 4–6',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price',
      description: 'Example: £28',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      category: 'category',
      price: 'price',
    },
    prepare(selection) {
      const { category, price } = selection
      return {
        ...selection,
        subtitle: `${category || 'No category'} • ${price || 'No price'}`,
      }
    },
  },
})
