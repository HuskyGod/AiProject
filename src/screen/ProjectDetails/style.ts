import { StyleSheetCreate } from "../../utils/responsive_utils";

const styles = StyleSheetCreate({
  container: {
    height: '100%',
  },
  contentBox: {
    flex: 1,
    marginHorizontal: 30,
    marginVertical: 20,
    marginBottom: 80,
    borderRadius: 20,
    overflow: 'hidden',
    width: '100%',
  },
  templateImage: {
    width: '100%',
    height: '100%',
  }
});

export default styles;