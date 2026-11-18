import React, { memo, useMemo, useState } from "react";
import { FlatList, SafeAreaView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { CONNECTORS, seedStations, filterStations } from "@ev-finder/shared";

const StationCard = memo(function StationCard({ station, saved, onToggle }) {
  return <View style={styles.card}>
    <View style={styles.cardTop}><Text style={styles.stationName}>{station.name}</Text><Text style={[styles.pill, station.available ? styles.open : styles.busy]}>{station.available ? "Available" : "In use"}</Text></View>
    <Text style={styles.muted}>{station.address}, {station.city}</Text>
    <View style={styles.details}><Text style={styles.detail}>{station.connector} · {station.chargingSpeed} kW</Text><Text style={styles.price}>₹{station.pricePerKwh}/kWh</Text></View>
    <TouchableOpacity onPress={() => onToggle(station.id)} style={[styles.saveButton, saved && styles.savedButton]}><Text style={[styles.saveText, saved && styles.savedText]}>{saved ? "✓ Shortlisted" : "＋ Shortlist station"}</Text></TouchableOpacity>
  </View>;
});

export default function App() {
  const [stations] = useState(seedStations);
  const [connector, setConnector] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState([]);
  const visible = useMemo(() => filterStations(stations, { connector, availability, search }), [stations, connector, availability, search]);
  const toggleSaved = (id) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  const renderItem = ({ item }) => <StationCard station={item} saved={saved.includes(item.id)} onToggle={toggleSaved} />;
  const FilterChip = ({ label, active, onPress }) => <TouchableOpacity onPress={onPress} style={[styles.chip, active && styles.activeChip]}><Text style={[styles.chipText, active && styles.activeChipText]}>{label}</Text></TouchableOpacity>;

  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="dark-content" />
    <View style={styles.header}><Text style={styles.kicker}>EV FINDER</Text><Text style={styles.title}>Find a charge.</Text><Text style={styles.subtitle}>Charging points around your city.</Text></View>
    <TextInput value={search} onChangeText={setSearch} placeholder="Search station or city" placeholderTextColor="#91a098" style={styles.search} />
    <Text style={styles.filterTitle}>CONNECTOR</Text>
    <View style={styles.chips}>{["All", ...CONNECTORS].map((item) => <FilterChip key={item} label={item} active={connector === item} onPress={() => setConnector(item)} />)}</View>
    <Text style={styles.filterTitle}>STATUS</Text>
    <View style={styles.chips}>{["All", "Available", "In use"].map((item) => <FilterChip key={item} label={item} active={availability === item} onPress={() => setAvailability(item)} />)}</View>
    <View style={styles.resultRow}><Text style={styles.resultCount}>{visible.length} stations nearby</Text><Text style={styles.savedCount}>{saved.length} shortlisted</Text></View>
    <FlatList data={visible} keyExtractor={(item) => item.id} renderItem={renderItem} contentContainerStyle={styles.list} initialNumToRender={8} maxToRenderPerBatch={8} windowSize={7} removeClippedSubviews />
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:"#f4f7f5",paddingTop:12},header:{paddingHorizontal:20,paddingTop:12,paddingBottom:18},kicker:{fontSize:10,letterSpacing:2,fontWeight:"800",color:"#27815a"},title:{fontSize:30,fontWeight:"800",color:"#19372b",marginTop:5},subtitle:{fontSize:13,color:"#718078",marginTop:4},search:{marginHorizontal:20,backgroundColor:"#fff",borderWidth:1,borderColor:"#e1eae4",borderRadius:12,paddingHorizontal:14,paddingVertical:12,fontSize:14},filterTitle:{fontSize:9,fontWeight:"800",letterSpacing:1.4,color:"#839188",marginLeft:20,marginTop:16,marginBottom:8},chips:{flexDirection:"row",flexWrap:"wrap",paddingHorizontal:16,gap:7},chip:{paddingHorizontal:12,paddingVertical:8,borderRadius:20,backgroundColor:"#e8efeb"},activeChip:{backgroundColor:"#1c6848"},chipText:{fontSize:11,color:"#52645a",fontWeight:"600"},activeChipText:{color:"#fff"},resultRow:{flexDirection:"row",justifyContent:"space-between",paddingHorizontal:20,marginTop:18,marginBottom:9},resultCount:{fontSize:13,fontWeight:"700",color:"#243b2e"},savedCount:{fontSize:11,color:"#648071"},list:{paddingHorizontal:16,paddingBottom:30},card:{backgroundColor:"#fff",borderRadius:14,padding:15,marginBottom:10,borderWidth:1,borderColor:"#e8eee9"},cardTop:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},stationName:{fontSize:14,fontWeight:"700",color:"#203b2e",flex:1},pill:{fontSize:9,fontWeight:"700",paddingHorizontal:8,paddingVertical:5,borderRadius:12,overflow:"hidden"},open:{backgroundColor:"#e1f5e8",color:"#187448"},busy:{backgroundColor:"#fff0df",color:"#a66a18"},muted:{fontSize:11,color:"#87938c",marginTop:6},details:{flexDirection:"row",justifyContent:"space-between",marginTop:12},detail:{fontSize:11,color:"#54665c"},price:{fontSize:11,color:"#285d43",fontWeight:"700"},saveButton:{marginTop:13,borderWidth:1,borderColor:"#dce9e0",borderRadius:8,padding:9,alignItems:"center"},savedButton:{backgroundColor:"#e4f4e9",borderColor:"#c8e7d2"},saveText:{fontSize:11,fontWeight:"700",color:"#286545"},savedText:{color:"#17633f"}
});
