import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

export default function AttendancePDF({ records, campus, school, event }) {
  const formatTime = (datetime) =>
    datetime
      ? new Date(datetime).toLocaleString(undefined, {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      : "—";

  const formatDate = (datetime) =>
    datetime
      ? new Date(datetime).toLocaleDateString(undefined, {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : "—";

  const styles = StyleSheet.create({
    page: {
      padding: 24,
      backgroundColor: "#fff",
      fontSize: 10,
      color: "#111",
    },
    header: {
      marginBottom: 12,
      borderBottom: "1 solid #ccc",
      paddingBottom: 6,
    },
    title: {
      fontSize: 16,
      fontWeight: "bold",
      textAlign: "center",
    },
    subTitle: {
      fontSize: 10,
      textAlign: "center",
      color: "#555",
    },
    table: {
      display: "table",
      width: "auto",
      marginTop: 12,
      borderStyle: "solid",
      borderColor: "#ccc",
      borderWidth: 1,
      borderRightWidth: 0,
      borderBottomWidth: 0,
    },
    row: {
      flexDirection: "row",
    },
    cell: {
      flexGrow: 1,
      borderStyle: "solid",
      borderColor: "#ccc",
      borderWidth: 1,
      borderLeftWidth: 0,
      borderTopWidth: 0,
      padding: 4,
    },
    headerRow: {
      backgroundColor: "#f2f2f2",
      fontWeight: "bold",
    },
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Attendance Records</Text>
          {school && <Text style={styles.subTitle}>School: {school.name}</Text>}
          {campus.name && <Text style={styles.subTitle}>Campus: {campus.name}</Text>}
          {event && <Text style={styles.subTitle}>Event: {event.name}</Text>}
        </View>

        <View style={styles.table}>
          <View style={[styles.row, styles.headerRow]}>
            <Text style={[styles.cell, { flex: 1 }]}>S/N</Text>
            <Text style={[styles.cell, { flex: 2 }]}>User</Text>
            <Text style={[styles.cell, { flex: 2 }]}>Date</Text>
            <Text style={[styles.cell, { flex: 2 }]}>Status</Text>
            <Text style={[styles.cell, { flex: 2 }]}>Reason</Text>
            <Text style={[styles.cell, { flex: 2 }]}>Time In</Text>
            <Text style={[styles.cell, { flex: 2 }]}>Time Out</Text>
          </View>

          {records.map((r, i) => (
            <View style={styles.row} key={i}>
              <Text style={[styles.cell, { flex: 1 }]}>{i + 1}</Text>
              <Text style={[styles.cell, { flex: 2 }]}>
                {r.user.first_name} {r.user.last_name}
              </Text>
              <Text style={[styles.cell, { flex: 2 }]}>{formatDate(r.clock_in_date_time)}</Text>

              {/* Status with color */}
              <Text
                style={[
                  styles.cell,
                  { flex: 2, color: r.status === "present" ? "green" : "red" },
                ]}
              >
                {r.status || "—"}
              </Text>

              {/* Absence Reason with color matching status */}
              <Text
                style={[
                  styles.cell,
                  { flex: 2, color: r.status === "present" ? "green" : "red" },
                ]}
              >
                {r.absence_reason || "—"}
              </Text>

              <Text style={[styles.cell, { flex: 2 }]}>{r.status == 'present' && formatTime(r.clock_in_date_time)}</Text>
              <Text style={[styles.cell, { flex: 2 }]}>{r.status == 'present' && formatTime(r.clock_out_date_time)}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}
