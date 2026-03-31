import { Image, ScrollView, ScrollViewProps, Text, TouchableOpacity, View } from 'react-native'
import React, { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Flex, Tabs, Toast } from '@ant-design/react-native'
import style from './style'
import LinearGradient from 'react-native-linear-gradient'
import { adaptWidth } from '../../utils/responsive_utils'
import Empty from '../../component/Empty'
import CustomButton from '../../component/Button'
import { deleteHuanLianJob, HuanLianJobList } from '../../service/huanlian'
import { JobList } from '../../model/JobList'

const Project: FC<{ item: JobList }> = ({ item }) => {
  const textList = useMemo(() => { 
    if (type === 1) {
      return [
        { text: '状态: 失败' },
        { text: '类型：视频换脸' },
        { text: '消耗积分：0' },
        { text: '任务时间：03.23 19:20' },
        { text: '视频包含敏感内容(恐怖-Burka)' },
      ]
    }
    if (type === 3) {
      return [
        { text: '消耗积分：xx' },
        { text: '任务时间：03.23 19:20' },
      ]
    }
    return []
  }, [type]);

  const failBox = (
    <Flex justify='center' align='center' style={style.failBox}>
      <Image source={require('../../assets/project/fail.png')} style={style.failImage} />
    </Flex>
  )

  const processingBox = (
    <Flex direction='column' justify='center' align='center' style={style.processingBox}>
      <Image source={require('../../assets/project/processing.png')} style={style.processingImage} />
      <Text style={style.processingText}>处理中...</Text>
    </Flex>
  )

  const deleteProject = async () => {
    await deleteHuanLianJob(item.order_id)
    Toast.info('删除成功');
  }

  return (
    <View style={style.container}>
      <Flex style={style.configBox}>
        {item.status === 1 && (
          <TouchableOpacity style={style.configItem}>
            <Image source={require('../../assets/project/play.png')} style={style.configImage} />
          </TouchableOpacity>
        )}
        <TouchableOpacity style={style.configItem} onPress={deleteProject}>
          <Image source={require('../../assets/project/delete.png')} style={style.configImage} />
        </TouchableOpacity>
      </Flex>
      {item.status === 2 && failBox}
      {item.status !== 0 && (
        <View style={{ backgroundColor: 'red', width: '100%', height: '100%' }}>
        </View>
      )}
      {item.status === 1 && (processingBox)}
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
    </View>
  )
}

const ScrollViewProject: FC<{ type: 0 | 1 | 2 }> = ({ type }) => {
  const [end, setEnd] = useState(false);
  const [list, setList] = useState<JobList[]>([])
  const page = useRef(1);
  const hasLoad = useRef(false);
  // 获取数据
  const getList = async (pageSize: number) => {
    const data = await HuanLianJobList({ page_number: page.current, page_size: 20, type })
    setList((state) => [...state, ...data.data.list]);
    setEnd(data.data.has_next === true);
  }

  const handleScroll: ScrollViewProps['onScroll'] = useCallback((event: any) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const contentSizeHeight = event.nativeEvent.contentSize.height;
    const oriageScrollHeight = event.nativeEvent.layoutMeasurement.height;
    console.log(contentSizeHeight)
    // 判断是否滚动到底部
    if (offsetY + oriageScrollHeight >= contentSizeHeight && !end) {
      console.log('滚动到底部了');
      page.current += 1;
      setTimeout(() => {
        getList(page.current)
      }, 500);
      // 在这里添加滚动到底部后要执行的逻辑
    }
  }, [end]);

  useEffect(() => {
    if (hasLoad.current) return
    hasLoad.current = true
    console.log('useEffect2', type);
    setEnd(false)
    setList([])
    getList(page.current)
  }, []);

  if (list.length === 0 && end) {
    return (
      <Flex direction='column' style={{ height: '100%', paddingHorizontal: adaptWidth(48), overflow: 'hidden' }}>
        <View style={{ height: '80%' }}><Empty /></View>
        <View style={{ width: '100%' }}><CustomButton title='去创作' /></View>
      </Flex>
    )
  }
  return (
    <ScrollView nestedScrollEnabled={true} style={{ flex: 1 }} onScroll={handleScroll}>
      <Flex direction='column' justify='around' wrap='wrap'>
      </Flex>
    </ScrollView>
  )
}

const MyProject = () => {
  const tabs = [
    { title: '全部' },
    { title: '成功' },
    { title: '失败' },
  ]

  return (
    <Tabs prerenderingSiblingsNumber={1} tabBarUnderlineStyle={{ backgroundColor: 'white'  }} tabBarTextStyle={{ color: 'white'  }} tabs={tabs} tabBarBackgroundColor="transparent">
      <ScrollViewProject type={0} />
      <ScrollViewProject type={1} />
      <ScrollViewProject type={2} />
    </Tabs>
  )
}

export default MyProject