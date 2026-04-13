import axios from "axios";

export default axios.create({
  baseURL: "http://react.test/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});
