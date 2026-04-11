import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useMemo, useState } from 'react'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { getImageMubanCate, getImageMubanList, getVideoMubanCate, getVideoMubanList } from '../../service/huanlian';
import TabView from '../../component/Tab';
import { adaptWidth } from '../../utils/responsive_utils';
import { Image as ImageType } from '../../model/HomeInfo';
import { Flex } from '@ant-design/react-native';
import { chunkArray } from '../../utils';
import styles from './style';
import Empty from '../../component/Empty';
import { i18n } from '../../utils/i18';
import { needLoading } from '../../utils/navigation';
type TemplateListRouteProp = RouteProp<{
  TemplateList: { type: number };
}, 'TemplateList'>;

const ImageItem = ({ item, type }: { item: ImageType[], type: number }) => {
  const navigation = useNavigation();
  return (
    <Flex direction='row' style={{ marginBottom: adaptWidth(10) }}>
      {item.map((image, index) => {
        return (
          // <View style={styles.image} />
          <TouchableOpacity key={image.i_id} style={styles.image} onPress={() => needLoading(() => navigation.navigate('CreateAi', ({ ...image, type })))}>
            <Image source={{ uri: image.thumbnail }} style={{ width: '100%', height: '100%'  }}  />
          </TouchableOpacity>
        )
      })}
    </Flex>
  )
}
const TemplateList = () => {
  const route = useRoute<TemplateListRouteProp>();
  const [tabIndex, setTabIndex] = useState(0);
  const [page, setPage] = useState(1);
  const [tabList, setTabList] = useState<{ title: string, cate: number }[]>([])
  const [list, setList] = useState<ImageType[][]>([])
  const [loadingTab, setLoadingTab] = useState(true);
  const [loading, setLoading] = useState(true);
  const [end, setEnd] = useState(true);

  const getTemplateCate = async () => {
    const type = route.params.type;
    setLoadingTab(true)
    const getCate = {
      1: getImageMubanCate,
      2: getVideoMubanCate,
    }
    const result = await getCate[type as keyof typeof getCate]();
    setLoadingTab(false)
    setTabList(result.data.cates.map((list) => {
      return {
        title: list[1],
        cate: list[0]
      }
    }))
  }

  const getTemplateList = async () => {
    setLoading(true);
    const type = route.params.type;
    const getList = {
      1: getImageMubanList,
      2: getVideoMubanList,
    }
    const result = await getList[type as keyof typeof getList]({
      page_number: page,
      page_size: 20,
      cate: currentTab?.cate
    });
    setEnd(result.data.has_next === false);
    setLoading(false);
    setList((state) => [...(state || []), ...chunkArray(result.data.list, 2)])
  }

  useEffect(() => {
    console.log('getTemplateCate')
    getTemplateCate();
  }, [])

  const currentTab = useMemo(() => {
    return tabList[tabIndex]
  }, [tabIndex, tabList]);

  useEffect(() => {
    console.log('currentTab', currentTab)
    if (currentTab) {
      setPage(1);
      setLoading(true);
      setList([]);
      setEnd(true);
      getTemplateList();
    }
  }, [currentTab]);

  useEffect(() => {
    console.log('page', page)
    if (page > 1) {
      getTemplateList();
    }
  }, [page]);

  return (
    <Flex direction='column' style={{ height: '100%' }}>
      <TabView tabs={tabList} tabIndex={tabIndex} viewStyle={{ marginBottom: adaptWidth(20) }} onChange={(index) => setTabIndex(index)} />
      {
        !currentTab && !loadingTab && (
          <Flex direction='column' style={{ height: '100%', paddingHorizontal: adaptWidth(48), overflow: 'hidden' }}>
            <View style={{ height: '80%' }}><Empty title={i18n.t("teamplate.empty")} /></View>
            {/* <View style={{ width: '100%' }}><CustomButton title='去创作' /></View> */}
          </Flex>
        )
      }
      {
        list.length === 0 && !loading && end && (
          <Flex direction='column' style={{ height: '100%', paddingHorizontal: adaptWidth(48), overflow: 'hidden' }}>
            <View style={{ height: '80%' }}><Empty /></View>
            {/* <View style={{ width: '100%' }}><CustomButton title='去创作' /></View> */}
          </Flex>
        )
      }
      {currentTab && (
        <FlatList
          style={{ flex: 1, 'width': '100%', marginBottom: adaptWidth(20), paddingHorizontal: adaptWidth(20) }}
          data={list}
          keyExtractor={(_, i) => `${i}`}
          renderItem={({ item }) => {
            return <ImageItem item={item} type={route.params.type} />
          }}
          onEndReached={() => {
            if (!loading && !end) {
              console.log('flatList')
              setPage(page + 1);
            }
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={loading ? <Flex justify='center'><Text style={{ color: '#fff', fontSize: adaptWidth(28), marginRight: adaptWidth(20) }}>{i18n.t("common.loading")}</Text><ActivityIndicator size='small' color="#fff" /></Flex> : null}
        />
      )}
    </Flex>
  )
}

export default TemplateList