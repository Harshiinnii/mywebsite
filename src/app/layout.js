"use client";



import { Provider } from "react-redux";
import { store } from "../store/store";
import Responsiveheader from "./components/Responsiveheader";
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Provider store={store}>
          <Responsiveheader/>
          {children}
          </Provider>
      </body>
    </html>
  );
}
