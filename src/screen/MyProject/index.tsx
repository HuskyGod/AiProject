import { Image, ScrollView, ScrollViewProps, Text, TouchableOpacity, View } from 'react-native'
import React, { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, Flex, Modal, Toast } from '@ant-design/react-native'
import style from './style'
import LinearGradient from 'react-native-linear-gradient'
import { adaptWidth } from '../../utils/responsive_utils'
import Empty from '../../component/Empty'
import { deleteHuanLianJob, HuanLianJobList } from '../../service/huanlian'
import { JobList } from '../../model/JobList'
import { chunkArray } from '../../utils'
import TabView from '../../component/Tab'
import { i18n } from '../../utils/i18'
import { useNavigation } from '@react-navigation/native'

const Project: FC<{ item: JobList, reload: (value: boolean) => void }> = ({ item, reload }) => {
  const navigation = useNavigation();
  const textList = useMemo(() => { 
    if (item.status_code === 2) {
      const result = [
        { text: `${i18n.t("porject.status")}: ${item.status}` },
        { text: `${i18n.t("porject.type")}：${item.type}` },
        { text: `${i18n.t("porject.points")}：${item.score}` },
        { text: `${i18n.t("porject.missionTime")}：${item.create_time}` },
        // { text: `${item.result_msg}` },
      ]
      if (item.result_msg) {
        result.push({ text: `${item.result_msg}` })
      }
      return result;
    }
    if (item.status_code === 1) {
      return [
        { text: `${i18n.t("porject.points")}：${item.score}` },
        { text: `${i18n.t("porject.missionTime")}：${item.create_time}` },
      ]
    }
    return []
  }, [item.status_code]);

  const failBox = (
    <Flex justify='center' align='center' style={style.failBox}>
      <Image source={require('../../assets/project/fail.png')} style={style.failImage} />
    </Flex>
  )

  const processingBox = (
    <Flex direction='column' justify='center' align='center' style={style.processingBox}>
      <Image source={require('../../assets/project/processing.png')} style={style.processingImage} />
      <Text style={style.processingText}>{i18n.t("porject.processing")}...</Text>
    </Flex>
  )

  const deleteProject = async () => {
    // await deleteHuanLianJob(item.order_id)
    // Toast.info('删除成功');
    Modal.alert(i18n.t("common.hint"), i18n.t("toast.deleteProject"), [
      { text: i18n.t("toast.close"), style: 'cancel' },
      { text: i18n.t("toast.to"), onPress: async () => {
        await deleteHuanLianJob(item.order_id);
        Toast.info(i18n.t("toast.deleteSuccess"));
        reload(true);
      } },
    ])
  }

  const onPress = () => {
    if (item.status_code === 1) {
      navigation.navigate('ProjectDetails', { orderId: item.order_id });
    }
  }

  return (
    <TouchableOpacity onPress={onPress} style={style.container}>
      <Flex style={style.configBox}>
        {/* {item.status_code === 1 && item.result_type === 2 && (
          <TouchableOpacity style={style.configItem}>
            <Image source={require('../../assets/project/play.png')} style={style.configImage} />
          </TouchableOpacity>
        )} */}
        {
          [1, 2].includes(item.status_code) ? (
            <TouchableOpacity style={style.configItem} onPress={deleteProject}>
              <Image source={require('../../assets/project/delete.png')} style={style.configImage} />
            </TouchableOpacity>
          ) : null
        }
      </Flex>
      {item.status_code === 2 && failBox}
      {item.status_code !== 2 && (
        <View style={{ width: '100%', height: '100%' }}>
          <Image source={{ uri: item.thumbnail }} style={{ width: '100%', height: '100%' }} resizeMode='cover' />
        </View>
      )}
      {![1, 2].includes(item.status_code) && (processingBox)}
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={[style.blackBox, item.status === 0 ? { height: '100%' } : {}]}
        colors={["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 1)"]}
      />
      <View style={style.projectBox}>
        {
          textList.map((info, index) => (
            <View key={`${index}`} style={{ marginBottom: adaptWidth(20) }}>
              <Text style={style.infoText}>{info.text}</Text>
            </View>
          ))
        }
      </View>
    </TouchableOpacity>
  )
}

