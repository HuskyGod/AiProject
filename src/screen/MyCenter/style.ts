import { StyleSheetCreate } from "../../utils/responsive_utils";

const style = StyleSheetCreate({
  headerBox: {
    paddingVertical: 10,
    paddingHorizontal: 32,
  },
  headerIcon: {
    width: 54,
    height: 54,
  },
  userInfo: {
    paddingTop: 40,
    paddingBottom: 77
  },
  userTitle: {
    fontSize: 44,
    lineHeight: 62,
    color: '#fff',
    marginBottom: 10
  },
  id: {
    fontSize: 26,
    lineHeight: 37,
    color: '#fff'
  },
  copy: {
    width: 48,
    height: 48,
    marginLeft: 10,
  },
  iconImage: {
    width: 40,
    height: 40,
  },
  userValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
  },
  valueTitle: {
    fontSize: 28,
    color: '#CCCCCC',
    lineHeight: 40
  },
  line: {
    height: 103,
    width: 3,
    backgroundColor: '#FFF',
    opacity: 0.34,
  },
  vipBox: {
    // width: 716,
    // height: 172,
    marginTop: 50,
    borderRadius: 20,
    marginHorizontal: 32,
  },
  vipBoxContent: {
    paddingHorizontal: 30,
    paddingVertical: 40,
  },
  vipButton: {
    width: 162
  },
  vipText: {
    fontSize: 34,
    color: '#fff',
    marginBottom: 10
  },
  vipSubText: {
    fontSize: 26,
    color: '#CCC',
  },
  listBox: {
    marginTop: 50,
    borderRadius: 20,
    marginHorizontal: 32,
    backgroundColor: 'rgba(61, 61, 79, 0.5)'
  },
  listItemImage: {
    width: 48,
    height: 48,
  },
  listText: {
    color: '#CCC',
    fontSize: 28,
  },
  listItem: {
    height: 140,
    borderTopWidth: 1,
    paddingHorizontal: 30.
  }
})
export default style