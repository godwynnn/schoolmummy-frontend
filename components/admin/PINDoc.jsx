import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import React from "react";

function PINDoc({ pins }) {
  const styles = StyleSheet.create({
    page: {
      flexDirection: "row",
      backgroundColor: "#E4E4E4",
    },
    pin: {
      padding: 10,
      width: "33%",
      marginTop:'3px',
      // flex:1,
      borderColor: "black",
      border: "1px",
      borderStyle: "solid",
    },
  });
  return (
    <Document>
      <Page wrap size="A4">
        <View
          wrap
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 2,
            padding:'20px'
          }}
        >
          {pins && pins.map((pin, _) => (
            <View style={styles.pin}>
              <Text style={{ fontSize: "14px" }}>{pin.pin}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}

export default PINDoc;
