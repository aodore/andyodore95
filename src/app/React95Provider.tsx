"use client";

import { ThemeProvider } from "styled-components";
import { createGlobalStyle } from "styled-components";
import { styleReset } from "react95";
// @ts-ignore - fonts import
import original from "react95/dist/themes/original";
// @ts-ignore - fonts import
import ms_sans_serif from "react95/dist/fonts/ms_sans_serif.woff2";
// @ts-ignore - fonts import
import ms_sans_serif_bold from "react95/dist/fonts/ms_sans_serif_bold.woff2";

const GlobalStyles = createGlobalStyle`
  ${styleReset}
  @font-face {
    font-family: 'ms_sans_serif';
    src: url('${ms_sans_serif}') format('woff2');
    font-weight: 400;
    font-style: normal;
  }
  @font-face {
    font-family: 'ms_sans_serif';
    src: url('${ms_sans_serif_bold}') format('woff2');
    font-weight: bold;
    font-style: normal;
  }
  body, html {
    font-family: 'ms_sans_serif', sans-serif;
    margin: 0;
    padding: 0;
  }
  * {
    box-sizing: border-box;
  }
`;

export function React95Provider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GlobalStyles />
      <ThemeProvider theme={original}>{children}</ThemeProvider>
    </>
  );
}
