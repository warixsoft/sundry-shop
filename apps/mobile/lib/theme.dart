import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

const ink = Color(0xFF1F1A16);
const cream = Color(0xFFF6F0E6);
const paprika = Color(0xFFC23B22);
const moss = Color(0xFF3D5A3C);

ThemeData sundryTheme() {
  final base = ThemeData(
    useMaterial3: true,
    colorScheme: const ColorScheme.light(
      primary: paprika,
      secondary: moss,
      surface: cream,
      onPrimary: Colors.white,
      onSecondary: Colors.white,
      onSurface: ink,
    ),
    scaffoldBackgroundColor: cream,
  );
  return base.copyWith(
    textTheme: GoogleFonts.dmSansTextTheme(base.textTheme),
    appBarTheme: const AppBarTheme(backgroundColor: cream, foregroundColor: ink, elevation: 0),
  );
}
