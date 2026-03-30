import { StyleSheetCreate } from "../../utils/responsive_utils";

const styles = StyleSheetCreate({
  reloadIcon: {
    marginRight: 5,
    width: 54,
    height: 54,
  },
  reloadText: {
    fontSize: 28,
    color: '#FFFFFF',
    lineHeight: 30
  },
  topBackgound: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 620,
    width: '100%',
  },
  container: {
    paddingHorizontal: 60,
    paddingTop: 70,
    flex: 1,
    width: '100%',
  },
  title: {
    fontSize: 66,
    color: '#fff',
    fontWeight: '800',
    marginBottom: 42,
  },
  vipitem: {
    marginBottom: 30
  },
  icon: {
    width: 30,
    height: 22,
    marginTop: 8,
    marginRight: 10
  },
  text: {
    flex: 1,
    fontSize: 24,
    color: '#FDFDFD',
    // lineHeight: 33
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 45,
  },
  agreementText: {
    fontSize: 24,
    color: "#fff",
    textAlign: 'center',
  },
  underlineText: {
    fontSize: 24,
    color: "#fff",
    textDecorationLine: 'underline',
    textDecorationColor: '#FFF',
    textDecorationStyle: 'solid',
  },
  priceBox: {
    marginBottom: 60
  },
  priceItem: {
    borderRadius: 64,
    height: 128,
    paddingHorizontal: 50,
    overflow: 'hidden',
    marginBottom: 10,
    borderWidth: 4,
    borderColor: 'rgba(61, 61, 79, 0.5)',
  },
  priceTitle: {
    fontSize: 32,
    color: '#fff',
  },
  priceUnit: {
    fontSize: 26,
    color: '#FFF',
    marginRight: 10
  },
  priceText: {
    fontSize: 56,
    color: '#fff',
  }
})

export default styles
