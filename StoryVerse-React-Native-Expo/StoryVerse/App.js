import React, { useEffect, useState, useRef } from "react";
import {
  View,
  ScrollView,
  StatusBar,
  BackHandler,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setAudioModeAsync } from "expo-audio";
import { useFonts } from "expo-font";
import { Inter_400Regular } from "@expo-google-fonts/inter/400Regular";
import { Inter_700Bold } from "@expo-google-fonts/inter/700Bold";
import { PlusJakartaSans_800ExtraBold } from "@expo-google-fonts/plus-jakarta-sans/800ExtraBold";
import { featured, shows, tracks } from "./src/catalog";
import Icon from "./src/Icon";
import { Header, Label, Tap, MenuRow, c, row, grow, center } from "./src/ui";
import { Home, Explore } from "./src/Discovery";
import { Library, Rewards, Profile } from "./src/Account";
import Player from "./src/Player";
const initial = {
  favorites: shows.slice(0, 3).map((t) => t.id),
  following: ["heir", "maya"],
  downloads: [],
  history: [],
  positions: {},
  balance: 1350,
  streak: 5,
  lastClaim: "",
  name: "Amelia Morgan",
  rate: 1,
  notifications: true,
  family: false,
};
const tabs = [
  ["Home", "home"],
  ["Explore", "search"],
  ["Library", "library"],
  ["Rewards", "gift"],
  ["Profile", "user"],
];
const storageKey = "storyverse.local.v1";
export default function App() {
  const [fonts, fontError] = useFonts({
    Inter: Inter_400Regular,
    InterBold: Inter_700Bold,
    Jakarta: PlusJakartaSans_800ExtraBold,
  });
  const [data, update] = useState(initial),
    [ready, setReady] = useState(false),
    [tab, setTab] = useState("Home"),
    [detail, setDetail] = useState(""),
    [history, showHistory] = useState(false),
    [track, setTrack] = useState(null),
    [open, setOpen] = useState(false),
    [request, setRequest] = useState(0);
  const writes = useRef(Promise.resolve());
  useEffect(() => {
    let live = true;
    AsyncStorage.getItem(storageKey)
      .then((v) => {
        if (v && live) update({ ...initial, ...JSON.parse(v) });
      })
      .catch(() => {})
      .finally(() => {
        if (live) setReady(true);
      });
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  useEffect(() => {
    if (ready) {
      const snapshot = JSON.stringify(data);
      writes.current = writes.current
        .then(() => AsyncStorage.setItem(storageKey, snapshot))
        .catch(() => {});
    }
  }, [data, ready]);
  function select(k) {
    setTab(k);
    setDetail("");
    showHistory(false);
  }
  function back() {
    if (open) setOpen(false);
    else if (history) showHistory(false);
    else if (detail) setDetail("");
    else if (tab !== "Home") select("Home");
    else return false;
    return true;
  }
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", back);
    return () => sub.remove();
  }, [tab, detail, open, history]);
  function toggle(key, id) {
    update((d) => ({
      ...d,
      [key]: d[key].includes(id)
        ? d[key].filter((v) => v !== id)
        : [id, ...d[key]],
    }));
  }
  function play(t) {
    setTrack(t);
    setRequest((v) => v + 1);
    setOpen(true);
    update((d) => ({
      ...d,
      history: [t.id, ...d.history.filter((id) => id !== t.id)],
    }));
  }
  const shared = { data, update, play, toggle };
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
        <StatusBar barStyle="light-content" />
        {(!fonts && !fontError) || !ready ? (
          <View style={[grow, center]}>
            <ActivityIndicator color={c.lilac} />
          </View>
        ) : (
          <View
            style={{
              alignSelf: "center",
              width: "100%",
              maxWidth: 430,
              flex: 1,
            }}
          >
            <ScrollView
              style={{ display: open ? "none" : "flex" }}
              key={tab + (history ? "History" : "") + (detail || "")}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{
                paddingHorizontal: 18,
                paddingTop: 20,
                paddingBottom: 26,
              }}
            >
              <Header
                home={tab === "Home"}
                notify={() =>
                  Alert.alert(
                    "Notifications",
                    data.notifications
                      ? "You’re all caught up."
                      : "Personalized notifications are off.",
                  )
                }
              />
              {tab === "Home" && (
                <Home
                  play={play}
                  explore={() => select("Explore")}
                  favorite={data.favorites.includes(featured.id)}
                  toggle={() => toggle("favorites", featured.id)}
                  latest={tracks.find((t) => t.id === data.history[0])}
                />
              )}
              {tab === "Explore" && <Explore play={play} />}
              {tab === "Library" &&
                (history ? (
                  <>
                    <Tap onPress={() => showHistory(false)}>
                      <Label color={c.lilac}>‹ My Library</Label>
                    </Tap>
                    <Label heading size={24}>
                      Listening history
                    </Label>
                    {data.history.length ? (
                      data.history.map((id) => {
                        const t = tracks.find((x) => x.id === id);
                        return (
                          t && (
                            <MenuRow
                              key={id}
                              icon="play"
                              title={t.title}
                              sub={t.episode}
                              onPress={() => play(t)}
                            />
                          )
                        );
                      })
                    ) : (
                      <Label color={c.muted}>No listening history yet.</Label>
                    )}
                  </>
                ) : (
                  <Library {...shared} history={() => showHistory(true)} />
                ))}
              {tab === "Rewards" && <Rewards {...shared} />}
              {tab === "Profile" && (
                <Profile {...shared} detail={detail} setDetail={setDetail} />
              )}
            </ScrollView>
            {track && (
              <Player
                key={track.id}
                track={track}
                open={open}
                setOpen={setOpen}
                request={request}
                {...shared}
              />
            )}
            {!open && (
              <View
                style={[
                  row,
                  {
                    gap: 0,
                    height: 60,
                    paddingTop: 4,
                    backgroundColor: "#0d0d14",
                    borderTopWidth: 1,
                    borderColor: "#22212a",
                  },
                ]}
              >
                {tabs.map(([name, icon]) => (
                  <Tap
                    key={name}
                    accessibilityState={{ selected: tab === name }}
                    onPress={() => select(name)}
                    style={[grow, center, { gap: 4, height: "100%" }]}
                  >
                    <Icon
                      name={icon}
                      size={21}
                      color={tab === name ? c.lilac : "#777582"}
                      fill={tab === name && name === "Home"}
                    />
                    <Label size={9} color={tab === name ? "white" : c.muted}>
                      {name}
                    </Label>
                  </Tap>
                ))}
              </View>
            )}
          </View>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
