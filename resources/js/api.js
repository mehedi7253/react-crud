import axios from "axios";

export default axios.create({
  baseURL: "http://react-crud.test/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});
