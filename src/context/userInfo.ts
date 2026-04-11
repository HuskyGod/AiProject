import { createContext } from "react";
import { User } from "../model/userInfo";
interface Props { reset: () => void, reload: () => void }

const UserContext = createContext<User & Props>({
  reset: () => {},
  reload: () => {},
})

export default UserContext