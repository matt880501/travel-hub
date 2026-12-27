// Public photo data from Matt Photo Studio, in the selected Gallery order.
export type GalleryPhoto = { url: string; caption: string; location?: string };

export const HERO: GalleryPhoto = {
  "url": "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1798383652/matt-studio-daba-2bc8644225bb07fcfb514c3b7d3f329803154dd6adc98b0f33b0706013512f20.jpg",
  "caption": "中霸坪日照金山"
};

export const SILHOUETTE: GalleryPhoto = {
  url: "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1798383663/matt-studio-daba-6884cb1f9eb1a0f384b78306b020f804b26a2429267b48f64ddf4ce4a860c2b7.jpg",
  caption: "剪影",
};

export const GALLERY: GalleryPhoto[] = [
  {
    "url": "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1798383651/matt-studio-daba-4be777ec13b356372125b3f51713780840cd04e167b2ef313dc3ffb543828203.jpg",
    "caption": "雲海",
    "location": "九九山莊"
  },
  {
    "url": "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1798383652/matt-studio-daba-2bc8644225bb07fcfb514c3b7d3f329803154dd6adc98b0f33b0706013512f20.jpg",
    "caption": "中霸坪日照金山"
  },
  {
    "url": "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1798383655/matt-studio-daba-6dcedfec0069ddc1f4d7a672ea60448341b70f85734a35ec1cfbca9be810a8bb.jpg",
    "caption": "鈔票背景！"
  },
  {
    "url": "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1798383656/matt-studio-daba-93c86ed77e6f47ae9751087e6db289cd32adf4ba8eaccd174a9e44958b361624.jpg",
    "caption": ""
  },
  {
    "url": "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1798383658/matt-studio-daba-c564862f6e351ac1e576e1ec2df5f28580025755b2a46193c39447ad4b3e4837.jpg",
    "caption": "",
    "location": "霸基三角點"
  },
  {
    "url": "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1798383660/matt-studio-daba-a0c1b6ba1256e358ec98c61b010736221901251b2cd7b1a3e0a9645bd6fc73a9.jpg",
    "caption": "20261208"
  },
  {
    "url": "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1798383661/matt-studio-daba-e77108e4b65efbb9158cf1854836b9a4b7e4a1fdedd06851648380047b9e48f9.jpg",
    "caption": "我就站在小霸尖山"
  },
  SILHOUETTE,
  {
    "url": "https://res.cloudinary.com/dydhvvubl/image/upload/f_auto,q_auto/v1798383664/matt-studio-daba-266f89ee05a0c2f7852d6e829ceadad6e5597849193c6969daba6ef98fc62039.jpg",
    "caption": "日出"
  }
];
