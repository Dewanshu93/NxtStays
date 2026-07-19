import API from "./api";

export const getProperties = async (
  officeLat: number | null,
  officeLng: number | null,
  city?: string | null,
  budget?: string | null,
  type?: string | null
) => {
  console.log("fetching properties");
  const response = await API.get("/properties", {
    params: {
      officeLat,
      officeLng,
      ...(city && { city }),
      ...(budget && { budget }),
      ...(type && { type }),
    },
  });
  console.log(response.data)
  return response.data;
};