import { StyleSheetCreate } from "../../utils/responsive_utils";

const styles = StyleSheetCreate({
  imageUpladBox: {
    flex: 1,
    width: '100%',
    // backgroundColor: 'red'
    backgroundColor: 'rgba(61, 61, 79, 1)',
    position: 'relative',
  },
  templateIconBox: {
    width: 105,
    height: 105,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderStyle: 'dashed',
  },
  templateIcon: {
    width: 105,
    height: 105,
  },
  templateImage: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
  },
  templateTitle: {
    marginTop: 24,
    fontSize: 28,
    color: '#fff'
  },
  templateText: {
    marginTop: 14,
    fontSize: 24,
    color: 'rgba(133, 133, 133, 1)'
  },
  blackBox: {
    position: 'absolute',
    bottom: 0,
    minHeight: 210,
    left: 0,
    right: 0
  },
  deleteBox: {
    position: 'absolute',
    width: 60,
    height: 60,
    top: 30,
    right: 30,
    zIndex: 5,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 54,
  },
  delete: {
    width: 60,
    height: 60,
  },
  configBox: {
    width: '100%',
    paddingVertical: 40,
    paddingHorizontal: 30,
  },
  channelBox: {
    width: '100%',
    paddingHorizontal: 32,
  },
  channelText: {
    fontSize: 32,
    color: '#FFFFFF',
    lineHeight: 45
  },
  channelItem: {
    width: 160,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: 'rgba(61, 61, 79, 1)',
    marginRight: 30,
    backgroundColor: 'rgba(61, 61, 79, 1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  channelItemActive: {
    borderColor: 'rgba(250, 139, 233, 1)',
  },
  channelItemText: {
    fontSize: 28,
    color: '#FFFFFF',
    // lineHeight: 40
  },
  channelTip: {
    fontSize: 24,
    color: 'rgba(153, 153, 153, 1)'
  },
})

export default styles
