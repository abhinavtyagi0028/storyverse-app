import React from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "./Icon";

export const c = {
  bg: "#09090f",
  panel: "#15151f",
  line: "#292832",
  muted: "#a1a1aa",
  purple: "#7c3aed",
  lilac: "#b59afa",
  pink: "#ec4899",
  gold: "#fbbf24",
};
export const row = { flexDirection: "row", alignItems: "center", gap: 10 };
export const grow = { flex: 1 };
export const center = { alignItems: "center", justifyContent: "center" };
export const panel = {
  backgroundColor: c.panel,
  borderRadius: 18,
  padding: 16,
  borderWidth: 1,
  borderColor: "#ffffff0d",
};
export function Label({
  children,
  size = 12,
  color = "#fff",
  bold = false,
  heading = false,
  style,
  ...props
}) {
  return (
    <Text
      {...props}
      style={[
        {
          color,
          fontSize: size,
          fontFamily: heading ? "Jakarta" : bold ? "InterBold" : "Inter",
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
export function Kicker({ children, color = c.lilac }) {
  return (
    <Label bold size={9} color={color} style={{ letterSpacing: 1.3 }}>
      {children}
    </Label>
  );
}
export function Tap({ children, onPress, label, style, disabled, ...props }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      disabled={disabled}
      {...props}
      style={({ pressed }) => [
        style,
        { opacity: pressed || disabled ? 0.65 : 1 },
      ]}
    >
      {children}
    </Pressable>
  );
}
export function CircleButton({
  icon,
  onPress,
  label,
  bg = c.panel,
  color = "white",
  fill = false,
  size = 40,
}) {
  return (
    <Tap
      label={label}
      onPress={onPress}
      hitSlop={4}
      style={[
        center,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
        },
      ]}
    >
      <Icon
        name={icon}
        size={Math.min(size / 2, 30)}
        color={color}
        fill={fill}
      />
    </Tap>
  );
}
export function Gradient({ colors, style, children, ...props }) {
  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={style}
      {...props}
    >
      {children}
    </LinearGradient>
  );
}
export function Primary({ children, onPress, disabled = false }) {
  return (
    <Tap onPress={onPress} disabled={disabled}>
      <Gradient
        colors={disabled ? ["#34333a", "#34333a"] : [c.purple, "#9333ea"]}
        style={[
          row,
          center,
          { paddingHorizontal: 22, minHeight: 44, borderRadius: 14 },
        ]}
      >
        {children}
      </Gradient>
    </Tap>
  );
}
export function Section({ title, action, onPress }) {
  return (
    <View style={[row, { marginTop: 26, marginBottom: 13 }]}>
      <Label heading size={17} style={grow}>
        {title}
      </Label>
      {action && (
        <Tap onPress={onPress} style={row}>
          <Label size={11} color={c.lilac}>
            {action}
          </Label>
          <Icon name="chevron" color={c.lilac} size={13} />
        </Tap>
      )}
    </View>
  );
}
export function Header({ home, notify }) {
  return (
    <View style={[row, { minHeight: 54, marginBottom: 17 }]}>
      <View style={grow}>
        {home ? (
          <>
            <Kicker color={c.muted}>GOOD EVENING</Kicker>
            <Label heading size={21}>
              Discover your next story
            </Label>
          </>
        ) : (
          <View style={row}>
            <Gradient
              colors={["#8b5cf6", c.pink]}
              style={[center, { width: 29, height: 29, borderRadius: 9 }]}
            >
              <Label heading size={16}>
                S
              </Label>
            </Gradient>
            <Label heading size={20}>
              StoryVerse
            </Label>
          </View>
        )}
      </View>
      <View>
        <CircleButton icon="bell" label="Notifications" onPress={notify} />
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            right: 8,
            top: 8,
            width: 6,
            height: 6,
            borderRadius: 3,
            backgroundColor: c.pink,
          }}
        />
      </View>
    </View>
  );
}
export function Art({ track, style, ...props }) {
  return (
    <Image
      source={track.art}
      resizeMode="cover"
      style={[
        { backgroundColor: "#282137", width: "100%", height: "100%" },
        style,
      ]}
      {...props}
    />
  );
}
export function Poster({ track, width = 128, height = 174, play }) {
  return (
    <Tap
      label={"Play " + track.title}
      onPress={() => play(track)}
      style={{ width }}
    >
      <View style={{ height, borderRadius: 17, overflow: "hidden" }}>
        <Art track={track} style={StyleSheet.absoluteFill} />
        <LinearGradient
          colors={["transparent", "#0007"]}
          style={StyleSheet.absoluteFill}
        />
        {!!track.tag && (
          <View
            style={{
              position: "absolute",
              top: 8,
              left: 8,
              backgroundColor: c.pink,
              borderRadius: 5,
              padding: 5,
            }}
          >
            <Label bold size={8}>
              {track.tag}
            </Label>
          </View>
        )}
        <View
          style={[
            center,
            {
              position: "absolute",
              bottom: 8,
              right: 8,
              width: 28,
              height: 28,
              borderRadius: 14,
              backgroundColor: "white",
            },
          ]}
        >
          <Icon name="play" size={14} fill color={c.bg} />
        </View>
      </View>
      <Label bold numberOfLines={1} style={{ marginTop: 8 }}>
        {track.title}
      </Label>
      <Label size={10} color={c.muted}>
        {track.genre} · Audio series
      </Label>
    </Tap>
  );
}
export function Shelf({ items, play }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 13 }}
    >
      {items.map((t) => (
        <Poster key={t.id} track={t} play={play} />
      ))}
    </ScrollView>
  );
}
export function MenuRow({ icon, title, sub, onPress, value, color = c.lilac }) {
  return (
    <Tap onPress={onPress} style={[row, { paddingVertical: 10 }]}>
      <View
        style={[
          center,
          {
            backgroundColor: color + "19",
            width: 38,
            height: 38,
            borderRadius: 11,
          },
        ]}
      >
        <Icon name={icon} color={color} size={19} />
      </View>
      <View style={grow}>
        <Label bold>{title}</Label>
        {sub && (
          <Label size={10} color={c.muted}>
            {sub}
          </Label>
        )}
      </View>
      {value && (
        <Label color={c.gold} bold>
          {value}
        </Label>
      )}
      <Icon name="chevron" size={16} color={c.muted} />
    </Tap>
  );
}
export function PageTitle({ children }) {
  return (
    <Label heading size={28} style={{ marginBottom: 18, letterSpacing: -1 }}>
      {children}
    </Label>
  );
}
