import useFetch from "./useFetch";

export default function useFetchUsers() {
  return useFetch("https://jsonplaceholder.typicode.com/users");
}