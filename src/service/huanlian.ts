import { postData } from "../utils/api";

export const checkIn = () => {
  return postData('/huanlian/check_in/', {});
}