export interface HomeInfo {
    fashion_images:  Image[];
    fashion_videos:  Video[];
    images_all_cate: ImagesAllCate[];
    videos_all_cate: VideosAllCate[];
}

export interface Image {
    i_id:            string;
    img_name:        null | string;
    image:           string;
    thumbnail:       string;
    face_image_list: FaceImageList[];
}

export interface FaceImageList {
    face_rect:      FaceRect;
    face_image_url: string;
}

export interface FaceRect {
    X:      number;
    Y:      number;
    Width:  number;
    Height: number;
}

export interface Video {
    i_id:       string;
    video_name: null;
    duration:   number;
    video:      string;
    thumbnail:  string;
    face_image: null;
}

export interface ImagesAllCate {
    cate_id:   number;
    cate_name: string;
    images:    Image[];
}

export interface VideosAllCate {
    cate_id:   number;
    cate_name: string;
    videos:    Video[];
}
