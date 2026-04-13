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
import { i18n } from '../../utils/i18';
type DetailsRouteProp = RouteProp<{
  ProjectDetails: { orderId: string };
}, 'ProjectDetails'>;
const ProjectDetails = () => {
  const route = useRoute<DetailsRouteProp>();
  const [projectDetails, setProjectDetails] = React.useState<ProjectDetail | null>(null);
  const [saveLoading, setSaveLoading] = React.useState(false);

  const getProjectDetails = async () => {
    const orderId = (route.params.orderId);
    const data = await HuanLianJobDetail(orderId)
    console.log(data.data);
    setProjectDetails(data.data);
  }

  useEffect(() => {
    getProjectDetails();
  }, [])

  if (!projectDetails) {
    return <Flex direction='column' justify='center' align='center' style={styles.container}>
      <Text>{i18n.t("project.loadingPoject")}...</Text>
      <ActivityIndicator color={"#fff"} />
    </Flex>
  }

  const onSaveImage = async () => {
    const url = projectDetails.images_new[0].img_url;
    const dest = `${(new Date().getTime())}.jpg`
    setSaveLoading(true);
    await saveImageToAlbum(url, dest, () => {
      setSaveLoading(false)
    });
  }

  return (
    <Flex direction='column' style={styles.container}>
      <View style={styles.contentBox}>
        {projectDetails?.images_new?.length ? <Image source={{ uri: projectDetails.images_new[0].img_url }} style={styles.templateImage} /> : null }
      </View>
      <View style={{ width: '100%', marginBottom: adaptWidth(20) }}>
        <CustomButton loading={saveLoading} title={i18n.t("porject.save")} onPressOut={onSaveImage} />
      </View>
    </Flex>
  )
}

export default ProjectDetails