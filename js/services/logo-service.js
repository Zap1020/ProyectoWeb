import { loadData } from "./api.js";
export const getLogo = () => loadData("../../data/logo.json", "/brand/logo");
