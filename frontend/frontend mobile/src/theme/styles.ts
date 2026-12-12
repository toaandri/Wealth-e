import { StyleSheet } from 'react-native';
export const C = {
 ink: '#172B4D',
 muted: '#64748B',
 teal: '#0D9488',
 tealDark: '#0F766E',
 pale: '#CCFBF1',
 bg: '#F5F7FA',
 line: '#E2E8F0',
 surface: '#FFFFFF',
 white: '#FFFFFF',
 red: '#DC2626',
 success: '#16A34A',
 warning: '#F59E0B',
};

export const styles = StyleSheet.create({
 safe: { flex: 1, backgroundColor: C.bg }, shell: { flex: 1, width: '100%', maxWidth: 600, alignSelf: 'center', backgroundColor: C.bg },
 header: { minHeight: 60, paddingHorizontal: 20, paddingVertical: 8, backgroundColor: C.white, borderBottomWidth: 1, borderBottomColor: C.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
 logo: { color: C.ink, fontSize: 15, fontWeight: '800', letterSpacing: .3 }, badge: { backgroundColor: '#fff4d9', borderColor: '#f5d99a', borderWidth: 1, borderRadius: 20, paddingVertical: 6, paddingHorizontal: 10 }, badgeText: { color: '#8f6200', fontSize: 9, fontWeight: '800' },
 content: { padding: 18, paddingBottom: 28 }, pageHeading: { paddingTop: 5, paddingBottom: 18, marginBottom: 18, borderBottomWidth: 1, borderBottomColor: C.line }, eyebrow: { color: C.muted, fontSize: 9, fontWeight: '700', letterSpacing: 1.5, flexShrink: 1, paddingRight: 8 }, title: { fontSize: 23, fontWeight: '800', color: C.ink, letterSpacing: -.7, marginTop: 5, marginBottom: 5 },
 body: { color: C.muted, fontSize: 13, lineHeight: 20 }, tiny: { color: C.muted, fontSize: 10, lineHeight: 16 }, label: { color: C.ink, fontSize: 12, lineHeight: 18, fontWeight: '600', marginBottom: 5 },
 card: { backgroundColor: C.white, padding: 16, borderRadius: 13, borderWidth: 1, borderColor: '#e7edf3', marginBottom: 12, boxShadow: '0px 4px 14px rgba(27,45,70,0.035)' }, cardTitle: { fontSize: 13, color: C.ink, fontWeight: '700', marginBottom: 10 },
 wrap: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginVertical: 10 }, button: { minHeight: 42, backgroundColor: C.teal, paddingHorizontal: 14, paddingVertical: 12, borderRadius: 8, alignItems: 'center', justifyContent: 'center' }, secondary: { backgroundColor: C.pale }, buttonText: { color: C.white, fontSize: 12, fontWeight: '700' },
 input: { minHeight: 44, borderWidth: 1, borderColor: '#dce5ee', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, color: C.ink, fontSize: 13, backgroundColor: C.white }, chip: { backgroundColor: C.pale, paddingVertical: 10, paddingHorizontal: 13, borderRadius: 7 }, selectedChip: { backgroundColor: C.teal },
 notice: { backgroundColor: '#eaf5f2', borderColor: '#d6eae5', borderWidth: 1, padding: 12, borderRadius: 9, marginTop: 12 }, noticeText: { color: '#3f7a73', fontSize: 12, lineHeight: 19 }, error: { color: C.red, fontSize: 13, lineHeight: 20, paddingVertical: 8 },
 stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 12 }, stat: { backgroundColor: C.white, borderColor: C.line, borderWidth: 1, borderRadius: 12, padding: 14, width: '48%' }, statValue: { color: C.ink, fontSize: 19, fontWeight: '800', marginVertical: 5, letterSpacing: -.5 },
 chart: { height: 128, borderTopWidth: 1, borderBottomWidth: 1, borderColor: C.line, flexDirection: 'row', alignItems: 'flex-end', gap: 6, marginTop: 10, paddingTop: 16 }, bar: { flex: 1, borderTopLeftRadius: 5, borderTopRightRadius: 5 }, between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
 tableHead: { backgroundColor: '#f5f8fa', flexDirection: 'row', paddingVertical: 10, marginTop: 8 }, tableLabel: { fontSize: 8, letterSpacing: 1, color: C.muted, fontWeight: '700' }, tableRow: { minHeight: 46, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#e8eef4', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6 }, column: { fontSize: 10, lineHeight: 16, color: C.ink, paddingHorizontal: 4, flex: 1 }, summary: { maxWidth: 245 },
 link: { minHeight: 44, paddingVertical: 11, borderBottomWidth: 1, borderColor: C.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }, linkText: { fontSize: 13, color: C.ink, fontWeight: '500' }, track: { height: 6, backgroundColor: C.line, borderRadius: 3, marginVertical: 8 }, plan: { paddingVertical: 16, borderBottomWidth: 1, borderColor: C.line, gap: 8 },
 footer: { borderTopWidth: 1, borderColor: C.line, paddingTop: 14, marginTop: 12, marginBottom: 20, fontSize: 9, color: C.muted, lineHeight: 15 }, tabs: { flexDirection: 'row', backgroundColor: C.white, paddingTop: 10, paddingBottom: 8, borderTopWidth: 1, borderColor: C.line }, tab: { flex: 1, minHeight: 46, alignItems: 'center', gap: 4 }, tabLabel: { fontSize: 10, fontWeight: '500' }, tabDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: C.teal }, toast: { position: 'absolute', left: 18, right: 18, bottom: 80, backgroundColor: C.ink, borderRadius: 10, padding: 14 }, offline: { backgroundColor: C.pale, alignItems: 'center', padding: 6 }, menuRow: { minHeight: 52, borderRadius: 8, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderBottomWidth: 1, borderColor: C.line }, menuNumber: { fontSize: 12, color: C.muted, fontWeight: '700', width: 24 },
});
