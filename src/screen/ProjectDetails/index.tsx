import { Image, StyleSheet, Text, View } from 'react-native'
import RNFS from 'react-native-fs';
import React, { useEffect } from 'react'
import { RouteProp, useRoute } from '@react-navigation/native';
import { HuanLianJobDetail } from '../../service/huanlian';
import { ProjectDetail } from '../../model/ProjectDetail';
import styles from './style';
import { ActivityIndicator, Flex } from '@ant-design/react-native';
import CustomButton from '../../component/Button';
import { adaptWidth } from '../../utils/responsive_utils';
import { saveImageToAlbum } from '../../utils/imageUtil';
type DetailsRouteProp = RouteProp<{
  ProjectDetails: { orderId: string };
}, 'ProjectDetails'>;
const ProjectDetails = () => {
  const route = useRoute<DetailsRouteProp>();
  const [projectDetails, setProjectDetails] = React.useState<ProjectDetail | null>(null);

  const getProjectDetails = async () => {
    const orderId = (route.params.orderId);
    const data = await HuanLianJobDetail(orderId)
    console.log(data.data);
    setProjectDetails(data.data);
  }

  useEffect(() => {
    getProjectDetails();
  }, [])

  console.log('projectDetails', projectDetails?.images_new)

  if (!projectDetails) {
    return <Flex direction='column' justify='center' align='center' style={styles.container}>
      <Text>加载项目详情中...</Text>
      <ActivityIndicator color={"#fff"} />
    </Flex>
  }

  const onSaveImage = async () => {
    const url = projectDetails.images_new[0].img_url;
    const dest = `${(new Date().getTime())}.jpg`
    saveImageToAlbum(url, dest);
    // const response = await fetch(url);
    // const file = await RNFS.downloadFile({
    //   fromUrl: url,
    //   toFile: RNFS.DocumentDirectoryPath + '/' + dest, // 指定下载路径和文件名
    // });
    // console.log(file);
    // if (file.statusCode === 200) {
    //   console.log('图片下载成功');
    //   // 可以在这里做其他操作，比如显示图片等
    // } else {
    //   console.log('图片下载失败', file.statusCode);
    // }
  }

  return (
    <Flex direction='column' style={styles.container}>
      <View style={styles.contentBox}>
        {!projectDetails?.images_new?.length ? <Image source={{ uri: projectDetails.images_new[0].img_url }} style={styles.templateImage} /> : null }
      </View>
      <View style={{ width: '100%', marginBottom: adaptWidth(20) }}><CustomButton title='保持图片' onPressOut={onSaveImage} /></View>
    </Flex>
  )
}

export default ProjectDetails