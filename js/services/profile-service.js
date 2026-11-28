import { loadData } from "./api.js";
export const getProfile = () => loadData("../../data/profile.json", "/profile");
