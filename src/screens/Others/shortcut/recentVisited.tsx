import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, StyleSheet, ActivityIndicator } from "react-native";
import { getRecentVisitedStore } from "../../../hooks/network/serverApi";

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

export interface RecentVisitedStoreResponse {
  // 수정된 올바른 스펠링 반영
  recentVisitedStore: Store[];
}

const RecentVisitedStorePage = () => {
  const [stores, setStores] = useState<Store[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // 2. 페이지 진입 시 데이터 불러오기
  useEffect(() => {
    const fetchStores = async () => {
      setIsLoading(true);
      
      const data: RecentVisitedStoreResponse | undefined = await getRecentVisitedStore();
      
      // 수정된 recentVisitedStore 속성명으로 데이터 매핑
      if (data && data.recentVisitedStore) {
        setStores(data.recentVisitedStore);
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

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#e67e22" />
        <Text style={{ marginTop: 10 }}>최근 방문한 가게를 불러오는 중입니다...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.pageTitle}>최근 방문한 가게</Text>
      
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
          <Text style={styles.emptyText}>최근 방문한 가게가 없습니다.</Text>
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
    color: "#e67e22", 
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

export default RecentVisitedStorePage;