import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, StyleSheet, ActivityIndicator } from "react-native";
import { getNewStore } from "../../../hooks/network/serverApi";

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

export interface NewStoreResponse {
  newStore: Store[];
}

const NewStorePage = () => {
  // 상태 관리: 새로운 가게 목록과 로딩 상태
  const [stores, setStores] = useState<Store[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // 2. 페이지 진입 시 데이터 불러오기
  useEffect(() => {
    const fetchStores = async () => {
      setIsLoading(true);
      // 서버 통신 함수 호출
      const data: NewStoreResponse | undefined = await getNewStore();
      
      // 응답 데이터가 있고, newStore 배열이 존재하는지 확인 후 상태 업데이트
      if (data && data.newStore) {
        setStores(data.newStore);
      }
      setIsLoading(false);
    };

    fetchStores();
  }, []);

  // 3. 거리 변환 로직 (m -> km)
  const formatDistance = (distanceInMeters: number) => {
    if (distanceInMeters >= 1000) {
      return `${(distanceInMeters / 1000).toFixed(1)}km`;
    }
    return `${distanceInMeters}m`;
  };

  // 4. 로딩 화면 렌더링
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2ecc71" />
        <Text style={{ marginTop: 10 }}>새로운 가게를 불러오는 중입니다...</Text>
      </View>
    );
  }

  // 5. 화면 렌더링 (ScrollView 및 map 함수 사용)
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.pageTitle}>새로 오픈한 가게</Text>
      
      <View style={styles.listContainer}>
        {stores.length > 0 ? (
          stores.map((store) => (
            <View key={store.storeId} style={styles.card}>
              {/* 가게 이미지 */}
              <Image
                source={{ uri: store.imgPath }}
                style={styles.image}
              />
              
              {/* 가게 상세 정보 */}
              <View style={styles.infoContainer}>
                <Text style={styles.storeName}>
                  {store.name}{" "}
                  <Text style={styles.distanceText}>
                    ({formatDistance(store.distance)})
                  </Text>
                </Text>
                {/* 이벤트 또는 새 가게 안내 텍스트 */}
                <Text style={styles.eventText}>{store.event}</Text>
                <Text style={styles.introText} numberOfLines={2} ellipsizeMode="tail">
                  {store.intro}
                </Text>
              </View>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>현재 새로 오픈한 가게가 없습니다.</Text>
        )}
      </View>
    </ScrollView>
  );
};

// 6. StyleSheet를 이용한 스타일링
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
    fontSize: 24,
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
    // 그림자 효과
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
    color: "#27ae60", // '새로운' 느낌을 주기 위해 초록색 톤으로 설정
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

export default NewStorePage;