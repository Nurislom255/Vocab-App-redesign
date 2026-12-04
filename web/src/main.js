// main.js - starts the Svelte app.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { mount } from "svelte";
import "./app.css";
import App from "./App.svelte";

mount(App, { target: document.getElementById("app") });
