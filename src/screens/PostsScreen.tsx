import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, TextInput, TouchableOpacity, View, Button } from 'react-native';
import { fetchPosts } from '../services/api';
import { Post } from '../types/post';
import PostCard from '../components/PostCard';
import { useAsyncStorage } from '../hooks/useAsyncStorage';

const SEARCH_HISTORY_KEY = 'search_history';
const MAX_HISTORY = 5;

export const PostsScreen: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [search, setSearch] = useState<string>('');
  const [showHistory, setShowHistory] = useState<boolean>(false);
  
  const { value: searchHistory, setValue: saveSearchHistory } = useAsyncStorage<string[]>(SEARCH_HISTORY_KEY, []);
  const isInitialMount = useRef(true);

  // Debug: Log search history changes
  useEffect(() => {
    console.log('Search History:', searchHistory);
  }, [searchHistory]);

  const load = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      const data = await fetchPosts();
      setPosts(data);
      setError(null); // Clear any previous errors on success
    } catch (e) {
      setError('Unable to fetch posts. Check your network connection.');
      setPosts([]); // Clear posts on error to prevent showing stale data
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Initialize: load posts
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // Skip the initial mount to prevent auto-restoration
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
  }, []);

  const addToHistory = useCallback((query: string) => {
    if (!query.trim()) return;
    
    const trimmedQuery = query.trim();
    const newHistory = [trimmedQuery, ...searchHistory.filter(q => q !== trimmedQuery)].slice(0, MAX_HISTORY);
    saveSearchHistory(newHistory);
  }, [searchHistory, saveSearchHistory]);

  const handleSearchChange = useCallback((text: string) => {
    setSearch(text);
  }, []);

  const handleSearchSubmit = useCallback(() => {
    if (search.trim()) {
      addToHistory(search);
      setShowHistory(false);
    }
  }, [search, addToHistory]);

  const selectHistoryItem = useCallback((item: string) => {
    setSearch(item);
    setShowHistory(false);
  }, []);

  const clearHistory = useCallback(() => {
    saveSearchHistory([]);
    setShowHistory(false);
  }, [saveSearchHistory]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(p => p.title.toLowerCase().includes(q));
  }, [posts, search]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }, [load]);

  const renderItem = ({ item, index }: { item: Post; index: number }) => (
    <PostCard title={item.title} body={item.body} index={index} />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Posts</Text>
      <View style={styles.searchContainer}>
        <TextInput
          value={search}
          onChangeText={handleSearchChange}
          onSubmitEditing={handleSearchSubmit}
          onFocus={() => setShowHistory(true)}
          onBlur={() => setTimeout(() => setShowHistory(false), 200)}
          placeholder="Search by title"
          placeholderTextColor="#888"
          style={styles.search}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
        />
        {search.length > 0 && (
          <TouchableOpacity 
            style={styles.clearButton}
            onPress={() => {
              setSearch('');
              setShowHistory(false);
            }}
          >
            <Text style={styles.clearButtonText}>✕</Text>
          </TouchableOpacity>
        )}
        
        {showHistory && (
          <View style={styles.historyDropdown}>
            <View style={styles.historyHeader}>
              <Text style={styles.historyTitle}>Recent Searches</Text>
              {searchHistory.length > 0 && (
                <TouchableOpacity onPress={clearHistory}>
                  <Text style={styles.clearHistoryText}>Clear</Text>
                </TouchableOpacity>
              )}
            </View>
            {searchHistory.length > 0 ? (
              searchHistory.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.historyItem}
                  onPress={() => selectHistoryItem(item)}
                >
                  <Text style={styles.historyIcon}>🔍</Text>
                  <Text style={styles.historyText}>{item}</Text>
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.emptyHistory}>
                <Text style={styles.emptyHistoryText}>No recent searches</Text>
                <Text style={styles.emptyHistoryHint}>Type and press Enter to save searches</Text>
              </View>
            )}
          </View>
        )}
      </View>

      {loading && posts.length === 0 ? (
        <View style={styles.center}> 
          <ActivityIndicator size="large" />
          <Text style={styles.muted}>Loading posts...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.errorIcon}>📡</Text>
          <Text style={styles.error}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={load}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={filtered.length === 0 ? styles.listEmptyContainer : undefined}
          ListEmptyComponent={
            <Text style={styles.muted}>No posts found.</Text>
          }
          keyboardShouldPersistTaps="handled"
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  header: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  searchContainer: {
    position: 'relative',
    marginBottom: 12,
    zIndex: 1000,
  },
  search: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    paddingRight: 40,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  clearButton: {
    position: 'absolute',
    right: 10,
    top: 10,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ddd',
    borderRadius: 12,
  },
  clearButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  historyDropdown: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    maxHeight: 250,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  historyTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#888',
    textTransform: 'uppercase',
  },
  clearHistoryText: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '600',
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  historyIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  historyText: {
    fontSize: 15,
    color: '#333',
    flex: 1,
  },
  emptyHistory: {
    paddingVertical: 20,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  emptyHistoryText: {
    fontSize: 14,
    color: '#999',
    marginBottom: 4,
  },
  emptyHistoryHint: {
    fontSize: 12,
    color: '#bbb',
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  muted: { color: '#666', marginTop: 8 },
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  error: { 
    color: '#B00020', 
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 20,
    lineHeight: 24,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  listEmptyContainer: { flexGrow: 1, justifyContent: 'center', alignItems: 'center' },
});

export default PostsScreen;
