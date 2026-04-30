export interface PostItemProps {
  item: {
    id: number,
    user: userProp,
    post: postProp
  },
  icons: {
    size: number,
    color: string,
  }
  slide: boolean,
}

interface userProp {
  id: number;
  profileImage: string;
  name: string;
}

interface postProp {
  postImages: postImageProp[],
  like: number,
  comment: number,
  explanation: string,
}

interface postImageProp {
  id: number;
  url: string;
}
