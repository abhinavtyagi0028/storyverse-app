import React, { useEffect, useRef, useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
  useWindowDimensions,
} from "react-native";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "./Icon";
import { tracks } from "./catalog";
import {
  Art,
  Label,
  Kicker,
  Tap,
  CircleButton,
  MenuRow,
  c,
  row,
  grow,
  center,
  panel,
} from "./ui";

const time = (n) =>
  Math.floor(n / 60) + ":" + String(Math.floor(n % 60)).padStart(2, "0");
export default function Player({
  track,
  open,
  setOpen,
  play,
  data,
  update,
  toggle,
  request,
}) {
  const player = useAudioPlayer(track.audio, { updateInterval: 250 }),
    status = useAudioPlayerStatus(player);
  const [queue, setQueue] = useState(false),
    [sleep, setSleep] = useState(0),
    [bar, setBar] = useState(0);
  const { width, height } = useWindowDimensions(),
    artWidth = Math.min(width * 0.78, 330, height * 0.43);
  const duration = status.duration || 0,
    pos = status.currentTime || 0,
    fraction = duration ? Math.min(pos / duration, 1) : 0;
  const resume = useRef(data.positions[track.id] || 0),
    started = useRef(false),
    lastBucket = useRef(-1);
  function remember(n) {
    update((d) => ({ ...d, positions: { ...d.positions, [track.id]: n } }));
  }
  useEffect(() => {
    if (!status.isLoaded || started.current) return;
    started.current = true;
    let alive = true;
    (async () => {
      if (resume.current > 0 && resume.current < duration - 1)
        await player.seekTo(resume.current);
      if (alive) player.play();
    })().catch(() => {});
    return () => {
      alive = false;
    };
  }, [player, status.isLoaded]);
  useEffect(() => {
    if (status.isLoaded) player.setPlaybackRate(data.rate);
  }, [player, status.isLoaded, data.rate]);
  const lastRequest = useRef(request);
  useEffect(() => {
    if (lastRequest.current === request) return;
    lastRequest.current = request;
    if (status.didJustFinish || pos >= duration - 0.2) {
      player.seekTo(0).then(() => player.play());
    } else player.play();
  }, [request]);
  useEffect(() => {
    if (!started.current || !status.isLoaded) return;
    if (status.didJustFinish) {
      lastBucket.current = -1;
      remember(0);
      return;
    }
    const bucket = Math.floor(pos / 2);
    if (status.playing && bucket !== lastBucket.current) {
      lastBucket.current = bucket;
      remember(pos);
    }
  }, [status.currentTime, status.didJustFinish, status.playing]);
  useEffect(() => {
    if (!sleep) return;
    const timeout = setTimeout(
      () => {
        player.pause();
        setSleep(0);
      },
      Math.max(0, sleep - Date.now()),
    );
    return () => clearTimeout(timeout);
  }, [sleep, player]);
  async function transport() {
    if (status.playing) {
      player.pause();
      remember(pos);
    } else {
      if (status.didJustFinish || (duration && pos >= duration - 0.2))
        await player.seekTo(0);
      player.play();
    }
  }
  function seek(n) {
    if (duration)
      player.seekTo(Math.min(duration, Math.max(n, 0))).catch(() => {});
  }
  const heart = data.favorites.includes(track.series),
    download = data.downloads.includes(track.id);
  if (!open)
    return (
      <View
        style={[
          row,
          {
            backgroundColor: "#1a1726",
            padding: 7,
            marginHorizontal: 9,
            borderRadius: 15,
          },
        ]}
      >
        <Tap
          label="Open audio player"
          onPress={() => setOpen(true)}
          style={[row, grow]}
        >
          <Art
            track={track}
            style={{ width: 48, height: 48, borderRadius: 9 }}
          />
          <View style={grow}>
            <Label bold>{track.episode}</Label>
            <Label size={10} color={c.muted}>
              {track.title} · E{track.number}
            </Label>
            <View style={{ height: 2, backgroundColor: c.line, marginTop: 5 }}>
              <View
                style={{
                  width: fraction * 100 + "%",
                  height: 2,
                  backgroundColor: c.lilac,
                }}
              />
            </View>
          </View>
        </Tap>
        <CircleButton
          icon={status.playing ? "pause" : "play"}
          label={status.playing ? "Pause" : "Play"}
          onPress={transport}
          bg="white"
          color={c.bg}
        />
      </View>
    );
  const next = tracks[(tracks.indexOf(track) + 1) % tracks.length];
  const upNext = track.id === "kingdom" ? tracks[5] : next;
  const tools = [
    [
      "Speed",
      null,
      () => {
        const rates = [1, 1.25, 1.5, 2];
        update((d) => ({
          ...d,
          rate: rates[(rates.indexOf(d.rate) + 1) % rates.length],
        }));
      },
    ],
    [
      sleep ? "Sleep on" : "Sleep",
      "moon",
      () =>
        Alert.alert("Sleep timer", "Pause playback after…", [
          { text: "5 minutes", onPress: () => setSleep(Date.now() + 300000) },
          { text: "15 minutes", onPress: () => setSleep(Date.now() + 900000) },
          { text: "Turn off", onPress: () => setSleep(0) },
        ]),
    ],
    ["Queue", "list", () => setQueue(!queue)],
    [
      download ? "Saved" : "Download",
      "download",
      () => toggle("downloads", track.id),
    ],
  ];
  return (
    <View style={{ flex: 1, backgroundColor: "#0b0911" }}>
      <Art
        track={track}
        blurRadius={40}
        style={[
          StyleSheet.absoluteFill,
          { opacity: 0.18, width: "100%", height: "100%" },
        ]}
      />
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 18 }}
      >
        <View style={[row, { marginBottom: 24 }]}>
          <CircleButton
            icon="back"
            label="Minimize player"
            bg="transparent"
            onPress={() => {
              setQueue(false);
              setOpen(false);
            }}
          />
          <View style={[grow, center]}>
            <Kicker color={c.muted}>NOW PLAYING</Kicker>
            <Label bold>{track.title}</Label>
          </View>
          <CircleButton
            icon="more"
            label="Series options"
            bg="transparent"
            onPress={() =>
              Alert.alert(track.title, track.genre, [
                {
                  text: data.following.includes(track.series)
                    ? "Unfollow series"
                    : "Follow series",
                  onPress: () => toggle("following", track.series),
                },
                { text: "Cancel", style: "cancel" },
              ])
            }
          />
        </View>
        {queue ? (
          <>
            <Label heading size={22}>
              Playback queue
            </Label>
            {[upNext, ...tracks.filter((t) => t !== upNext && t !== track)].map(
              (t) => (
                <MenuRow
                  key={t.id}
                  icon="play"
                  title={t.episode}
                  sub={t.title}
                  onPress={() => {
                    setQueue(false);
                    play(t);
                  }}
                />
              ),
            )}
            <Tap onPress={() => setQueue(false)} style={panel}>
              <Label>Back to player</Label>
            </Tap>
          </>
        ) : (
          <>
            <Art
              track={track}
              style={{
                width: artWidth,
                height: artWidth,
                borderRadius: 25,
                alignSelf: "center",
              }}
            />
            <View style={[row, { marginTop: 27 }]}>
              <View style={grow}>
                <Kicker>EPISODE {String(track.number).padStart(2, "0")}</Kicker>
                <Label heading size={21} style={{ marginVertical: 4 }}>
                  {track.episode}
                </Label>
                <Label size={11} color={c.muted}>
                  Narrated preview
                </Label>
              </View>
              <CircleButton
                icon="heart"
                label={heart ? "Remove favorite" : "Add favorite"}
                fill={heart}
                color={c.pink}
                bg="transparent"
                onPress={() => toggle("favorites", track.series)}
              />
            </View>
            <Tap
              label="Seek through preview"
              onPress={(e) =>
                bar && seek((duration * e.nativeEvent.locationX) / bar)
              }
              onLayout={(e) => setBar(e.nativeEvent.layout.width)}
              style={{ paddingVertical: 12, marginTop: 10 }}
            >
              <View
                pointerEvents="none"
                style={{
                  height: 4,
                  borderRadius: 4,
                  backgroundColor: "#3f3f46",
                }}
              >
                <LinearGradient
                  colors={[c.purple, c.pink]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{ height: 4, width: fraction * 100 + "%" }}
                />
                <View
                  style={{
                    position: "absolute",
                    left: fraction * 100 + "%",
                    top: -3,
                    marginLeft: -5,
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: "white",
                  }}
                />
              </View>
            </Tap>
            <View style={[row, { justifyContent: "space-between" }]}>
              <Label size={10} color={c.muted}>
                {time(pos)}
              </Label>
              <Label size={10} color={c.muted}>
                {time(duration)}
              </Label>
            </View>
            <View style={[row, center, { gap: 40, marginVertical: 16 }]}>
              <CircleButton
                icon="rewind"
                label="Back 15 seconds"
                onPress={() => seek(pos - 15)}
                bg="transparent"
              />
              <CircleButton
                icon={status.playing ? "pause" : "play"}
                label={status.playing ? "Pause" : "Play"}
                bg="white"
                color={c.bg}
                fill={!status.playing}
                size={66}
                onPress={transport}
              />
              <CircleButton
                icon="forward"
                label="Forward 15 seconds"
                onPress={() => seek(pos + 15)}
                bg="transparent"
              />
            </View>
            <View
              style={[
                row,
                {
                  justifyContent: "space-around",
                  borderTopWidth: 1,
                  borderColor: c.line,
                  paddingTop: 15,
                },
              ]}
            >
              {tools.map(([label, icon, act]) => (
                <Tap
                  key={icon || label}
                  style={[center, { gap: 5, minWidth: 44, minHeight: 44 }]}
                  onPress={act}
                >
                  {icon ? (
                    <Icon name={icon} color={c.muted} />
                  ) : (
                    <Label bold>{data.rate}×</Label>
                  )}
                  <Label size={10} color={c.muted}>
                    {label}
                  </Label>
                </Tap>
              ))}
            </View>
            {height >= 880 && (
              <Tap
                onPress={() => play(upNext)}
                style={[panel, { marginTop: 15 }]}
              >
                <Kicker>UP NEXT</Kicker>
                <Label>{upNext.episode}</Label>
              </Tap>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}
