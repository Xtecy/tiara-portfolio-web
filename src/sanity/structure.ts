import type { StructureResolver } from 'sanity/structure'

const SINGLETON_TYPES = new Set(['profile'])

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Profile & Site Settings')
        .id('profile')
        .child(
          S.document()
            .schemaType('profile')
            .documentId('profile')
            .title('Profile & Site Settings')
        ),
      S.divider(),
      S.documentTypeListItem('project').title('Projects'),
      ...S.documentTypeListItems().filter((listItem) => {
        const id = listItem.getId()
        return Boolean(id && !SINGLETON_TYPES.has(id) && id !== 'project')
      }),
    ])
