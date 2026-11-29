export const INITIAL_NODES = {
  root: { id: 'root', name: 'root', type: 'folder', parentId: null, childIds: ['src', 'readme'] },
  src: { id: 'src', name: 'src', type: 'folder', parentId: 'root', childIds: ['app', 'styles'] },
  app: { id: 'app', name: 'App.jsx', type: 'file', parentId: 'src' },
  styles: { id: 'styles', name: 'styles.css', type: 'file', parentId: 'src' },
  readme: { id: 'readme', name: 'README.md', type: 'file', parentId: 'root' },
}

export const ROOT_ID = 'root'
