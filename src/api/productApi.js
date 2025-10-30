const BASE_URL = "https://dummyjson.com/products";

export async function fetchProducts(limit = 10, skip = 0, search = "") {
  const url = search
    ? `${BASE_URL}/search?q=${search}&limit=${limit}&skip=${skip}`
    : `${BASE_URL}?limit=${limit}&skip=${skip}`;
  const res = await fetch(url);
  const data = await res.json();
  return data.products || [];
}