const ScrollViewProject: FC<{ type: 0 | 1 | 2 }> = ({ type }) => {
  const [end, setEnd] = useState(false);
  const [list, setList] = useState<JobList[][]>([])
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const loadingRef = useRef(false);
  // 获取数据
  const getList = async () => {
    setLoading(true);
    const data = await HuanLianJobList({ page_number: `${page}`, page_size: '10', type: '0', result: `${type}` })
    setList((state) => [...state, ...chunkArray(data.data.list, 2)]);
    setEnd(data.data.has_next === false);
    setLoading(false);
    loadingRef.current = false;
  }

  // 滚动到底部
  const handleScroll: ScrollViewProps['onScroll'] = useCallback((event: any) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const contentSizeHeight = event.nativeEvent.contentSize.height;
    const oriageScrollHeight = event.nativeEvent.layoutMeasurement.height;
    // 判断是否滚动到底部
    if ((offsetY + oriageScrollHeight >= contentSizeHeight - 50) && !end && !loadingRef.current) {
      loadingRef.current = true;
      console.log('滚动到底部了');
      setPage((state) => state + 1);
      // page.current += 1;
      // setTimeout(() => {
      //   getList(page.current)
      // }, 500);
      // 在这里添加滚动到底部后要执行的逻辑
    }
  }, [end]);

  const reload = useCallback((require = false) => {
    setList([])
    setEnd(false);
    setLoading(false);
    loadingRef.current = false;
    setPage(1)
    require && getList()
  }, [])

  useEffect(() => {
    reload()
  }, [reload]);

  useEffect(() => {
    getList()
  }, [page]);

  if (list.length === 0 && end) {
    return (
      <Flex direction='column' style={{ height: '100%', paddingHorizontal: adaptWidth(48), overflow: 'hidden' }}>
        <View style={{ height: '80%' }}><Empty /></View>
        {/* <View style={{ width: '100%' }}><CustomButton title='去创作' /></View> */}
      </Flex>
    )
  }

  return (
    <ScrollView nestedScrollEnabled={true} style={{ height: '100%', width: '100%' }} onScroll={handleScroll}>
      {
        list.map((arr, index) => (
          <Flex key={`${index}`} justify={arr.length === 1 ? 'start' : 'around'}>
            {
              arr.map((item) => (
                <Project reload={reload} item={item} key={item.order_id} />
              ))
            }
          </Flex>
        ))
      }
      {loading && (
        <Flex justify='center' align='center' style={{ marginVertical: adaptWidth(30) }}>
          <View><Text style={style.loadingText}>{i18n.t("common.loading")}</Text></View>
          <ActivityIndicator color="#ccc" />
        </Flex>
      )}
    </ScrollView>
  )
}

const MyProject = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const tabs = [
    { title: i18n.t("common.all") },
    { title: i18n.t("common.success") },
    { title: i18n.t("common.fail") },
  ]

  return (
    <View style={{ height: '100%' }}>
      {/* <Tabs initialPage={0} tabBarUnderlineStyle={{ backgroundColor: 'white' }} tabBarTextStyle={{ color: 'white'  }} tabs={tabs} tabBarBackgroundColor="transparent">
        <ScrollViewProject type={0} />
      </Tabs> */}
      <TabView tabIndex={tabIndex} tabs={tabs} viewStyle={{ marginBottom: adaptWidth(20) }} onChange={(index) => setTabIndex(index)} />
      {tabIndex === 0 ? <ScrollViewProject type={0} /> : null}
      {tabIndex === 1 ? <ScrollViewProject type={1} /> : null}
      {tabIndex === 2 ? <ScrollViewProject type={2} /> : null}
      {/* <ScrollViewProject type={1} /> */}
      {/* <ScrollViewProject type={2} /> */}
    </View>
  )
}

export default MyProject