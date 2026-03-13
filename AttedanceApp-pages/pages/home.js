import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";

const Home = () => {
const history = [
{ id: "1", course: "Artificial Intelligence", date: "2026-02-10", status: "Present" },
{ id: "2", course: "Mobile Programming", date: "2026-02-11", status: "Present" },
{ id: "3", course: "Cloud Computing", date: "2026-02-12", status: "Absent" },
{ id: "4", course: "Machine Learning", date: "2026-02-13", status: "Present" },

{ id: "5", course: "Artificial Intelligence", date: "2026-02-17", status: "Present" },
{ id: "6", course: "Mobile Programming", date: "2026-02-18", status: "Absent" },
{ id: "7", course: "Cloud Computing", date: "2026-02-19", status: "Present" },
{ id: "8", course: "Machine Learning", date: "2026-02-20", status: "Present" },

{ id: "9", course: "Artificial Intelligence", date: "2026-02-24", status: "Present" },
{ id: "10", course: "Mobile Programming", date: "2026-02-25", status: "Present" },
{ id: "11", course: "Cloud Computing", date: "2026-02-26", status: "Absent" },
{ id: "12", course: "Machine Learning", date: "2026-02-27", status: "Present" },

{ id: "13", course: "Artificial Intelligence", date: "2026-03-03", status: "Present" },
{ id: "14", course: "Mobile Programming", date: "2026-03-04", status: "Present" },
{ id: "15", course: "Cloud Computing", date: "2026-03-05", status: "Present" },
{ id: "16", course: "Machine Learning", date: "2026-03-06", status: "Absent" },

{ id: "17", course: "Artificial Intelligence", date: "2026-03-10", status: "Present" },
{ id: "18", course: "Mobile Programming", date: "2026-03-11", status: "Present" },
{ id: "19", course: "Cloud Computing", date: "2026-03-12", status: "Present" },
{ id: "20", course: "Machine Learning", date: "2026-03-13", status: "Present" },

{ id: "21", course: "Database System", date: "2026-03-10", status: "Present" },
{ id: "22", course: "Web Programming", date: "2026-03-11", status: "Absent" },
{ id: "23", course: "Mobile Programming", date: "2026-03-12", status: "Present" },
{ id: "24", course: "Computer Network", date: "2026-03-13", status: "Present" },
];

    const presentCount = history.filter((h) => h.status === "Present").length;
    const absentCount = history.filter((h) => h.status === "Absent").length;

    const renderItem = ({ item }) => (
        <View style={styles.item}>
            <View>
                <Text style={styles.course}>{item.course}</Text>
                <Text style={styles.date}>{item.date}</Text>
            </View>
            <View style={styles.statusRow}>
                <MaterialIcons
                    name={item.status === "Present" ? "check-circle" : "cancel"}
                    size={18}
                    color={item.status === "Present" ? "green" : "red"}
                    style={{ marginRight: 4 }}
                />
                <Text style={item.status === "Present" ? styles.present : styles.absent}>
                    {item.status}
                </Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>

                <Text style={styles.title}>Attendance App</Text>

                <View style={styles.card}>
                    <View style={styles.icon}>
                        <MaterialIcons name="person" size={40} color="#555" />
                    </View>
                    <View>
                        <Text style={styles.name}>Gumelar Akhirul Ramadhan</Text>
                        <Text style={styles.infoText}>NIM : 0920240027</Text>
                        <Text style={styles.infoText}>Class : TRPL 2B</Text>
                    </View>
                </View>

                <View style={styles.classCard}>
                    <Text style={styles.subtitle}>Today's Class</Text>
                    <Text style={styles.classText}>Mobile Programming</Text>
                    <Text style={styles.classDetail}>08:00 - 10:00 · Lab 3</Text>
                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>CHECK IN</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.classCard}>
                    <Text style={styles.subtitle}>Upcoming Class</Text>

                    <View style={styles.upcomingItem}>
                        <MaterialIcons name="schedule" size={18} color="#007AFF" style={{ marginRight: 8 }} />
                        <View>
                            <Text style={styles.classText}>Artificial Intelligence</Text>
                            <Text style={styles.classDetail}>Mon, 2026-03-16 · 09:00 - 11:00 · Lab AI</Text>
                        </View>
                    </View>

                    <View style={styles.upcomingItem}>
                        <MaterialIcons name="schedule" size={18} color="#007AFF" style={{ marginRight: 8 }} />
                        <View>
                            <Text style={styles.classText}>Cloud Computing</Text>
                            <Text style={styles.classDetail}>Tue, 2026-03-17 · 13:00 - 15:00 · Lab Cloud</Text>
                        </View>
                    </View>

                    <View style={styles.upcomingItem}>
                        <MaterialIcons name="schedule" size={18} color="#007AFF" style={{ marginRight: 8 }} />
                        <View>
                            <Text style={styles.classText}>Software Engineering</Text>
                            <Text style={styles.classDetail}>Wed, 2026-03-18 · 10:00 - 12:00 · Room 402</Text>
                        </View>
                    </View>

                </View>

                {/* Attendance Summary */}
                <View style={styles.summaryCard}>
                    <Text style={styles.subtitle}>Attendance Summary</Text>
                    <View style={styles.summaryRow}>
                        <View style={[styles.summaryBox, styles.summaryPresent]}>
                            <MaterialIcons name="check-circle" size={28} color="green" />
                            <Text style={styles.summaryCount}>{presentCount}</Text>
                            <Text style={styles.summaryLabel}>Present </Text>
                        </View>
                        <View style={[styles.summaryBox, styles.summaryAbsent]}>
                            <MaterialIcons name="cancel" size={28} color="red" />
                            <Text style={styles.summaryCount}>{absentCount}</Text>
                            <Text style={styles.summaryLabel}>Absent</Text>
                        </View>
                    </View>
                </View>   

                {/* Attendance History */}
                <Text style={styles.subtitle}>Attendance History</Text>
                <FlatList
                    data={history}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    scrollEnabled={false}
                />

            </ScrollView>
        </SafeAreaView>
    );
};

