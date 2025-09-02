// postcss.config.js

const dev = process.env.NODE_ENV !== 'production'

module.exports = {
  plugins: {
    'react-strict-dom/postcss-plugin': {
      include: ['src/**/*.{js,jsx,ts,tsx}'],
      babelConfig: {
        babelrc: false,
        parserOpts: {
          plugins: ['typescript', 'jsx'],
        },
        presets: [
          [
            'react-strict-dom/babel-preset',
            {
              debug: dev,
              dev,
              rootDir: process.cwd(),
            },
          ],
        ],
      },
    },
    autoprefixer: {},
  },
}
