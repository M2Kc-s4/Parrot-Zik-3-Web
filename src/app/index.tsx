import { createRoot } from "react-dom/client";
import { App } from "./app";
import './index.css'

const elem = document.getElementById("root")!;
const app = <App />

createRoot(elem).render(app)
