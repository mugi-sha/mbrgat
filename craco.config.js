module.exports = {
  style: {
    postcss: {
      mode: 'extends',
      plugins: (plugins) => [require('tailwindcss'), ...plugins],
    },
  },
};
