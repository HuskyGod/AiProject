import { createNavigationContainerRef } from "@react-navigation/native";
import { getItem } from "./storage";
import { Modal } from "@ant-design/react-native";
import { i18n } from "./i18";

const navigation = createNavigationContainerRef();

export async function needLoading (cb: () => void) {
  const token = await getItem('token');
  if (!token) {
    Modal.alert(i18n.t("common.hint"), i18n.t("toast.needLogin"), [
      { text: i18n.t("toast.no"), style: 'cancel' },
      { text: i18n.t("toast.to"), onPress: async () => {
        navigation.navigate('Login');
      } },
    ])
    return false;
  }
  cb()
}

export default navigation;