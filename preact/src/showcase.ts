export type Design = {
  id: string
  title: string
  description: string
  image: string
  rating: number
}

export const designs: Design[] = [
  {
    id: 'design-1',
    title: 'Hello world',
    description:
      'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Architecto voluptates suscipit animi quia exercitationem ea! Fugiat labore tempore commodi nihil molestiae fuga nemo dicta perferendis quas alias, numquam nesciunt dolore.',
    image: 'https://picsum.photos/640/320',
    rating: 0
  },
  {
    id: 'design-2',
    title: 'Second design',
    description:
      'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Architecto voluptates suscipit animi quia exercitationem ea! Fugiat labore tempore commodi nihil molestiae fuga nemo dicta perferendis quas alias, numquam nesciunt dolore.',
    image: 'https://picsum.photos/640/321',
    rating: 0
  }
]