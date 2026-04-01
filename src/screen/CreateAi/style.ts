import { StyleSheetCreate } from "../../utils/responsive_utils";

const styles = StyleSheetCreate({
  templateBox: {
    flex: 1,
    width: '100%',
    position: 'relative',
    backgroundColor: 'rgba(61, 61, 79, 1)'
  },
  templateImage: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
  },
  templateIcon: {
    width: 105,
    height: 105,
  },
  deleteBox: {
    position: 'absolute',
    width: 60,
    height: 60,
    top: 120,
    right: 30,
    zIndex: 5,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 54,
  },
  delete: {
    width: 60,
    height: 60,
  },
  templateIconBox: {
    width: 105,
    height: 105,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderStyle: 'dashed',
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
  faceBox: {
    backgroundColor: 'rgba(0, 0, 0, 1)',
    width: '100%',
    height: 206,
  },
  faceIcon: {
    width: 100,
    height: 100,
  },
  transformIcon: {
    width: 55,
    height: 48,
    marginHorizontal: 60,
  },
  transformFace: {
    width: 110,
    height: 110,
    borderWidth: 4,
    borderRadius: 60,
    borderColor: '#fff',
    backgroundColor: "#fff",
    overflow: 'hidden',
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
  btnBox: {
    marginVertical: 40,
    marginHorizontal: 48,
  },
  free: {
    position: 'absolute',
    width: 82,
    height: 46,
    top: 30,
    right: 48,
    zIndex: 2,
  },
  faceImageBox: {
    position: 'absolute',
    top: 72,
    // left: 100,
  },
  faceImage: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderWidth: 2,
    borderRadius: 36,
    borderColor: '#fff',
    overflow: 'hidden',
  }
})

export default styles
