import { loadData } from "./api.js";
export const getProjects = () => loadData("../../data/projects.json", "/projects");
export async function getProjectById(id) {
  return (await getProjects()).find(project => String(project.id) === String(id)) || null;
}
export async function getProjectsByCategory(category) {
  const projects = await getProjects();
  return category === "all" ? projects : projects.filter(project => project.category === category);
}
