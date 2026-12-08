import { SpotCard } from "@/components/spot-card";
import { Category, CATEGORY_EMOJI, SPOTS } from "@/data/spots";
import { useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

const CATEGORIES = Object.keys(CATEGORY_EMOJI) as Category[];

export default function Index() {
  const [search, setSearch] = useState("");
  const [favourites, setFavourites] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [onlyFavourites, setOnlyFavourites] = useState(false);
  const [sortAsc, setSortAsc] = useState(true);

  const visibleSpots = SPOTS.filter((spot) => {
    const matchesSearch = spot.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === null || spot.category === selectedCategory;
    const matchesFavourite = !onlyFavourites || favourites.includes(spot.id);
    return matchesSearch && matchesCategory && matchesFavourite;
  });

  const sortedSpots = [...visibleSpots].sort((a, b) =>
    sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  );

  function toggleFavourite(id: string) {
    setFavourites((current) =>
      current.includes(id) ? current.filter((f) => f !== id) : [...current, id]
    );
  }

  function getEmptyMessage() {
    if (onlyFavourites && favourites.length === 0) {
      return "No favourites yet.";
    }
    if (search.trim() !== "") {
      return onlyFavourites
        ? `No favourite spots match “${search}”.`
        : `No spots match “${search}”.`;
    }
    if (selectedCategory !== null) {
      return onlyFavourites
        ? "No favourite spots in this category."
        : "No spots in this category.";
    }
    return "No spots found.";
  }

  return (
    <View style={styles.screen}>
      <TextInput
        style={styles.search}
        placeholder="Search spots…"
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
        clearButtonMode="while-editing"
      />

      <View style={styles.chipsWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContainer}
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const label = category.charAt(0).toUpperCase() + category.slice(1);
            return (
              <Pressable
                key={category}
                onPress={() => setSelectedCategory(isActive ? null : category)}
                style={[styles.chip, { backgroundColor: isActive ? "#222" : "white" }]}
              >
                <Text style={{ fontSize: 14, color: isActive ? "white" : "#222" }}>
                  {CATEGORY_EMOJI[category]} {label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <View style={styles.filterRow}>
        <View style={styles.switchContainer}>
          <Switch value={onlyFavourites} onValueChange={setOnlyFavourites} />
          <Text style={styles.switchLabel}>Only favourites</Text>
        </View>

        <Pressable style={styles.sortButton} onPress={() => setSortAsc((prev) => !prev)}>
          <Text style={styles.sortButtonText}>{sortAsc ? "A → Z" : "Z → A"}</Text>
        </Pressable>
      </View>

      <Text style={styles.subtitle}>
        {sortedSpots.length} spots · {favourites.length} favourites
      </Text>

      <FlatList
        data={sortedSpots}
        keyExtractor={(spot) => spot.id}
        renderItem={({ item }) => (
          <SpotCard
            spot={item}
            isFavourite={favourites.includes(item.id)}
            onToggleFavourite={() => toggleFavourite(item.id)}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>{getEmptyMessage()}</Text>}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f6f4",
  },
  search: {
    margin: 16,
    marginBottom: 8,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "white",
    fontSize: 16,
  },
  chipsWrapper: {
    marginBottom: 8,
  },
  chipsContainer: {
    paddingHorizontal: 16,
    gap: 8,
    alignItems: "center",
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 8,
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  switchLabel: {
    fontSize: 14,
    color: "#222",
  },
  sortButton: {
    backgroundColor: "white",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  sortButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#222",
  },
  subtitle: {
    marginHorizontal: 16,
    marginBottom: 8,
    color: "#666",
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  empty: {
    marginTop: 32,
    textAlign: "center",
    color: "#666",
  },
});