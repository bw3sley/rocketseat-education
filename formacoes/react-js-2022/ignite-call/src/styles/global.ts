import { globalCss } from '@ignite-ui/react'

export const globalStyles = globalCss({
  '*, *::after, *::before': {
    margin: '0',
    padding: '0',
    boxSizing: 'border-box',
  },

  'html, body': {
    backgroundColor: '$gray900',
    color: '$gray100',

    '-webkit-font-smoothing': 'antialiased',
  },
})
