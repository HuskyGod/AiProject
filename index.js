/**
 * @format
 */

import 'react-native-gesture-handler';
import {AppRegistry} from 'react-native';
import App from './App';
// import App from './A';
// import App from './src/screen/BecameVip/1';
// import App from './example/view/SubscriptionFlow'
import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => App);
