import { StyleSheetCreate } from "../../utils/responsive_utils";

const styles = StyleSheetCreate({
  container: {
    width: '100%',
    height: '100%',
    flex: 1,
  },
  image: {
    width: 193,
    height: 161
  },
  text: {
    fontSize: 28,
    color: '#999999',
    lineHeight: 40,
    marginTop: 20
  }
})

export default styles
