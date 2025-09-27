import React from "react";
import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 30, fontSize: 12 },
  header: { fontSize: 16, marginBottom: 10, fontWeight: "bold" },
  table: { display: "table", width: "auto", marginTop: 10 },
  row: { flexDirection: "row" },
  cellHeader: { flex: 1, fontWeight: "bold", padding: 5, border: "1px solid #ccc" },
  cell: { flex: 1, padding: 5, border: "1px solid #ccc" },
});

function AttendanceDoc({ records = [] }) {
  return (
    <Document>
      <Page style={styles.page}>
        <Text style={styles.header}>Teacher Attendance Records</Text>
        <View style={styles.table}>
          <View style={styles.row}>
            <Text style={styles.cellHeader}>Teacher</Text>
            <Text style={styles.cellHeader}>Date</Text>
            <Text style={styles.cellHeader}>Status</Text>
          </View>
          {records.length > 0 ? (
            records.map((rec, i) => (
              <View style={styles.row} key={i}>
                <Text style={styles.cell}>{rec.teacher_name}</Text>
                <Text style={styles.cell}>{rec.date}</Text>
                <Text style={styles.cell}>{rec.status}</Text>
              </View>
            ))
          ) : (
            <Text>No records found.</Text>
          )}
        </View>
      </Page>
    </Document>
  );
}

export default AttendanceDoc;
