
import React, { useRef, useState } from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import Video from 'react-native-video';
import { useRoute, RouteProp } from '@react-navigation/native';
import Orientation from 'react-native-orientation-locker';

type RootStackParamList = {
  VideoPlayer: { channel: { name: string; url: string; category: string } };
};

type VideoPlayerScreenRouteProp = RouteProp<RootStackParamList, 'VideoPlayer'>;

const VideoPlayerScreen: React.FC = () => {
  const route = useRoute<VideoPlayerScreenRouteProp>();
  const { channel } = route.params;
  const videoRef = useRef<Video>(null);
  const [paused, setPaused] = useState(false);
  const [loading, setLoading] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);

  const togglePlayPause = () => {
    setPaused(!paused);
  };

  const onBuffer = ({ isBuffering }: { isBuffering: boolean }) => {
    setLoading(isBuffering);
  };

  const onError = (error: any) => {
    console.error('Video error:', error);
    setLoading(false);
  };

  const toggleFullscreen = () => {
    if (fullscreen) {
      Orientation.lockToPortrait();
    } else {
      Orientation.lockToLandscape();
    }
    setFullscreen(!fullscreen);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.channelTitle}>{channel.name}</Text>
      <View style={styles.videoContainer}>
        <Video
          ref={videoRef}
          source={{ uri: channel.url }}
          style={styles.videoPlayer}
          resizeMode="contain"
          onBuffer={onBuffer}
          onError={onError}
          paused={paused}
          controls={true} // Built-in controls for simplicity
          // Adicionar suporte a múltiplos áudios e legendas aqui, se a biblioteca permitir
          // textTracks={[{ title: 'English', language: 'en', type: 'vtt', uri: 'http://example.com/en.vtt' }]}
          // selectedTextTrack={{ type: 'language', value: 'en' }}
          // audioTracks={[{ title: 'English', language: 'en' }]}
          // selectedAudioTrack={{ type: 'language', value: 'en' }}
        />
        {loading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#fff" />
          </View>
        )}
      </View>
      {/* Controles personalizados podem ser adicionados aqui, se os controles nativos não forem suficientes */}
      {/* <View style={styles.controls}>
        <TouchableOpacity onPress={togglePlayPause} style={styles.controlButton}>
          <Text style={styles.controlButtonText}>{paused ? 'Play' : 'Pause'}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={toggleFullscreen} style={styles.controlButton}>
          <Text style={styles.controlButtonText}>{fullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</Text>
        </TouchableOpacity>
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  channelTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  videoContainer: {
    width: '100%',
    height: Dimensions.get('window').width * (9 / 16), // 16:9 aspect ratio
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoPlayer: {
    width: '100%',
    height: '100%',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controls: {
    flexDirection: 'row',
    marginTop: 20,
  },
  controlButton: {
    backgroundColor: '#333',
    padding: 10,
    marginHorizontal: 10,
    borderRadius: 5,
  },
  controlButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default VideoPlayerScreen;

