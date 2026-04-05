import { StyleSheetCreate } from "../../utils/responsive_utils";

const style = StyleSheetCreate({
  header: {
    paddingHorizontal: 32,
    paddingVertical: 20,
  },
  vipBox: {
    width: 40,
    height: 40,
    marginRight: 26
  },
  headerText: {
    fontSize: 28,
    color: '#FFFFFF',
  },
  integrationWarp: {
    backgroundColor: '#333',
    borderRadius: 23,
    position: 'absolute',
    bottom: 20,
    right: 32,
  },
  integrationBox: {
    paddingVertical: 5,
    paddingHorizontal: 15,
  },
  integrationBoxBorder: {
    borderRightColor: '#010101',
    borderRightWidth: 2,
  },
  integrationIcon: {
    width: 30,
    height: 30,
    marginRight: 5
  },
  integrationText: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  container: {
    padding: 32,
  },
  touchBox: {
    width: 342,
    height: 248,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconImage: {
    width: 126,
    height: 100,
  },
  text: {
    fontWeight: '600',
    fontSize: 32,
    color: '#FFFFFF',
    marginTop: 22
    // lineHeight: 46
  },
  imageBox: {
    borderRadius: 16,
    // marginTop: 32,
    // marginHorizontal: 16,
    overflow: 'hidden',
    // paddingBottom: 30,
  },
  imageItem: {
    flex: 1,
    // backgroundColor: 'red'
  },
  toastBox: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    // paddingVertical: 25,
    paddingHorizontal: 20,
  },
  moreImageText: {
    fontSize: 28,
    lineHeight: 40,
    color: '#FFFFFF',
  },
  tabBox: {
    marginTop: 58
  },
  tabItemBox: {
    marginBottom: 48
  },
  tabItemImage: {
    width: 68,
    height: 68
  },
  tabItemText: {
    fontSize: 28,
    color: '#CCC',
    marginTop: 28,
    textAlign: 'center',
    // lineHeight: 40
  },
  tabItem: {
    // flex: 1
    width: 200,
    marginRight: 50,
  }
})
export default style