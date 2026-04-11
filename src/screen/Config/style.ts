import { StyleSheetCreate } from "../../utils/responsive_utils";

const styles = StyleSheetCreate({
  container: {
    padding: 20
  },
  itemBox: {
    paddingVertical: 30,
    paddingHorizontal: 15,
    borderBottomColor: '#8e8e8e',
    borderBottomWidth: 1,
  },
  itemText: {
    fontSize: 30,
    color: '#FFF'
  }
})

export default styles;
