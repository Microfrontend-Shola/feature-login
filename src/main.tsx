import React, { StrictMode } from "react";
import ReactDOMClient, { createRoot } from "react-dom/client";
import singleSpaReact from "single-spa-react";
import App from "./App";
import "./index.css";


const isLocalMode=import.meta.env.VITE_IS_LOCAL_MODE=='true'
console.log(isLocalMode)
let lifecycles;


if(isLocalMode){
  
  lifecycles={
    bootstrap:null,
    mount:null,
    unamount:null,
  }

  createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
}else{
  lifecycles = singleSpaReact({
    React,
    ReactDOMClient,
    rootComponent: App,
    errorBoundary(err) {
      console.log(err);
      return <div>Something happen</div>;
    },
  });
}

export const { bootstrap, mount, unmount } = lifecycles;
