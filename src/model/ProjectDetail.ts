export interface ProjectDetail {
    images:       string[];
    images_new:   ImagesNew[];
    muban_images: string[];
    has_mask:     boolean;
    share_url:    string;
}

export interface ImagesNew {
    img_url: string;
    img_id:  number;
}
