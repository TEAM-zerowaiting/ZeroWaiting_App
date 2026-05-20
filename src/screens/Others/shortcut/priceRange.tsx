import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, StyleSheet, ActivityIndicator } from "react-native";
// React Navigation을 사용하여 이전 화면에서 전달받은 파라미터를 읽어옵니다.
import { useRoute, RouteProp } from "@react-navigation/native";
import { getPriceRangeStore } from "../../../hooks/network/serverApi";

// 1. 인터페이스 정의
export interface Store {
  storeId: number;
  name: string;
  distance: number;
  event: string;
  intro: string;
  imgName: string;
  imgPath: string;
}

export interface PriceRangeStoreResponse {
  priceRangeStores: Store[];
}

// 라우트 파라미터 타입 정의
type ParamList = {
  PriceRange: {
    minPrice: number;
    maxPrice: number;
  };
};

const PriceRangeStorePage = () => {
  // 이전 화면에서 넘어온 파라미터 추출 (navigate('PriceRangeStorePage', { minPrice: 10000, maxPrice: 30000 }) 형태로 넘어왔다고 가정)
  const route = useRoute<RouteProp<ParamList, "PriceRange">>();
  const { minPrice, maxPrice } = route.params || { minPrice: 0, maxPrice: 0 }; 

  const [stores, setStores] = useState<Store[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // 2. 파라미터로 받은 가격을 바탕으로 데이터 불러오기
  useEffect(() => {
    const fetchStores = async () => {
      setIsLoading(true);
      
      // 전달받은 minPrice와 maxPrice를 API 함수에 인자로 넘겨줍니다.
      const data: PriceRangeStoreResponse | undefined = await getPriceRangeStore(minPrice, maxPrice);
      
      if (data && data.priceRangeStores) {
        setStores(data.priceRangeStores);
      }
      setIsLoading(false);
    };

    fetchStores();
  }, [minPrice, maxPrice]); // 가격 조건이 바뀔 때마다 다시 호출되도록 의존성 배열에 추가

  // 3. 거리 변환 로직 (m -> km)
  const formatDistance = (distanceInMeters: number) => {
    if (distanceInMeters >= 1000) {
      return `${(distanceInMeters / 1000).toFixed(1)}km`;
    }
    return `${distanceInMeters}m`;
  };

  // 숫자를 천 단위 콤마(,) 형식으로 변환해주는 헬퍼 함수 (예: 10000 -> 10,000)
  const formatPrice = (price: number) => {
    return price.toLocaleString('ko-KR');
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#9b59b6" />
        <Text style={{ marginTop: 10 }}>조건에 맞는 가게를 검색 중입니다...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* 검색한 가격대를 타이틀에 표시 */}
      <Text style={styles.pageTitle}>
        {formatPrice(minPrice)}원 ~ {formatPrice(maxPrice)}원 가게
      </Text>
      
      <View style={styles.listContainer}>
        {stores.length > 0 ? (
          stores.map((store) => (
            <View key={store.storeId} style={styles.card}>
              <Image
                source={{ uri: store.imgPath }}
                style={styles.image}
              />
              
              <View style={styles.infoContainer}>
                <Text style={styles.storeName}>
                  {store.name}{" "}
                  <Text style={styles.distanceText}>
                    ({formatDistance(store.distance)})
                  </Text>
                </Text>
                <Text style={styles.eventText}>{store.event}</Text>
                <Text style={styles.introText} numberOfLines={2} ellipsizeMode="tail">
                  {store.intro}
                </Text>
              </View>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>해당 가격대의 가게가 없습니다.</Text>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  listContainer: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  card: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: "#f0f0f0", 
  },
  infoContainer: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "center",
  },
  storeName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 4,
  },
  distanceText: {
    fontSize: 14,
    color: "#888",
    fontWeight: "normal",
  },
  eventText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#9b59b6", // 보라색 톤으로 설정
    marginBottom: 4,
  },
  introText: {
    fontSize: 14,
    color: "#555",
  },
  emptyText: {
    textAlign: "center",
    color: "#888",
    marginTop: 20,
  },
});

export default PriceRangeStorePage;