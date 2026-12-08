import React, { useState } from "react";
import {
  View,
  ScrollView,
  TextInput,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "./Icon";
import { featured, shows } from "./catalog";
import {
  Kicker,
  Label,
  Art,
  Tap,
  CircleButton,
  Primary,
  Section,
  Gradient,
  Shelf,
  Poster,
  PageTitle,
  c,
  row,
  grow,
  center,
  panel,
} from "./ui";
export function Home({ play, explore, favorite, toggle, latest }) {
  const resume = latest || shows[0];
  return (
    <>
      <View
        style={{
          height: 448,
          marginHorizontal: -4,
          borderRadius: 26,
          overflow: "hidden",
        }}
      >
        <Art track={featured} style={StyleSheet.absoluteFill} />
        <LinearGradient
          colors={["transparent", "#100d1418", "#0a0910"]}
          locations={[0, 0.38, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View
          style={{
            position: "absolute",
            left: 22,
            right: 22,
            bottom: 24,
            gap: 9,
          }}
        >
          <Kicker color="#e9d5ff">━ STORYVERSE ORIGINAL</Kicker>
          <Label
            heading
            size={40}
            style={{ lineHeight: 42, letterSpacing: -2 }}
          >
            {"The Last\nKingdom"}
          </Label>
          <Label color="#d4d4d8" style={{ maxWidth: 280, lineHeight: 18 }}>
            A warrior. A prophecy. A kingdom on the edge of darkness.
          </Label>
          <View style={row}>
            <Label size={10}>Fantasy · 42 Episodes ·</Label>
            <Icon name="star" size={12} color={c.gold} fill />
            <Label size={10} color={c.gold}>
              4.9
            </Label>
          </View>
          <View style={[row, { marginTop: 6 }]}>
            <Primary onPress={() => play(featured)}>
              <Icon name="play" size={18} fill />
              <Label bold>Play now</Label>
            </Primary>
            <CircleButton
              icon="heart"
              label={favorite ? "Remove favorite" : "Add favorite"}
              onPress={toggle}
              bg="#ffffff22"
              fill={favorite}
            />
          </View>
        </View>
      </View>
      <Section title="Continue listening" />
      <Tap onPress={() => play(resume)} style={[panel, row, { padding: 9 }]}>
        <Art
          track={resume}
          style={{ width: 68, height: 68, borderRadius: 12 }}
        />
        <View style={[grow, { gap: 2 }]}>
          <Kicker>EPISODE {resume.number}</Kicker>
          <Label bold>{resume.title}</Label>
          <Label color={c.muted} size={10}>
            {resume.episode}
          </Label>
          <View
            style={{ height: 2, backgroundColor: "#42394e", marginVertical: 4 }}
          />
          <Label size={9} color={c.muted}>
            Audio preview
          </Label>
        </View>
        <View
          style={[
            center,
            {
              backgroundColor: c.purple,
              width: 35,
              height: 35,
              borderRadius: 18,
            },
          ]}
        >
          <Icon name="play" fill size={16} />
        </View>
      </Tap>
      <Section title="Trending now" action="See all" onPress={explore} />
      <Shelf items={shows} play={play} />
      <Section
        title="Top 10 in your language"
        action="See all"
        onPress={explore}
      />
      {shows.slice(0, 3).map((t, i) => (
        <Tap
          key={t.id}
          style={[
            row,
            { paddingVertical: 8, borderBottomWidth: 1, borderColor: c.line },
          ]}
          onPress={() => play(t)}
        >
          <Label heading size={25} color={c.lilac} style={{ width: 31 }}>
            {i + 1}
          </Label>
          <Art track={t} style={{ width: 47, height: 58, borderRadius: 9 }} />
          <View style={grow}>
            <Label bold>{t.title}</Label>
            <Label size={10} color={c.muted}>
              {t.genre} · {20 + i * 11} episodes
            </Label>
          </View>
          <Icon name="chevron" size={16} color={c.muted} />
        </Tap>
      ))}
    </>
  );
}
export function Explore({ play }) {
  const [q, query] = useState(""),
    [genre, select] = useState("All"),
    [ascending, sort] = useState(false);
  const width = (Math.min(useWindowDimensions().width, 430) - 49) / 2;
  const results = [...shows, featured].filter(
    (t) =>
      (genre === "All" || genre === t.genre) &&
      (t.title + " " + t.genre + " " + t.episode)
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  if (ascending) results.sort((a, b) => a.title.localeCompare(b.title));
  return (
    <>
      <PageTitle>Explore</PageTitle>
      <View
        style={[
          panel,
          row,
          { paddingHorizontal: 14, paddingVertical: 0, height: 48 },
        ]}
      >
        <Icon name="search" color={c.muted} size={19} />
        <TextInput
          style={{ flex: 1, color: "white", fontSize: 13 }}
          accessibilityLabel="Search stories"
          placeholder="Shows, stories, narrators..."
          placeholderTextColor={c.muted}
          value={q}
          onChangeText={query}
        />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8, paddingVertical: 15 }}
      >
        {["All", "Romance", "Thriller", "Fantasy", "Mystery", "Drama"].map(
          (g) => (
            <Tap
              key={g}
              onPress={() => select(g)}
              style={{
                backgroundColor: g === genre ? c.purple : c.panel,
                borderRadius: 20,
                paddingHorizontal: 14,
                paddingVertical: 9,
              }}
            >
              <Label size={11}>{g}</Label>
            </Tap>
          ),
        )}
      </ScrollView>
      <Gradient colors={["#26134b", "#35203f", "#15151f"]} style={panel}>
        <Kicker>EXPLORE BY MOOD</Kicker>
        <Label heading size={20} style={{ marginVertical: 7 }}>
          Stories for late nights
        </Label>
        <Label color={c.muted} size={11}>
          Slow burns, hidden truths and unforgettable voices.
        </Label>
      </Gradient>
      <Section
        title={q ? "Search results" : "Popular this week"}
        action={ascending ? "Sort: A–Z" : "Sort"}
        onPress={() => sort(!ascending)}
      />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 13 }}>
        {results.map((t) => (
          <Poster key={t.id} track={t} play={play} width={width} height={222} />
        ))}
      </View>
      {results.length === 0 && (
        <View style={[center, { paddingVertical: 48, gap: 8 }]}>
          <Icon name="search" size={32} />
          <Label bold>No stories found</Label>
          <Label color={c.muted}>Try another title or genre.</Label>
        </View>
      )}
    </>
  );
}
