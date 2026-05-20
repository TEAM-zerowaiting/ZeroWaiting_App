import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, StyleSheet, ActivityIndicator } from "react-native";
import { getTimeAttackStore } from "../../../hooks/network/serverApi";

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

export interface TimeAttackResponse {
  timeAttackStores: Store[];
}

const TimeAttackPage = () => {
  const [stores, setStores] = useState<Store[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // 2. 데이터 불러오기
  useEffect(() => {
    const fetchStores = async () => {
      setIsLoading(true);
      const data: TimeAttackResponse | undefined = await getTimeAttackStore();
      
      if (data && data.timeAttackStores) {
        setStores(data.timeAttackStores);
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

  // 로딩 화면
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={{ marginTop: 10 }}>데이터를 불러오는 중입니다...</Text>
      </View>
    );
  }

  // 4. 화면 렌더링 (ScrollView와 map 사용)
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.pageTitle}>타임어택 이벤트 가게</Text>
      
      <View style={styles.listContainer}>
        {stores.length > 0 ? (
          stores.map((store) => (
            <View key={store.storeId} style={styles.card}>
              {/* 이미지 컴포넌트: 웹의 src 대신 source={{ uri: ... }} 사용 */}
              <Image
                source={{ uri: store.imgPath }}
                style={styles.image}
              />
              
              {/* 가게 정보 */}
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
          <Text style={styles.emptyText}>현재 진행 중인 타임어택 가게가 없습니다.</Text>
        )}
      </View>
    </ScrollView>
  );
};

// 5. StyleSheet를 이용한 스타일링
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
    paddingBottom: 40, // 스크롤 여백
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
    gap: 16, // RN 0.71 이상부터 flexbox gap 지원
  },
  card: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
    backgroundColor: "#fff",
    // 그림자 효과 (iOS & Android)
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
    backgroundColor: "#f0f0f0", // 이미지 로딩 전 배경색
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
    color: "#e74c3c",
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

export default TimeAttackPage;