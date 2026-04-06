import { FaceImageList } from "./UploadPictureWIthFace";

export interface HomeInfo {
    fashion_images:  Image[];
    fashion_videos:  Image[];
    images_all_cate: ImagesAllCate[];
    videos_all_cate: ImagesAllCate[];
}

export interface Image {
    i_id:            string | number;
    img_name:        null | string;
    image:           string;
    thumbnail:       string;
    face_image_list: FaceImageList[];
    video_name?: string;
    face_image?: string;
    video?:      string;
    duration?:   string | number
}


export interface ImagesAllCate {
    cate_id:   number;
    cate_name: string;
    images:    Image[];
    videos:    Image[];
}
