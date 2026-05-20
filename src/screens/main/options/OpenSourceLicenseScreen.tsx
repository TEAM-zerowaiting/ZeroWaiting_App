import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { RootStackNavigationProp } from '../../../../navigations/NavigationProps';

interface License {
  id: number;
  name: string;
  version: string;
  license: string;
  description: string;
  url: string;
}

const LICENSES: License[] = [
  {
    id: 1,
    name: 'React Native',
    version: '0.79.2',
    license: 'MIT License',
    url: 'https://github.com/facebook/react-native',
    description: 'Copyright (c) Meta Platforms, Inc. and affiliates.\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software.',
  },
  {
    id: 2,
    name: 'React Navigation',
    version: '7.x',
    license: 'MIT License',
    url: 'https://github.com/react-navigation/react-navigation',
    description: 'Copyright (c) 2017 React Navigation Contributors\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction.',
  },
  {
    id: 3,
    name: 'react-native-maps',
    version: '1.18.0',
    license: 'MIT License',
    url: 'https://github.com/react-native-maps/react-native-maps',
    description: 'Copyright (c) 2015 Airbnb\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction.',
  },
  {
    id: 4,
    name: 'react-native-firebase',
    version: '24.0.0',
    license: 'Apache License 2.0',
    url: 'https://github.com/invertase/react-native-firebase',
    description: 'Copyright (c) 2016-present Invertase Limited\n\nLicensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License.',
  },
  {
    id: 5,
    name: 'react-native-permissions',
    version: '5.x',
    license: 'MIT License',
    url: 'https://github.com/zoontek/react-native-permissions',
    description: 'Copyright (c) 2018 Mathieu Acthernoene\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction.',
  },
  {
    id: 6,
    name: 'react-native-vector-icons',
    version: '10.x',
    license: 'MIT License',
    url: 'https://github.com/oblador/react-native-vector-icons',
    description: 'Copyright (c) 2015 Joel Arvidsson\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction.',
  },
  {
    id: 7,
    name: 'react-native-image-picker',
    version: '7.x',
    license: 'MIT License',
    url: 'https://github.com/react-native-image-picker/react-native-image-picker',
    description: 'Copyright (c) 2015-present, Facebook, Inc.\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction.',
  },
  {
    id: 8,
    name: '@react-native-async-storage/async-storage',
    version: '2.x',
    license: 'MIT License',
    url: 'https://github.com/react-native-async-storage/async-storage',
    description: 'Copyright (c) 2015-present, Facebook, Inc.\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction.',
  },
  {
    id: 9,
    name: 'react-native-safe-area-context',
    version: '5.x',
    license: 'MIT License',
    url: 'https://github.com/th3rdwave/react-native-safe-area-context',
    description: 'Copyright (c) 2019 Th3rd Wave\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction.',
  },
  {
    id: 10,
    name: 'react-native-keychain',
    version: '9.x',
    license: 'MIT License',
    url: 'https://github.com/oblador/react-native-keychain',
    description: 'Copyright (c) 2015 Joel Arvidsson\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction.',
  },
  {
    id: 11,
    name: 'react-native-gesture-handler',
    version: '2.x',
    license: 'MIT License',
    url: 'https://github.com/software-mansion/react-native-gesture-handler',
    description: 'Copyright (c) 2016 Software Mansion\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction.',
  },
  {
    id: 12,
    name: 'react-native-screens',
    version: '4.x',
    license: 'MIT License',
    url: 'https://github.com/software-mansion/react-native-screens',
    description: 'Copyright (c) 2018 Software Mansion\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction.',
  },
  {
    id: 13,
    name: '@react-native-seoul/kakao-login',
    version: '5.x',
    license: 'MIT License',
    url: 'https://github.com/react-native-seoul/react-native-kakao-login',
    description: 'Copyright (c) 2019 React Native Seoul\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction.',
  },
  {
    id: 14,
    name: 'react-native-naver-login',
    version: '3.x',
    license: 'MIT License',
    url: 'https://github.com/dooboolab-community/react-native-naver-login',
    description: 'Copyright (c) 2019 dooboolab\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction.',
  },
];

function OpenSourceLicenseScreen() {
  const navigation = useNavigation<RootStackNavigationProp>();
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const handlePress = (id: number) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  const renderItem = ({ item }: { item: License }) => {
    const expanded = expandedId === item.id;

    return (
      <TouchableOpacity
        style={styles.item}
        onPress={() => handlePress(item.id)}
        activeOpacity={0.7}
      >
        <View style={styles.itemHeader}>
          <View style={styles.itemLeft}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemVersion}>v{item.version}</Text>
          </View>
          <View style={styles.itemRight}>
            <Text style={styles.itemLicense}>{item.license}</Text>
            <Icon
              name={expanded ? 'chevron-up' : 'chevron-down'}
              size={16}
              color="#AAAAAA"
              style={{ marginLeft: 6 }}
            />
          </View>
        </View>

        {expanded && (
          <View style={styles.itemDetail}>
            <Text style={styles.itemUrl}>{item.url}</Text>
            <Text style={styles.itemDescription}>{item.description}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* 헤더 */}
      <View style={styles.header}>
        <View style={{ width: 24 }} />
        <Text style={styles.headerTitle}>오픈소스 라이선스</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <Icon name="close" size={24} color="#1A1A1A" />
        </TouchableOpacity>
      </View>

      {/* 안내 */}
      <View style={styles.notice}>
        <Text style={styles.noticeText}>
          본 앱은 아래의 오픈소스 소프트웨어를 사용합니다.{'\n'}
          각 항목을 탭하면 라이선스 전문을 확인할 수 있습니다.
        </Text>
      </View>

      <FlatList
        data={LICENSES}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
}

export default OpenSourceLicenseScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },

  notice: {
    backgroundColor: '#F8F8F8', paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: '#F0F0F0',
  },
  noticeText: { fontSize: 12, color: '#888888', lineHeight: 18 },

  listContent: { paddingBottom: 40 },
  separator: { height: 1, backgroundColor: '#F0F0F0' },

  item: { paddingHorizontal: 16, paddingVertical: 14 },
  itemHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  itemLeft: { flex: 1, gap: 2 },
  itemName: { fontSize: 15, fontWeight: '600', color: '#1A1A1A' },
  itemVersion: { fontSize: 12, color: '#AAAAAA' },
  itemRight: { flexDirection: 'row', alignItems: 'center' },
  itemLicense: { fontSize: 12, color: '#7B2FBE', fontWeight: '500' },

  itemDetail: {
    marginTop: 12, backgroundColor: '#F8F8F8',
    borderRadius: 10, padding: 12, gap: 8,
  },
  itemUrl: { fontSize: 12, color: '#7B2FBE' },
  itemDescription: { fontSize: 12, color: '#555555', lineHeight: 18 },
});