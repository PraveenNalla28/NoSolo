export type ShowcaseVideo = {
  kind: 'video';
  uri: string;
  trimStartMs: number;
  trimEndMs: number;
  width?: number;
  height?: number;
};

export type ShowcasePhotos = {
  kind: 'photos';
  uris: string[];
};

export type ShowcaseMedia = ShowcaseVideo | ShowcasePhotos;
