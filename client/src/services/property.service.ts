import API from "./api";

export const getProperties = async () => {
  const response = await API.get("/properties");
  return response.data;
};