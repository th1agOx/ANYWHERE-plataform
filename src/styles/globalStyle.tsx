import { createGlobalStyle } from "styled-components"; 

const GlobalStyle = createGlobalStyle`
    ::before, *::after {
        box-sizing: border-box;
    }
    
    body {
         margin: 0;
          padding: 0;
          font-family: 'Poppins', sans-serif;
          line-height: 1.5;
        -webkit-font-smoothing: antialiased;
        min-height: 100vh;
    }

    html, #root{
        height: 100%;
    }

    a {
        text-decoration: none;
        color: inherit;
    }
    
    button {
        cursor: pointer;
        border: none;
        background: none;
    }
`;

export default GlobalStyle; 