import API from "./api";

export const getProperties = async (
  officeLat: number | null,
  officeLng: number | null
) => {
  console.log("fething properties");
  const response = await API.get("/properties", {
    params: {
      officeLat,
      officeLng,
    },
  });
  console.log(response.data)
  return response.data;
};