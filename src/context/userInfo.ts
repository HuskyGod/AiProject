import { createContext } from "react";
import { User } from "../model/userInfo";

const UserContext = createContext<User>({})

export default UserContext