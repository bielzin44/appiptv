
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';

interface Channel {
  name: string;
  url: string;
  category: string;
}

const ChannelListScreen: React.FC = () => {
  const navigation = useNavigation();
  const [channels, setChannels] = useState<Channel[]>([]);
  const [filteredChannels, setFilteredChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchText, setSearchText] = useState<string>('');

  useEffect(() => {
    const fetchChannels = async () => {
      try {
        // TODO: Implement real authentication and token storage
        const username = 'user';
        const password = 'password';
        const credentials = btoa(`${username}:${password}`);

        const loginResponse = await fetch('http://localhost:8000/token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: `username=${username}&password=${password}`,
        });

        if (!loginResponse.ok) {
          throw new Error('Failed to authenticate');
        }

        const loginData = await loginResponse.json();
        const token = loginData.access_token;

        const response = await fetch('http://localhost:8000/channels', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (!response.ok) {
          throw new Error('Failed to fetch channels');
        }
        const data: Channel[] = await response.json();
        setChannels(data);
        setFilteredChannels(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchChannels();
  }, []);

  useEffect(() => {
    const lowercasedSearchText = searchText.toLowerCase();
    const filtered = channels.filter(channel =>
      channel.name.toLowerCase().includes(lowercasedSearchText) ||
      channel.category.toLowerCase().includes(lowercasedSearchText)
    );
    setFilteredChannels(filtered);
  }, [searchText, channels]);

  const renderChannelItem = ({ item }: { item: Channel }) => (
    <TouchableOpacity onPress={() => navigation.navigate('VideoPlayer', { channel: item })} style={styles.channelItem}>
      <Text style={styles.channelName}>{item.name}</Text>
      <Text style={styles.channelCategory}>{item.category}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Carregando canais...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Erro: {error}</Text>
        <Text style={styles.errorText}>Certifique-se de que o backend está rodando em http://localhost:8000</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Buscar canais..."
        placeholderTextColor="#888"
        value={searchText}
        onChangeText={setSearchText}
      />
      <FlatList
        data={filteredChannels}
        keyExtractor={(item) => item.url}
        renderItem={renderChannelItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    paddingTop: 20,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  loadingText: {
    marginTop: 10,
    color: '#fff',
    fontSize: 16,
  },
  errorText: {
    marginTop: 10,
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
  },
  searchInput: {
    height: 40,
    backgroundColor: '#333',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginHorizontal: 15,
    marginBottom: 15,
    color: '#fff',
    fontSize: 16,
  },
  channelItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    marginHorizontal: 15,
  },
  channelName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  channelCategory: {
    color: '#aaa',
    fontSize: 14,
    marginTop: 5,
  },
  listContent: {
    paddingBottom: 20,
  },
});

export default ChannelListScreen;

