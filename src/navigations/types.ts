import {
    FollowTabNavigationScreenParams,
    HomeStackNavigationScreenParams,
    MainTabNavigationScreenParams,
    MyProfileStackNavigationScreenParams,
    OptionStackNavigationScreenParams,
    SignTabNavigationScreenParams,
} from './NavigationParams';

export type RootStackParamList = {
    MainTab: MainTabNavigationScreenParams;
    SignTab: SignTabNavigationScreenParams;
    FollowTab: FollowTabNavigationScreenParams;
    MainIntro: undefined;
    Intro1: undefined;
    Intro2: undefined;
    Intro3: undefined;
    WishList: undefined;
    Alarm: undefined;
    Profile: undefined;
    Post: {
        postId: string;
    };
    Search: undefined;
    SelectScheduleInSearch: undefined;
    Stores: undefined;
    Store: undefined;
    SelectScheduleInReservation: undefined;
    SelectMenu: undefined;
    SelectMenuDetail: undefined;
    SelectTableOrTime: undefined;
    CartAndPayment: undefined;
    PaymentConfirmation: undefined;
    ReservationConfirm: undefined;
    WriteReview: undefined;
    SeeReciept: undefined;
    DiscountEventPage: undefined;
    NewStorePage: undefined;
    RecentVisitedStorePage: undefined;
    TimeAttackPage: undefined;
    PriceRangeStorePage: {
         minPrice: number; maxPrice: number 
    };
  };

export type MainTabParamList = {
    HomeStack: HomeStackNavigationScreenParams;
    MyProfileStack: MyProfileStackNavigationScreenParams;
    Search: undefined;
    Map: undefined;
    MyUsingDetail: undefined;
};

export type SignTabParamList = {
    SignIn: undefined;
    SignUp: undefined;
    ForgotID: undefined;
    ForgotPW: undefined;
};

export type FollowTabParamList = {
    Follower: {
        title: string;
    };
    Following: {
        title: string;
    };
};

export type HomeStackParamList = {
    Home: {
        titles?: string[],
    };
    AllCategory: undefined;
    Map: undefined;
};

export type MyProfileStackParamList = {
    OptionStack: OptionStackNavigationScreenParams;
    MyProfile: undefined;
    MakeShopIntro: undefined;
    IdentifyBusiness: undefined;
    InputInformationOfShop: undefined;
    InputMenu: {
        state: {},
    };
};

export type optionStackParamList = {
    Option: undefined;
    // 추가 해야 함. 미정.
};
