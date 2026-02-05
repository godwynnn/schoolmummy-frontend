export const customMTTheme = {
  button: {
    defaultProps: {
      color: "sky", // Default color for buttons
      // variant: "filled", // Default variant
      // size: "lg", // Default size
    },
    styles: {
      base: {
        initial: {
          className: "!rounded-full normal-case", // Custom border radius for all buttons
        },
        disabled: {
          opacity: 0.6, // Opacity for disabled state
          cursor: "not-allowed", // Cursor for disabled state
          className: "!bg-sky-200", // Background for disabled state
          color: "text-black", // Text color for disabled state
          pointerEvents: "pointer-events-none", // Prevent interactions
        },
      },
      variants: {
        filled: {
          sky: {
            background: "bg-sky-500", // Background for filled sky buttons
            color: "text-white", // Text color
            boxShadow: "shadow-none", // No shadow
            hover: "hover:bg-sky-600", // Hover background
            hoverShadow: "hover:shadow-md", // Hover shadow
          },
        },
        text: {
          sky: {
            background: "", // No background for text variant
            color: "text-sky-500", // Text color
            hover: "hover:bg-sky-50", // Hover background
            boxShadow: "shadow-none", // No shadow
          },
        },
      },
      sizes: {
        lg: {
          padding: "py-3 px-6", // Padding for large buttons
          fontSize: "text-lg", // Font size for large buttons
        },
      },
    },
  },
};
