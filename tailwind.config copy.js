// module.exports = {
//   purge: [],
//   darkMode: false, // or 'media' or 'class'
//   theme: {
//     extend: {
//       gridTemplateRows: {
//         '[auto,auto,1fr]': 'auto auto 1fr',
//       },
//     },
//   },
//   variants: {
//     extend: {},
//   },
//   plugins: [],
// }


// const withMT = require("@material-tailwind/react/utils/withMT");


// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   // NOTE: Update this to include the paths to all of your component files.
//   content: ["./app/**/*.{js,jsx,ts,tsx}","./components/**/*.{js,jsx,ts,tsx}"],
//   presets: [require("nativewind/preset")],
//   theme: {
//     extend: {
//       fontFamily: {
//         'poppins-regular': ['Poppins_400Regular'],
//         'poppins-medium': ['Poppins_500Medium'],
//         'poppins-semibold': ['Poppins_600SemiBold'],
//         'poppins-bold': ['Poppins_700Bold'],
//         'poppins-extrabold': ['Poppins_800ExtraBold'],
//         'poppins-black': ['Poppins_900Black'],
//       },
//     },
//   },
//   plugins: [require('@tailwindcss/line-clamp'),],
// }

module.exports = withMT({
  content: ["./app/**/*.{js,jsx,ts,tsx}","./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        'poppins-regular': ['Poppins_400Regular'],
        'poppins-medium': ['Poppins_500Medium'],
        'poppins-semibold': ['Poppins_600SemiBold'],
        'poppins-bold': ['Poppins_700Bold'],
        'poppins-extrabold': ['Poppins_800ExtraBold'],
        'poppins-black': ['Poppins_900Black'],
      },
    },
  },
  plugins: [require('@tailwindcss/line-clamp'),],
});