import {
    FollowTabNavigationScreenParams,
    HomeStackNavigationScreenParams,
    MainTabNavigationScreenParams,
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
    OrderDetail: {
        reservationId: number,
    };
    Post: {
        postId: string;
    };
    Search: {
        date: Date | null;
        headCount: number | null;
        time: Date | null;
    };
    SelectScheduleInSearch: {
        fromScreen: 'Search' | 'Map' | 'Store';
        headCount: number | null;
        date: Date | null;
        time: Date | null;

        searchWord?: string | null;
        mainCategory?: string | null;
        subCategory?: string | null;
        nearby?: boolean | null;
        minPrice?: number | null;
        maxPrice?: number | null;
        event?: boolean | null;

        storeId?: number | null;
    };
    StoreList: {
        searchWord: string | null;
        headCount: number | null;
        date: Date | null;
        time: Date | null;
        mainCategory: string | null;
        subCategory: string | null;
        nearby: boolean | null;
        minPrice: number | null;
        maxPrice: number | null;
        event: boolean | null;
    };
    Store: {
        id: number
    };
    SelectMenu: {
        storeId: number,
        tableTimeslotId: number,
        headCount: number,
        occupiedTime: number
    };
    SelectMenuDetail: undefined;
    SelectTableOrTime: {
        storeId: number;
        headCount: number;
        date: Date;
        time: Date;
        occupiedTime: number;
    };
    CartAndPayment: undefined;
    PaymentConfirmation: undefined;
    ReservationConfirm: undefined;
    WriteReview: undefined;
    SeeReciept: undefined;
    OptionStack: OptionStackNavigationScreenParams;
  };

export type MainTabParamList = {
    HomeStack: HomeStackNavigationScreenParams;
    MyProfile: undefined;
    Search: undefined;
    Map: {
        searchWord?: string | null;
        headCount: number | null;
        date: Date | null;
        time: Date | null;
        mainCategory?: string | null;
        subCategory?: string | null;
        nearby?: boolean | null;
        minPrice?: number | null;
        maxPrice?: number | null;
        event?: boolean | null;
    };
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

export type OptionStackParamList = {
    Option: undefined;
    ChangePassword: undefined;
    ChangeEmail: undefined;
    NotificationSetting: undefined;
    Inquiry: {
        type: 'improvement' | 'personal';
    }
    TermsOfService: undefined;
    PrivacyPolicy: undefined;
    OpenSourceLicense: undefined;
    ConsentSetting: undefined;
    Withdraw: undefined;
};
