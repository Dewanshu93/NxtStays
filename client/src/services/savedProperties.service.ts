import API from "./api"; 

export const saveProperty = async (propertyId: string) => {
  const response = await API.post(`/saved-properties/${propertyId}`);
  return response.data;
};

export const toggleSavedProperty = async (propertyId: string) => {
  const response = await API.post(`/saved-properties/toggle/${propertyId}`);
  return response.data;
};

export const getSavedProperties = async () => {
  const response = await API.get("/saved-properties");
  return response.data;
};

export const removeSavedProperty = async (propertyId: string) => {
  const response = await API.delete(`/saved-properties/${propertyId}`);
  return response.data;
};