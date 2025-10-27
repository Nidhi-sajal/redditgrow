export const motion = {
  section: ({ children, ...rest }) => <section {...rest}>{children}</section>,
  div: ({ children, ...rest }) => <div {...rest}>{children}</div>,
  h1: ({ children, ...rest }) => <h1 {...rest}>{children}</h1>,
  p: ({ children, ...rest }) => <p {...rest}>{children}</p>,
  button: ({ children, ...rest }) => <button {...rest}>{children}</button>,
};
