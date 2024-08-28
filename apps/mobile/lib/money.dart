import 'package:intl/intl.dart';

final _gbp = NumberFormat.simpleCurrency(name: 'GBP');

String formatCents(int cents) => _gbp.format(cents / 100);

String signedCents(int cents) {
  final text = formatCents(cents.abs());
  if (cents > 0) return '+$text';
  if (cents < 0) return '−$text';
  return text;
}

int? parseDollarsToCents(String input) {
  final cleaned = input.replaceAll(RegExp(r'[£$,\s]'), '');
  if (cleaned.isEmpty) return null;
  final value = double.tryParse(cleaned);
  if (value == null || value <= 0) return null;
  return (value * 100).round();
}
