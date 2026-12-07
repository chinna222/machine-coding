import { lazy } from 'react'

// One entry per machine coding question.
export const questions = [
  {
    path: 'undo-redo',
    title: 'Undo / Redo',
    Component: lazy(() => import('./components/undo-redo/UndoRedo.jsx')),
  },
  {
    path: 'dashboard',
    title: 'Dashboard',
    Component: lazy(() => import('./components/dashboard/dashboard.jsx')),
  },
  {
    path: 'file-explorer',
    title: 'File Explorer',
    Component: lazy(() => import('./components/file-explorer/FileExplorer.jsx')),
  },
  {
    path: 'stylenest',
    title: 'StyleNest',
    Component: lazy(() => import('./components/stylenest/StyleNest.jsx')),
  },
  {
    path: 'autocomplete',
    title: 'AutoComplete',
    Component: lazy(() => import('../AutoComplete/AutoComplete.jsx')),
  },
  {
    path: 'modal',
    title: 'Modal',
    Component: lazy(() => import('../Modal/ModalContainer.jsx')),
  },
  {
    path: 'nested-comments',
    title: 'Nested Comments',
    Component: lazy(() => import('../NestedComments/CommentContainer.jsx')),
  },
]
