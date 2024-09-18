import 'package:flutter_test/flutter_test.dart';
import 'package:sundry/money.dart';

void main() {
  test('formatCents', () {
    expect(formatCents(480), contains('4.80'));
  });
}
