export interface UploadPictureWIthFace {
    id:              number | string;
    img_url:         string;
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
