import { StyleSheetCreate } from "../../utils/responsive_utils";

const style = StyleSheetCreate({
  container: {
    marginVertical: 7,
    width: 380,
    // flex: 1,
    height: 506,
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#CCC',
  },
  failBox: {
    width: '100%',
    height: '100%',
  },
  failImage: {
    width: 194,
    height: 176
  },
  blackBox: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 146,
    zIndex: 2,
  },
  projectBox: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 3,
  },
  configBox: {
    position: 'absolute',
    right: 20,
    top: 20
  },
  configItem: {
    marginLeft: 20,
    width: 48,
    height: 48,
    backgroundColor: 'rgba(0, 0, 0, 0.34)',
    borderRadius: 48,
    zIndex: 10
  },
  configImage: {
    width: 48,
    height: 48,
  },
  infoText: {
    fontSize: 24,
    color: 'white',
    paddingHorizontal: 20,
  },
  processingBox: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1
  },
  processingImage: {
    width: 44,
    height: 44,
  },
  processingText: {
    fontSize: 28,
    color: '#FFFFFF',
    lineHeight: 40
  },
  loadingText: {
    marginRight: 20,
    fontSize: 28,
    color: "#cccccc"
  }
})

export default style