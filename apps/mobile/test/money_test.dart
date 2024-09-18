import 'package:flutter_test/flutter_test.dart';
import 'package:sundry/money.dart';

void main() {
  test('parse', () {
    expect(parseDollarsToCents('4.80'), 480);
  });
}