export default Home;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F5",
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 16,
    },
    card: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
    },
    icon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#eee",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 15,
    },
    name: {
        fontSize: 16,
        fontWeight: "bold",
    },
    infoText: {
        fontSize: 13,
        color: "#555",
        marginTop: 2,
    },
    classCard: {
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
    },
    subtitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 10,
    },
    classText: {
        fontSize: 15,
        fontWeight: "600",
    },
    classDetail: {
        fontSize: 13,
        color: "gray",
        marginTop: 2,
    },
    upcomingItem: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 10,
    },
    button: {
        marginTop: 12,
        backgroundColor: "#007AFF",
        padding: 10,
        borderRadius: 8,
        alignItems: "center",
    },
    buttonText: {
        color: "white",
        fontWeight: "bold",
    },
    /* Summary */
    summaryCard: {
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
    },
    summaryRow: {
        flexDirection: "row",
        justifyContent: "space-around",
    },
    summaryBox: {
        flex: 1,
        alignItems: "center",
        padding: 12,
        borderRadius: 10,
        marginHorizontal: 5,
    },
    summaryPresent: {
        backgroundColor: "#E9F7EF",
    },
    summaryAbsent: {
        backgroundColor: "#FDEDEC",
    },
    summaryCount: {
        fontSize: 28,
        fontWeight: "bold",
        marginTop: 4,
    },
    summaryLabel: {
        fontSize: 13,
        color: "#555",
        marginTop: 2,
    },
    /* History List */
    item: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "white",
        padding: 12,
        borderRadius: 8,
        marginBottom: 10,
    },
    course: {
        fontSize: 16,
        fontWeight: "bold",
    },
    date: {
        fontSize: 12,
        color: "gray",
        marginTop: 2,
    },
    statusRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    present: {
        color: "green",
        fontWeight: "bold",
    },
    absent: {
        color: "red",
        fontWeight: "bold",
    },
});