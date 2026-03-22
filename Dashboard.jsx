export const rolePermissions = {
  admin:  { pages: true,  posts: true,  seo: true,  code: true,  users: true,  settings: true,  media: true,  builder: true,  delete: true  },
  editor: { pages: true,  posts: true,  seo: true,  code: false, users: false, settings: false, media: true,  builder: true,  delete: false },
  author: { pages: false, posts: true,  seo: true,  code: false, users: false, settings: false, media: true,  builder: false, delete: false },
  viewer: { pages: false, posts: false, seo: false, code: false, users: false, settings: false, media: false, builder: false, delete: false },
};

export const roleLabels = {
  admin: 'מנהל ראשי',
  editor: 'עורך',
  author: 'כותב',
  viewer: 'צופה',
};
