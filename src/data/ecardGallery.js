// CASE 28 eCard ギャラリー（自分が制作したカードのみ）
// 動画は ecard.pro の HTML5 アニメーション（横向き 680×420）を 2 倍解像度で書き出したもの
// サムネイル: /images/ecard/<id>.jpg　動画: /videos/ecard/<id>.mp4
export const ecardCards = [
  "XC12500119E",
  "XC12500112Y",
  "XC12500097R",
  "XC12500089G",
  "XC12500102H",
  "XC12500103M",
  "XC12500059P",
  "XC12500069H",
  "XC12500113X",
  "XC12500041N",
  "XC12500045Z",
  "XC12500054E",
  "XC12500100G",
  "XC12500108R",
  "XC12500109O",
].map((id) => ({
  id,
  thumb: `/images/ecard/${id}.jpg`,
  video: `/videos/ecard/${id}.mp4`,
}));

export const ecardGalleryPath = "/projects/ecard/gallery/";
