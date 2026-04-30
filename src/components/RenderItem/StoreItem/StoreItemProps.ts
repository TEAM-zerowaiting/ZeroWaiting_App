export interface StoreItemProps {
  item: {
    id: number,
    store: StoreProps,
  },
  StoreListTitle: string;
}

interface StoreProps {
  title: string,
  raiting: number,
  num_of_review: number;
  event: string;
  storeIntroduction: string;
  storeImage: StoreImageProps;
  blueRibon: number;
}

interface StoreImageProps {
  id: number,
  uri: string,
}
