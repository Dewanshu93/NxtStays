import API from "./api";

export const getProperties = async (
  officeLat: number,
  officeLng: number
) => {
  const response = await API.get("/properties", {
    params: {
      officeLat,
      officeLng,
    },
  });

  return response.data;
};