import { StyleSheetCreate } from "../../utils/responsive_utils";

const styles = StyleSheetCreate({
  container: {
    height: 85,
    borderBottomColor: 'rgba(132,132,132,0.5)',
    borderBottomWidth: 1,
  },
  tab: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: '100%',
    flex: 1
  },
  tabText: {
    fontSize: 26,
    color: 'rgba(153, 153, 153, 1)'
  }
});

export default styles;