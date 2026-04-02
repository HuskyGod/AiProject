import { StyleSheetCreate } from "../../utils/responsive_utils";

const styles = StyleSheetCreate({
  buttonBox: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#FFF'
  },
  buttonIcon: {
    marginRight: 20
  }
})

export default styles
