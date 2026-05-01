import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList } from '../../navigations/types';
import { SafeAreaHeaderView } from '../../components/headers/SafeAreaHeaderView';
import { useNavigation } from '@react-navigation/native';
import { PostSummary } from '../../type/PostType';
import { ActivityIndicator, Dimensions, FlatList, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { RootStackNavigationProp } from '../../navigations/NavigationProps';
import { SearchButton } from '../../components/headers/SearchButton';
import { PrimaryColor } from '../../styles/colors/Primary';


type PostsProps = NativeStackScreenProps<MainTabParamList, 'Posts'>;

const screenWidth = Dimensions.get('window').width;

function SearchScreen({}: PostsProps) {
  const navigation = useNavigation<RootStackNavigationProp>();

  const navigateToSearchScreen = () => {
    navigation.navigate('Search');
  };

    // 목록 렌더링
  const renderItem = ({ item }: { item: PostSummary }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('Post', { postId: item.id })}
    >
      <Image source={{ uri: item.thumbnail }} style={styles.image} />
    </TouchableOpacity>
  );

  return (
    <>
      <SafeAreaHeaderView white={true}/>
      <View style={styles.searchButtonContainer}>
        <SearchButton onPress={() => navigateToSearchScreen()} />
      </View>
      <View style={styles.container}>
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          onEndReached={fetchPosts}
          onEndReachedThreshold={0.5}
          numColumns={3}
          ListFooterComponent={
            loading ? <ActivityIndicator color="#000" /> : null
          }
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchButtonContainer: {
    backgroundColor: PrimaryColor.WHITE,
    paddingBottom: 8,
    paddingHorizontal: 16,
  },
  image: {
    width: screenWidth / 3,
    height: 200,
  },
});



export default SearchScreen;
