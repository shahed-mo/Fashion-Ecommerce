// src/Component/Authntication/firbase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD56qPD_tlZ-VDPY-I99_2qY7HFiMi295c",
  authDomain: "ecommerceapp-d6fc5.firebaseapp.com",
  projectId: "ecommerceapp-d6fc5",
  storageBucket: "ecommerceapp-d6fc5.firebasestorage.app",
  messagingSenderId: "1018765255965",
  appId: "1:1018765255965:web:a932860c041d1f75152df4",
  measurementId: "G-M9JP09GPLR"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);