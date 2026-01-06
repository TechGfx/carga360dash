import { StyleSheet } from "@react-pdf/renderer";

export const styles = StyleSheet.create({
  page: {
    padding: 32,
    fontSize: 10,
    fontFamily: "Inter",
    backgroundColor: "#ffffff",
    color: "#0f172a",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  title: {
    fontSize: 16,
    fontWeight: 700,
  },

  section: {
    marginBottom: 12,
    padding: 8,
    border: "1 solid #e5e7eb",
    borderRadius: 4,
  },

  label: {
    fontSize: 8,
    color: "#64748b",
  },

  value: {
    fontSize: 10,
    fontWeight: 500,
  },

  footer: {
    position: "absolute",
    bottom: 24,
    left: 32,
    right: 32,
    borderTop: "1 solid #e5e7eb",
    paddingTop: 8,
    fontSize: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  signatureBox: {
    marginTop: 24,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  signature: {
    width: "45%",
    borderTop: "1 solid #000",
    paddingTop: 4,
    fontSize: 8,
    textAlign: "center",
  },
});
