import { Image, ImageBackground, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import React, { useContext, useState } from 'react'
import { Flex, Icon, Toast } from '@ant-design/react-native'
import style from './style'
import CustomButton from '../../component/Button'
import LinearGradient from 'react-native-linear-gradient'
import currentTheme from '../../../theme'
import { adaptWidth } from '../../utils/responsive_utils'
import { useNavigation } from '@react-navigation/native'
import UserContext from '../../context/userInfo'
import Clipboard from '@react-native-clipboard/clipboard'
import { checkIn } from '../../service/huanlian'
import { i18n } from '../../utils/i18'
import { needLoading } from '../../utils/navigation'

const MyCenter = () => {
  const navigation = useNavigation();
  const userInfo = useContext(UserContext)
  const [loading, setLoading] = useState(false)
  const list = [
    {
      title: i18n.t("common.myProject"),
      icon: require('../../assets/myCenter/project.png'),
      value: '',
      onClick: () => {
        needLoading(() => navigation.navigate('MyProject', {}));
      }
    },
    {
      title: i18n.t("myCenter.contact"),
      icon: require('../../assets/myCenter/customerService.png'),
    },
    // {
    //   title: '看广告赚积分',
    //   icon: require('../../assets/myCenter/advertising.png'),
    // },
    {
      title: i18n.t("myCenter.signIn"),
      icon: require('../../assets/myCenter/signIn.png'),
      onClick: () => {
        if (loading) return false;
        needLoading(async () => {
          setLoading(true);
          const data = await checkIn()
          console.log('data', data);
          setLoading(false)
          if (data) {
            setTimeout(() => {
              userInfo.reload()
            }, 1000);
          }
        })
      }
    },
  ];

  const copyToClipboard = () => {
    Clipboard.setString(userInfo.uid!);
    Toast.info(i18n.t("common.copySuccess"));
  };

  const onLinkBecameVip = () => {
    navigation.navigate('BecameVip');
  };

  return (
    <ScrollView style={{ height: '100%' }}>
      {/* 头部 */}
      <Flex justify='between' style={style.headerBox}>
        {/* <TouchableOpacity>
          <Image source={require('../../assets/common/more.png')} style={style.headerIcon} />
        </TouchableOpacity> */}
        <View />
        {
          userInfo.jwt_token && (
            <Flex>
              <TouchableOpacity style={[{ marginRight: adaptWidth(34) }]} onPress={() => {
                navigation.navigate('Config')
              }}>
                <Image source={require('../../assets/common/setting.png')} style={style.headerIcon} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => userInfo.reload()}>
                <Image source={require('../../assets/common/reload.png')} style={style.headerIcon} />
              </TouchableOpacity>
            </Flex>
          )
        }
      </Flex>
      {
        userInfo.jwt_token ? (
          <>
            {/* 用户信息 */}
            <Flex style={style.userInfo} direction='column' justify='center' align='center'>
              <View><Text style={style.userTitle}>{i18n.t("myCenter.useName")}</Text></View>
              <Flex align='center'>
                <Text style={style.id}>ID：{userInfo.uid || '--'}</Text>
                <TouchableOpacity onPress={copyToClipboard}><Image source={require('../../assets/myCenter/copy.png')} style={style.copy} /></TouchableOpacity>
              </Flex>
            </Flex>
            {/* 用户消费信息 */}
            <Flex>
              {/* 价格 */}
              <Flex style={{ flex: 1 }} justify='center' align='center' direction='column'>
                <Flex align='center'>
                  <Image source={require('../../assets/myCenter/priceIcon.png')} style={style.iconImage} />
                  <Text style={style.userValue}>{userInfo.long_score}</Text>
                </Flex>
                <Text style={style.valueTitle}>{i18n.t("myCenter.longScore")}</Text>
              </Flex>
              {/* 分割线 */}
              <View style={style.line} />
              {/* 时间 */}
              <Flex style={{ flex: 1 }} justify='center' align='center' direction='column'>
                <Flex align='center'>
                  <Image source={require('../../assets/myCenter/timeIcon.png')} style={style.iconImage} />
                  <Text style={style.userValue}>{userInfo.daily_score}</Text>
                </Flex>
                <Text style={style.valueTitle}>{i18n.t("myCenter.dailyScore")}</Text>
              </Flex>
            </Flex>
          </>
        ) : (
          <Flex style={style.userInfo} direction='column' justify='center' align='center'>
            <View><Text style={style.userTitle}>{i18n.t("myCenter.notLogin")}</Text></View>
            {/* <Flex align='center'>
              <Text style={style.id}>ID：{userInfo.uid || '--'}</Text>
              <TouchableOpacity onPress={copyToClipboard}><Image source={require('../../assets/myCenter/copy.png')} style={style.copy} /></TouchableOpacity>
            </Flex> */}
            <View style={{ width: adaptWidth(250)}}>
              <CustomButton onPressOut={() => navigation.navigate("Login")} size='small' title={i18n.t("common.login")} />
            </View>
          </Flex>
        )
      }
      {/* 成为Vip */}
      {!userInfo.vip_time && userInfo.jwt_token ? (
        <LinearGradient
          colors={currentTheme.colorLine}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={style.vipBox}
        >
          <Flex justify='between' align='center' style={style.vipBoxContent}>
            <View>
              <Text style={style.vipText}>{i18n.t("myCenter.beCameVip")}</Text>
              <Text style={style.vipSubText}>{i18n.t("myCenter.beCameVipDose")}</Text>
            </View>
            <View style={style.vipButton}>
              <CustomButton onPressOut={onLinkBecameVip} size='small' title={i18n.t("myCenter.openAccount")} />
            </View>
          </Flex>
        </LinearGradient>
      ) : null}
      {/* 选项 */}
      <View style={style.listBox}>
        {
          list.map((item, index) => (
            <TouchableOpacity key={`${index}`} onPress={item.onClick}>
              <Flex style={[style.listItem, { borderTopColor: index === 0 ? 'transparent' : 'rgba(65, 65, 86, 1)' }]} justify='between' align='center'>
                <Flex align='center'>
                  <Image source={item.icon} style={style.listItemImage} />
                  <Text style={[style.listText, { marginLeft: adaptWidth(14) }]}>{item.title}</Text>
                </Flex>
                <Flex align='center'>
                  {item.value && <Text style={[style.listText, { marginRight: adaptWidth(16) }]}>{item.value}</Text>}
                  <Icon name={'right'} size={adaptWidth(30)} color={'#fff'} />
                </Flex>
              </Flex>
            </TouchableOpacity>
          ))
        }
      </View>
      {/* 获取积分 */}
      {userInfo.vip_time ? (
        <LinearGradient
          colors={currentTheme.colorLine}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[style.vipBox, { marginBottom: adaptWidth(20) }]}
        >
          <Flex justify='between' align='center' style={style.vipBoxContent}>
            <View>
              <Text style={style.vipText}>{i18n.t("myCenter.vipTitle")}</Text>
              <Text style={style.vipSubText}>{i18n.t("myCenter.vipLastTime")}： {userInfo.vip_time}</Text>
            </View>
            {/* <View style={style.vipButton}>
              <CustomButton onPressOut={onLinkBecameVip} size='small' title="获取积分" />
            </View> */}
          </Flex>
        </LinearGradient>
      ) : null}
    </ScrollView>
  )
}

export default MyCenter