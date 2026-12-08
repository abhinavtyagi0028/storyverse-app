import React, { useState } from "react";
import { View, Alert, Share, Switch, TextInput } from "react-native";
import Icon from "./Icon";
import { shows, tracks } from "./catalog";
import {
  Art,
  Section,
  PageTitle,
  Label,
  Kicker,
  Tap,
  Gradient,
  Shelf,
  Primary,
  MenuRow,
  CircleButton,
  c,
  row,
  grow,
  panel,
  center,
} from "./ui";
export function Library({ data, play, history, toggle }) {
  const [tab, select] = useState("Favorites");
  const ids = {
    Favorites: data.favorites,
    Following: data.following,
    Downloads: data.downloads,
  }[tab];
  const items = ids
    .map((id) => tracks.find((t) => t.id === id))
    .filter(Boolean);
  return (
    <>
      <PageTitle>My Library</PageTitle>
      <View
        style={[
          row,
          {
            gap: 0,
            borderBottomWidth: 1,
            borderColor: c.line,
            marginBottom: 20,
          },
        ]}
      >
        {["Favorites", "Following", "Downloads"].map((t) => (
          <Tap
            key={t}
            onPress={() => select(t)}
            style={[
              grow,
              center,
              {
                padding: 11,
                borderBottomWidth: 2,
                borderColor: tab === t ? c.purple : "transparent",
              },
            ]}
          >
            <Label size={11} color={tab === t ? "white" : c.muted}>
              {t}
            </Label>
          </Tap>
        ))}
      </View>
      <Tap onPress={() => select("Downloads")}>
        <Gradient colors={["#211936", c.panel]} style={[panel, row]}>
          <Icon name="download" color={c.lilac} />
          <View style={grow}>
            <Label bold>Offline listening</Label>
            <Label size={10} color={c.muted}>
              {data.downloads.length} saved previews
            </Label>
          </View>
          <Icon name="chevron" size={16} />
        </Gradient>
      </Tap>
      <Section title={tab} />
      {items.map((t) => (
        <View
          key={t.id}
          style={[
            row,
            { paddingVertical: 8, borderBottomWidth: 1, borderColor: c.line },
          ]}
        >
          <Tap onPress={() => play(t)} style={[row, grow]}>
            <Art
              track={t}
              style={{ width: 65, height: 78, borderRadius: 11 }}
            />
            <View style={grow}>
              <Label bold>{t.title}</Label>
              <Label size={10} color={c.muted}>
                {t.genre} · Episode {t.number}
              </Label>
              <Label size={10} color={c.lilac}>
                {t.episode}
              </Label>
            </View>
          </Tap>
          <CircleButton
            icon="more"
            label={"Manage " + t.title}
            onPress={() =>
              Alert.alert(t.title, "Library options", [
                {
                  text: "Remove from " + tab,
                  onPress: () => toggle(tab.toLowerCase(), t.id),
                },
                { text: "Cancel", style: "cancel" },
              ])
            }
          />
        </View>
      ))}
      {!items.length && (
        <Label color={c.muted}>
          Your {tab.toLowerCase()} will appear here.
        </Label>
      )}
      <Section title="Recently played" action="History" onPress={history} />
      {data.history.length ? (
        <Shelf
          items={data.history
            .map((id) => tracks.find((t) => t.id === id))
            .filter(Boolean)}
          play={play}
        />
      ) : (
        <Label color={c.muted}>
          Play a story to start your listening history.
        </Label>
      )}
    </>
  );
}
const dayKey = (date = new Date()) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()].join("-");
const amounts = [10, 15, 20, 25, 30, 40, 100];
export function Rewards({ data, update }) {
  const now = new Date(),
    today = dayKey(now);
  now.setDate(now.getDate() - 1);
  const done = data.lastClaim === today;
  const streak =
    done || data.lastClaim === dayKey(now) || !data.lastClaim ? data.streak : 0;
  const day = done ? (streak + 6) % 7 : streak % 7,
    amount = amounts[day];
  function claim() {
    update((d) =>
      d.lastClaim === today
        ? d
        : {
            ...d,
            balance: d.balance + amount,
            streak: streak + 1,
            lastClaim: today,
          },
    );
  }
  return (
    <>
      <PageTitle>Rewards</PageTitle>
      <Gradient
        colors={["#3a2d1b", "#17151f"]}
        style={[
          panel,
          row,
          { padding: 21, borderRadius: 23, borderColor: "#fbbf2438" },
        ]}
      >
        <View style={grow}>
          <Kicker color={c.muted}>YOUR BALANCE</Kicker>
          <Label heading size={29}>
            <Label size={26} color={c.gold}>
              ◉{" "}
            </Label>
            {data.balance.toLocaleString()}
          </Label>
          <Label color={c.gold} size={11}>
            StoryCoins
          </Label>
        </View>
        <Tap
          onPress={() =>
            Alert.alert(
              "StoryCoin wallet",
              data.balance.toLocaleString() + " demo coins on this device.",
            )
          }
          style={row}
        >
          <Icon name="wallet" color={c.gold} size={18} />
          <Label color={c.gold}>Wallet</Label>
        </Tap>
      </Gradient>
      <View style={[panel, { marginTop: 17 }]}>
        <View style={row}>
          <View style={grow}>
            <Kicker>DAILY CHECK-IN</Kicker>
            <Label heading size={16}>
              {done ? "Reward collected!" : "Keep your streak alive"}
            </Label>
          </View>
          <Label color="#fb7185" bold>
            ♨ {streak} days
          </Label>
        </View>
        <View style={[row, { gap: 2, marginVertical: 19 }]}>
          {amounts.map((a, i) => (
            <View key={a} style={[center, grow, { gap: 4 }]}>
              <View
                style={[
                  center,
                  {
                    width: 29,
                    height: 29,
                    borderRadius: 15,
                    backgroundColor:
                      i < day || (done && i === day) ? c.purple : "#302b37",
                  },
                ]}
              >
                <Label>{i < day || (done && i === day) ? "✓" : "◉"}</Label>
              </View>
              <Label size={9} color={c.lilac}>
                +{a}
              </Label>
              <Label size={9} color={c.muted}>
                D{i + 1}
              </Label>
            </View>
          ))}
        </View>
        <Primary onPress={claim} disabled={done}>
          <Label bold>
            {done ? "Collected today" : "Claim " + amount + " coins"}
          </Label>
        </Primary>
      </View>
      <Section title="Earn more coins" />
      <MenuRow
        icon="play"
        color="#f472b6"
        title="Watch & earn"
        sub="Watch a short video"
        value="+20"
        onPress={() =>
          Alert.alert(
            "Watch & earn",
            "Rewarded videos are unavailable in this demo.",
          )
        }
      />
      <MenuRow
        icon="users"
        title="Invite friends"
        sub="Get rewarded for each friend"
        value="+250"
        onPress={() =>
          Share.share({
            message:
              "Listen to The Last Kingdom on StoryVerse — Every Story Has a Voice.",
          }).catch(() => {})
        }
      />
      <MenuRow
        icon="headphones"
        color="#60a5fa"
        title="Listen for 30 minutes"
        sub="Listening challenge"
        value="+30"
        onPress={() =>
          Alert.alert(
            "Listening challenge",
            "The full challenge will be available with full-length episodes.",
          )
        }
      />
    </>
  );
}
export function Profile({ data, update, detail, setDetail }) {
  const [draft, setDraft] = useState(data.name);
  const prefs = [
    "Account & profile",
    "Notifications",
    "Audio preferences",
    "Parental controls",
    "Community & reviews",
    "Help & support",
  ];
  const icons = ["user", "bell", "headphones", "moon", "users", "help"];
  if (detail) {
    const flags = {
      Notifications: ["Personalized notifications", "notifications"],
      "Parental controls": ["Use family-friendly recommendations", "family"],
    };
    return (
      <>
        <Tap onPress={() => setDetail("")} style={[row, { marginBottom: 16 }]}>
          <Icon name="back" />
          <Label>Profile</Label>
        </Tap>
        <PageTitle>{detail}</PageTitle>
        <View style={panel}>
          {detail === prefs[0] ? (
            <>
              <Label>Display name</Label>
              <TextInput
                value={draft}
                maxLength={45}
                onChangeText={setDraft}
                style={{
                  color: "white",
                  borderBottomWidth: 1,
                  borderColor: c.line,
                  marginVertical: 16,
                  padding: 8,
                }}
              />
              <Primary
                disabled={!draft.trim()}
                onPress={() => {
                  update((d) => ({ ...d, name: draft.trim() }));
                  setDetail("");
                }}
              >
                <Label bold>Save</Label>
              </Primary>
            </>
          ) : flags[detail] ? (
            <View style={row}>
              <Label style={grow}>{flags[detail][0]}</Label>
              <Switch
                value={data[flags[detail][1]]}
                onValueChange={(v) =>
                  update((d) => ({ ...d, [flags[detail][1]]: v }))
                }
              />
            </View>
          ) : detail === prefs[2] ? (
            <>
              <Label bold>Playback speed</Label>
              {[1, 1.25, 1.5, 2].map((n) => (
                <MenuRow
                  key={n}
                  icon="play"
                  title={n + "×"}
                  value={data.rate === n ? "✓" : null}
                  onPress={() => update((d) => ({ ...d, rate: n }))}
                />
              ))}
            </>
          ) : (
            <Label color={c.muted}>
              {detail === "StoryVerse Premium"
                ? "The design includes an example premium plan. Purchases are unavailable in this build."
                : detail === prefs[4]
                  ? "Community reviews will appear here when a review service is connected."
                  : "Choose a show to hear its narrated preview. Tap the heart to add it to Favorites or Download to keep it in your offline list."}
            </Label>
          )}
        </View>
      </>
    );
  }
  return (
    <>
      <View style={[row, { marginBottom: 20 }]}>
        <Gradient
          colors={[c.purple, c.pink]}
          style={[center, { width: 62, height: 62, borderRadius: 31 }]}
        >
          <Label heading size={19}>
            {data.name
              .split(/\s+/)
              .slice(0, 2)
              .map((w) => w[0])
              .join("")
              .toUpperCase()}
          </Label>
        </Gradient>
        <View style={grow}>
          <Label heading size={17}>
            {data.name}
          </Label>
          <Label size={10} color={c.muted}>
            Story lover since 2024
          </Label>
          <Kicker>PREMIUM LISTENER</Kicker>
        </View>
        <CircleButton
          icon="settings"
          label="Edit profile"
          onPress={() => setDetail(prefs[0])}
        />
      </View>
      <View style={[panel, row, { marginBottom: 17 }]}>
        {[
          ["26", "Following"],
          ["142h", "Listened"],
          ["18", "Reviews"],
        ].map(([v, k]) => (
          <View key={k} style={[grow, center]}>
            <Label bold size={15}>
              {v}
            </Label>
            <Label color={c.muted} size={9}>
              {k}
            </Label>
          </View>
        ))}
      </View>
      <Gradient
        colors={["#3b1971", "#452044", "#17121f"]}
        style={[panel, { gap: 7 }]}
      >
        <Kicker color="#e9d5ff">★ STORYVERSE PREMIUM</Kicker>
        <Label heading size={18}>
          Every story. No limits.
        </Label>
        <Label size={11} color="#d1c3fb">
          Ad-free listening, offline downloads and exclusive originals.
        </Label>
        <Tap
          onPress={() => setDetail("StoryVerse Premium")}
          style={{
            alignSelf: "flex-start",
            padding: 9,
            backgroundColor: "white",
            borderRadius: 9,
          }}
        >
          <Label size={10} bold color="#4c1d95">
            Explore plans
          </Label>
        </Tap>
      </Gradient>
      <Section title="Your preferences" />
      {prefs.map((p, i) => (
        <MenuRow
          key={p}
          icon={icons[i]}
          title={p}
          onPress={() => setDetail(p)}
        />
      ))}
      <Label
        size={10}
        color={c.muted}
        style={{ textAlign: "center", marginTop: 24 }}
      >
        Every Story Has a Voice.
      </Label>
    </>
  );
}
